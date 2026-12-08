package exercise

import (
	"context"
	"errors"
	"fmt"
	"strings"
	"sync"
	"time"

	"merantalk/backend/internal/app/gamification"
	"merantalk/backend/internal/app/language"
	"merantalk/backend/internal/shared/apperror"
)

// ComputeExamDurationSeconds returns server-enforced exam time in seconds (~1 minute per question, bounded [5m, 60m]).
func ComputeExamDurationSeconds(questionCount int) int {
	if questionCount <= 0 {
		return MinExamDurationSeconds
	}
	seconds := questionCount * SecondsPerExamQuestion
	if seconds < MinExamDurationSeconds {
		return MinExamDurationSeconds
	}
	if seconds > MaxExamDurationSeconds {
		return MaxExamDurationSeconds
	}
	return seconds
}

func orderQuestionsBySessionIDs(questions []Exercise, orderedIDs []string) []Exercise {
	if len(questions) <= 1 || len(orderedIDs) == 0 {
		return questions
	}
	byID := make(map[string]Exercise, len(questions))
	for _, q := range questions {
		byID[q.ID] = q
	}
	ordered := make([]Exercise, 0, len(questions))
	seen := make(map[string]bool, len(questions))
	for _, id := range orderedIDs {
		if q, ok := byID[id]; ok && !seen[id] {
			ordered = append(ordered, q)
			seen[id] = true
		}
	}
	for _, q := range questions {
		if !seen[q.ID] {
			ordered = append(ordered, q)
		}
	}
	return ordered
}

func (u *usecase) recordWrongExamAnswersSafely(
	ctx context.Context,
	userID string,
	questions []Exercise,
	answers []SubmitExerciseAnswerRequest,
	answersReport map[string]any,
) {
	if userID == "" || len(answers) == 0 {
		return
	}
	questionSet := make(map[string]bool, len(questions))
	for _, q := range questions {
		questionSet[q.ID] = true
	}
	seen := make(map[string]bool, len(answers))
	for _, ans := range answers {
		exID := strings.TrimSpace(ans.ExerciseID)
		if exID == "" || seen[exID] || !questionSet[exID] {
			continue
		}
		seen[exID] = true
		entry, ok := answersReport[exID].(map[string]any)
		if !ok {
			continue
		}
		if isCorrect, _ := entry["is_correct"].(bool); !isCorrect {
			u.recordMistakeSafely(ctx, userID, exID, ans.UserAnswer)
		}
	}
}

func buildExamQuestionReviews(
	questions []Exercise,
	answersReport map[string]any,
	isPro bool,
) ([]ExamQuestionReview, int) {
	if len(questions) == 0 {
		return nil, 0
	}
	allReviews := make([]ExamQuestionReview, 0, len(questions))
	for _, q := range questions {
		pillar := q.SkillPillar
		if pillar == "" {
			pillar = "reading"
		}
		userAns := ""
		isCorrect := false
		if entry, ok := answersReport[q.ID].(map[string]any); ok {
			if rawAns, ok := entry["user_answer"].(string); ok {
				userAns = rawAns
			}
			if rawCorrect, ok := entry["is_correct"].(bool); ok {
				isCorrect = rawCorrect
			}
		}
		explanation := ""
		if q.Explanation != nil {
			explanation = strings.TrimSpace(*q.Explanation)
		}
		allReviews = append(allReviews, ExamQuestionReview{
			ExerciseID:    q.ID,
			SkillPillar:   pillar,
			Prompt:        q.Prompt,
			UserAnswer:    userAns,
			CorrectAnswer: q.CorrectAnswer,
			IsCorrect:     isCorrect,
			Explanation:   explanation,
		})
	}

	if isPro || len(allReviews) <= FreeExamReviewPreviewLimit {
		return allReviews, 0
	}

	// Surface wrong items first in the Free preview so users immediately see actionable feedback before Pro upsell.
	prioritized := make([]ExamQuestionReview, 0, FreeExamReviewPreviewLimit)
	for _, item := range allReviews {
		if !item.IsCorrect && len(prioritized) < FreeExamReviewPreviewLimit {
			prioritized = append(prioritized, item)
		}
	}
	for _, item := range allReviews {
		if len(prioritized) >= FreeExamReviewPreviewLimit {
			break
		}
		if item.IsCorrect {
			prioritized = append(prioritized, item)
		}
	}
	return prioritized, len(allReviews) - len(prioritized)
}

func extractReportAnswersMap(report map[string]any) map[string]any {
	if report == nil {
		return nil
	}
	answersMap, _ := report["answers"].(map[string]any)
	return answersMap
}

// StartTimedExam creates or resumes an unexpired server-timed exam session for certification or Pro mock retake.
func (u *usecase) StartTimedExam(
	ctx context.Context,
	userID string,
	req *StartTimedExamRequest,
) (*StartTimedExamResponse, error) {
	if userID == "" {
		return nil, apperror.ErrUnauthorized
	}
	if req == nil {
		return nil, apperror.ErrBadRequest
	}
	levelID := strings.TrimSpace(req.LevelID)
	if levelID == "" {
		return nil, apperror.ErrBadRequest
	}
	mode := strings.TrimSpace(req.Mode)
	if mode == "" {
		mode = ExamModeCertification
	}
	if mode != ExamModeCertification && mode != ExamModeMockRetake {
		return nil, apperror.ErrBadRequest
	}

	if u.exerciseRepo == nil || u.examRepo == nil || u.langRepo == nil {
		return nil, fmt.Errorf("exam dependencies are not configured: %w", apperror.ErrInternal)
	}
	timedRepo, ok := u.examRepo.(TimedExamSessionRepository)
	if !ok {
		return nil, fmt.Errorf("timed exam session repository is not supported: %w", apperror.ErrInternal)
	}

	if _, _, err := u.verifyLevelExamAccess(ctx, userID, levelID); err != nil {
		return nil, err
	}

	isPro := u.resolveUserIsPro(ctx, userID)
	if mode == ExamModeMockRetake && !isPro {
		return nil, ErrProRequiredForMockRetake
	}

	if mode == ExamModeCertification {
		prevPassed, err := u.examRepo.GetLatestPassedAttempt(ctx, userID, levelID)
		if err != nil {
			return nil, fmt.Errorf("failed to verify previous exam status: %w", err)
		}
		if prevPassed != nil {
			return nil, ErrExamAlreadyPassed
		}
	}

	questions, err := u.exerciseRepo.GetReadinessExamExercises(ctx, levelID)
	if err != nil {
		return nil, fmt.Errorf("failed to load readiness exam questions: %w", err)
	}
	if len(questions) == 0 {
		return nil, apperror.NewNotFoundError("EXAM_QUESTIONS_NOT_FOUND", "no readiness exam questions configured for this level")
	}

	questionIDs := make([]string, len(questions))
	for i, q := range questions {
		questionIDs[i] = q.ID
	}

	now := time.Now().UTC()
	durationSeconds := ComputeExamDurationSeconds(len(questions))
	session, err := timedRepo.CreateOrReuseExamSession(ctx, userID, levelID, mode, questionIDs, durationSeconds, now)
	if err != nil {
		return nil, err
	}

	orderedQuestions := orderQuestionsBySessionIDs(questions, session.QuestionIDs)
	return &StartTimedExamResponse{
		Session:   *session,
		ServerNow: time.Now().UTC(),
		Questions: SanitizeExercises(orderedQuestions),
		IsPro:     isPro,
	}, nil
}

func (u *usecase) submitTimedExamWithSession(
	ctx context.Context,
	userID string,
	req *SubmitReadinessExamRequest,
) (*ReadinessExamResponse, error) {
	levelID := strings.TrimSpace(req.LevelID)
	sessionID := strings.TrimSpace(req.SessionID)
	timedRepo, ok := u.examRepo.(TimedExamSessionRepository)
	if !ok {
		return nil, fmt.Errorf("timed exam session repository is not supported: %w", apperror.ErrInternal)
	}

	lvl, enrollment, err := u.verifyLevelExamAccess(ctx, userID, levelID)
	if err != nil {
		return nil, err
	}

	questions, err := u.exerciseRepo.GetReadinessExamExercises(ctx, levelID)
	if err != nil {
		return nil, fmt.Errorf("failed to load exam questions: %w", err)
	}
	if len(questions) == 0 {
		return nil, apperror.NewNotFoundError("EXAM_QUESTIONS_NOT_FOUND", "no readiness exam questions configured for this level")
	}

	graded, err := u.gradeExamSubmission(questions, req.Answers, lvl.PassingScorePercent)
	if err != nil {
		return nil, err
	}

	var assessedPillars []string
	if rawPillars, ok := graded.analysisReport["assessed_pillars"].([]string); ok {
		assessedPillars = rawPillars
	}

	now := time.Now().UTC()
	attempt := &ReadinessExamAttempt{
		UserID:          userID,
		LevelID:         levelID,
		ReadingScore:    graded.readingScore,
		ListeningScore:  graded.listeningScore,
		WritingScore:    graded.writingScore,
		SpeakingScore:   graded.speakingScore,
		OverallScore:    graded.scorePercent,
		MaxScore:        graded.maxScore,
		ScorePercent:    graded.scorePercent,
		IsPassed:        graded.isPassed,
		AssessedPillars: assessedPillars,
		AnalysisReport:  graded.analysisReport,
		AttemptedAt:     now,
	}

	var enrollmentID, expectedLevelID, nextLevelID string
	if graded.isPassed {
		enrollmentID, expectedLevelID, nextLevelID, err = u.resolveNextLevelTarget(ctx, userID, lvl, enrollment)
		if err != nil {
			return nil, err
		}
	}

	sess, advanced, err := timedRepo.RecordTimedExamSubmissionTx(
		ctx,
		sessionID,
		userID,
		levelID,
		ExamSubmitGracePeriod,
		now,
		attempt,
		enrollmentID,
		expectedLevelID,
		nextLevelID,
	)
	if err != nil {
		return nil, err
	}
	if advanced {
		u.invalidateCurriculumSafely(ctx, userID)
	}

	answersMap := extractReportAnswersMap(graded.analysisReport)
	u.recordWrongExamAnswersSafely(ctx, userID, questions, req.Answers, answersMap)

	isPro := u.resolveUserIsPro(ctx, userID)
	orderedQuestions := orderQuestionsBySessionIDs(questions, sess.QuestionIDs)
	reviews, lockedCount := buildExamQuestionReviews(orderedQuestions, answersMap, isPro)

	var cert *ExamCertificate
	var awardedBadges []gamification.BadgeDefinition
	if sess.Mode == ExamModeCertification && graded.isPassed {
		cert = u.buildExamCertificate(ctx, userID, attempt.ID, lvl, graded.totalScore, graded.maxScore, graded.scorePercent, now)
		awardedBadges = u.awardExamBadges(ctx, userID, lvl, graded.scorePercent)
		badgeXP := 0
		for _, b := range awardedBadges {
			badgeXP += b.XPReward
		}
		examMeta := map[string]any{
			"level_id":      levelID,
			"attempt_id":    attempt.ID,
			"score_percent": graded.scorePercent,
			"is_passed":     graded.isPassed,
			"mode":          sess.Mode,
		}
		if badgeXP > 0 {
			examMeta["badge_xp_awarded"] = badgeXP
		}
		u.logActivitySafely(ctx, userID, "readiness_exam_completed", 0, examMeta)
		if streakBadges := u.awardStreakBadges(ctx, userID); len(streakBadges) > 0 {
			awardedBadges = append(awardedBadges, streakBadges...)
		}
		if u.leaderboardCache != nil {
			u.leaderboardCache.InvalidateWeeklyLeaderboard(ctx)
		}
	} else {
		activityType := "readiness_exam_completed"
		if sess.Mode == ExamModeMockRetake {
			activityType = "readiness_exam_mock_retake_completed"
		}
		u.logActivitySafely(ctx, userID, activityType, 0, map[string]any{
			"level_id":         levelID,
			"attempt_id":       attempt.ID,
			"score_percent":    graded.scorePercent,
			"is_passed":        graded.isPassed,
			"mode":             sess.Mode,
			"duration_seconds": attempt.DurationSeconds,
		})
	}

	return &ReadinessExamResponse{
		Attempt:           *attempt,
		Certificate:       cert,
		AwardedBadges:     awardedBadges,
		QuestionReviews:   reviews,
		ReviewLockedCount: lockedCount,
		IsPro:             isPro,
	}, nil
}

// GetExamHistory returns chronological readiness exam attempts and simulation retake eligibility for a level.
func (u *usecase) GetExamHistory(ctx context.Context, userID string, levelID string) (*ExamHistoryResponse, error) {
	if userID == "" {
		return nil, apperror.ErrUnauthorized
	}
	levelID = strings.TrimSpace(levelID)
	if levelID == "" {
		return nil, apperror.ErrBadRequest
	}
	if u.examRepo == nil || u.langRepo == nil {
		return nil, fmt.Errorf("exam dependencies are not configured: %w", apperror.ErrInternal)
	}
	timedRepo, ok := u.examRepo.(TimedExamSessionRepository)
	if !ok {
		return nil, fmt.Errorf("timed exam session repository is not supported: %w", apperror.ErrInternal)
	}

	var (
		lvl         *language.ProficiencyLevel
		enrollments []language.UserLanguageEnrollment
		attempts    []ExamHistoryItem
		lvlErr      error
		enrErr      error
		histErr     error
		wg          sync.WaitGroup
	)
	wg.Add(3)
	go func() {
		defer wg.Done()
		lvl, lvlErr = u.langRepo.GetLevelByID(ctx, levelID)
	}()
	go func() {
		defer wg.Done()
		enrollments, enrErr = u.langRepo.GetEnrollmentsByUserID(ctx, userID)
	}()
	go func() {
		defer wg.Done()
		attempts, histErr = timedRepo.GetExamAttemptHistory(ctx, userID, levelID, 25)
	}()
	wg.Wait()

	if lvlErr != nil {
		return nil, lvlErr
	}
	if lvl == nil {
		return nil, language.ErrProficiencyLevelNotFound
	}
	if enrErr != nil {
		if errors.Is(enrErr, language.ErrEnrollmentNotFound) {
			return nil, apperror.ErrForbidden
		}
		return nil, enrErr
	}
	hasEnrollment := false
	for _, enr := range enrollments {
		if enr.LanguageID == lvl.LanguageID {
			hasEnrollment = true
			break
		}
	}
	if !hasEnrollment {
		return nil, apperror.ErrForbidden
	}
	if histErr != nil {
		return nil, histErr
	}

	bestScore := 0
	hasPassed := false
	for _, item := range attempts {
		if item.ScorePercent > bestScore {
			bestScore = item.ScorePercent
		}
		if item.IsPassed {
			hasPassed = true
		}
	}

	passingScore := lvl.PassingScorePercent
	if passingScore <= 0 {
		passingScore = 60
	}

	return &ExamHistoryResponse{
		LevelID:       lvl.ID,
		LevelCode:     lvl.Code,
		OfficialExam:  lvl.OfficialExamName,
		PassingScore:  passingScore,
		BestScore:     bestScore,
		TotalAttempts: len(attempts),
		IsPro:         u.resolveUserIsPro(ctx, userID),
		HasPassed:     hasPassed,
		Attempts:      attempts,
	}, nil
}
