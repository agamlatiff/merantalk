package main

import (
	"context"
	"errors"
	"log"
	"net/http"
	"os"
	"os/signal"
	"syscall"
	"time"

	"merantalk/backend/internal/app/audio"
	"merantalk/backend/internal/app/auth"
	"merantalk/backend/config"
	"merantalk/backend/internal/app/curriculum"
	"merantalk/backend/internal/app/exercise"
	"merantalk/backend/internal/app/flashcard"
	"merantalk/backend/internal/app/gamification"
	"merantalk/backend/internal/app/health"
	"merantalk/backend/infrastructure/postgres"
	"merantalk/backend/infrastructure/redis"
	"merantalk/backend/internal/app/language"
	"merantalk/backend/internal/app/leaderboard"
	"merantalk/backend/internal/app/onboarding"
	"merantalk/backend/internal/app/payment"
	"merantalk/backend/internal/shared/middleware"
	"merantalk/backend/internal/shared/router"
	"merantalk/backend/internal/app/user"
	"github.com/gin-gonic/gin"
)

type userStreakBadgeAdapter struct {
	repo gamification.Repository
}

func (a *userStreakBadgeAdapter) AwardStreakBadge(ctx context.Context, userID string, badgeKey string, currentLevel int) (bool, error) {
	ub, err := a.repo.AwardBadge(ctx, userID, badgeKey, currentLevel)
	if err != nil {
		return false, err
	}
	return ub != nil && ub.NewlyAwarded, nil
}

func main() {
	// 1. Load application configuration from .env
	cfg, err := config.LoadConfig()
	if err != nil {
		log.Fatalf("failed to load configuration: %v", err)
	}
	if cfg.App.Env == "production" || cfg.App.Env == "staging" {
		gin.SetMode(gin.ReleaseMode)
	}
	ctx, cancel := context.WithCancel(context.Background())
	defer cancel()

	// 2. Initialize PostgreSQL connection pool
	pg, err := postgres.NewPostgresDB(ctx, cfg.Database)
	if err != nil {
		log.Fatalf("failed to connect to postgres: %v", err)
	}
	defer pg.Close()
	log.Println("connected to PostgreSQL successfully")

	// 3. Initialize Redis client
	rdb, err := redis.NewRedisClient(ctx, cfg.Redis)
	if err != nil {
		log.Fatalf("failed to connect to redis: %v", err)
	}
	defer func() {
		if err := rdb.Close(); err != nil {
			log.Printf("error closing redis: %v", err)
		}
	}()
	log.Println("connected to Redis successfully")

	// 4. Initialize Repositories (Domain Encapsulation)
	userRepo := user.NewRepository(pg)
	sessionRepo := auth.NewSessionRepository(rdb)
	langRepo := language.NewRepository(pg)
	curriculumRepo := curriculum.NewRepository(pg)
	curriculumCache := curriculum.NewCurriculumCacheRepository(rdb)
	exerciseRepo := exercise.NewRepository(pg)
	srsRepo := exercise.NewSRSRepository(pg)
	examRepo := exercise.NewReadinessExamRepository(pg)
	flashcardRepo := flashcard.NewRepository(pg)
	gamificationRepo := gamification.NewRepository(pg)
	leaderboardRepo := leaderboard.NewRepository(pg)
	paymentRepo := payment.NewRepository(pg)
	audioRepo := audio.NewRepository(pg, rdb)

	// 5. Initialize Usecases (Business Logic Services)
	leaderboardCacheInvalidator := leaderboard.NewCacheInvalidator(rdb)
	authUsecase := auth.NewUsecase(userRepo, sessionRepo, cfg)
	userUsecase := user.NewUsecaseWithBadges(userRepo, &userStreakBadgeAdapter{repo: gamificationRepo}).
		WithLeaderboardCache(leaderboardCacheInvalidator)
	onboardingUsecase := onboarding.NewUsecaseWithStore(userRepo, langRepo, curriculumRepo, exerciseRepo, gamificationRepo, curriculumCache, onboarding.NewPostgresStore(pg)).
		WithLeaderboardCache(leaderboardCacheInvalidator)
	langUsecase := language.NewUsecaseFull(langRepo, curriculumCache, gamificationRepo).
		WithLeaderboardCache(leaderboardCacheInvalidator)
	curriculumUsecase := curriculum.NewUsecaseWithCache(curriculumRepo, langRepo, exerciseRepo, userRepo, gamificationRepo, curriculumCache)
	if setter, ok := curriculumUsecase.(interface{ WithLeaderboardCache(curriculum.LeaderboardCacheInvalidator) }); ok {
		setter.WithLeaderboardCache(leaderboardCacheInvalidator)
	}
	exerciseUsecase := exercise.NewUsecaseFull(exerciseRepo, srsRepo, examRepo, langRepo, userRepo, curriculumRepo, curriculumCache).
		WithBadgeAwarder(gamificationRepo).
		WithLeaderboardCache(leaderboardCacheInvalidator)
	flashcardUsecase := flashcard.NewUsecaseWithBadges(flashcardRepo, userRepo, gamificationRepo)
	if setter, ok := flashcardUsecase.(interface{ WithLeaderboardCache(flashcard.LeaderboardCacheInvalidator) }); ok {
		setter.WithLeaderboardCache(leaderboardCacheInvalidator)
	}
	gamificationUsecase := gamification.NewUsecaseWithCaches(gamificationRepo, curriculumCache, leaderboardCacheInvalidator)
	leaderboardUsecase := leaderboard.NewUsecaseWithCache(leaderboardRepo, rdb)
	paymentSnapClient := payment.NewSnapClient(cfg.Midtrans.SnapBaseURL(), cfg.Midtrans.ServerKey)
	paymentUsecase := payment.NewUsecase(paymentRepo, userRepo, paymentSnapClient, curriculumCache, cfg.Midtrans)
	audioProvider := audio.NewTTSProvider(cfg.Audio)
	audioStorage := audio.NewObjectStorage(cfg.Audio)
	audioUsecase := audio.NewUsecase(audioRepo, audioProvider, audioStorage, cfg.Audio)

	// 6. Initialize Handlers & Middlewares
	limit := func(key string, max int, msg string) gin.HandlerFunc {
		return middleware.DistributedUserOrIPRateLimitMiddleware(rdb.Client, key, max, time.Minute, msg)
	}
	healthHandler := health.NewHandlerWithRateLimiter(pg, rdb,
		limit("health:check", health.DefaultHealthRateLimit, health.DefaultHealthRateLimitMessage),
	)
	authMsg := "terlalu banyak percobaan autentikasi, silakan coba lagi beberapa saat"
	authHandler := auth.NewHandlerWithRateLimiters(authUsecase, auth.AuthRateLimiters{
		Login:     limit("auth:login", auth.DefaultLoginRateLimit, authMsg),
		Register:  limit("auth:register", auth.DefaultRegisterRateLimit, authMsg),
		Google:    limit("auth:google", auth.DefaultGoogleRateLimit, authMsg),
		Refresh:   limit("auth:refresh", auth.DefaultRefreshRateLimit, authMsg),
		Logout:    limit("auth:logout", auth.DefaultLogoutRateLimit, authMsg),
		LogoutAll: limit("auth:logout_all", auth.DefaultLogoutAllRateLimit, authMsg),
	})
	authHandler.SetHelper(auth.NewHelper(cfg.JWT))
	userHandler := user.NewHandlerWithRateLimiters(
		userUsecase,
		limit("user:profile_update", user.DefaultProfileUpdateLimit, user.DefaultProfileUpdateMessage),
		limit("user:daily_reward_claim", user.DefaultDailyRewardClaimLimit, user.DefaultDailyRewardClaimMessage),
	)
	onboardingHandler := onboarding.NewHandlerWithRateLimiter(
		onboardingUsecase,
		limit("onboarding:complete", onboarding.DefaultOnboardingCompleteLimit, onboarding.DefaultOnboardingCompleteMessage),
	)
	langHandler := language.NewHandlerWithRateLimiter(
		langUsecase,
		limit("language:switch", language.DefaultLanguageSwitchLimit, language.DefaultLanguageSwitchMessage),
	)
	curriculumHandler := curriculum.NewHandlerWithRateLimiters(curriculumUsecase, curriculum.CurriculumRateLimiters{
		Complete:     limit("curriculum:complete", curriculum.DefaultCurriculumCompleteLimit, curriculum.DefaultCurriculumCompleteMessage),
		GrammarCheck: limit("curriculum:grammar_check", curriculum.DefaultGrammarCheckLimit, curriculum.DefaultGrammarCheckMessage),
		KanaPractice: limit("curriculum:kana_practice", curriculum.DefaultKanaPracticeLimit, curriculum.DefaultKanaPracticeMessage),
	})
	exerciseHandler := exercise.NewHandlerWithRateLimiters(
		exerciseUsecase,
		exerciseUsecase,
		exerciseUsecase,
		limit("exercise:submit", exercise.DefaultExerciseSubmitLimit, exercise.DefaultExerciseSubmitMessage),
		limit("srs:review", exercise.DefaultSRSReviewLimit, exercise.DefaultSRSReviewMessage),
		limit("exam:submit", exercise.DefaultExamSubmitLimit, exercise.DefaultExamSubmitMessage),
	)
	flashcardHandler := flashcard.NewHandlerWithRateLimiter(
		flashcardUsecase,
		limit("flashcard:review", flashcard.DefaultFlashcardReviewLimit, flashcard.DefaultFlashcardReviewMessage),
	)
	gamificationHandler := gamification.NewHandlerWithRateLimiters(
		gamificationUsecase,
		limit("gamification:mutate", gamification.DefaultGamificationMutationLimit, gamification.DefaultGamificationMutationMessage),
		limit("gamification:shop", gamification.DefaultShopReadLimit, gamification.DefaultShopReadMessage),
	)
	leaderboardHandler := leaderboard.NewHandlerWithRateLimiters(
		leaderboardUsecase,
		limit("leaderboard:weekly", leaderboard.DefaultLeaderboardLimit, leaderboard.DefaultLeaderboardMessage),
		limit("leaderboard:claim", leaderboard.DefaultLeaderboardClaimLimit, leaderboard.DefaultLeaderboardClaimMessage),
	)
	paymentHandler := payment.NewHandlerWithRateLimiter(
		paymentUsecase,
		limit("payment:checkout", payment.DefaultCheckoutRateLimit, payment.DefaultCheckoutRateMessage),
	)
	audioHandler := audio.NewHandlerWithRateLimiter(
		audioUsecase,
		limit("audio:pronounce", audio.DefaultPronounceRateLimit, audio.DefaultPronounceMessage),
	)
	authMiddleware := middleware.AuthMiddlewareWithSessionCheck(cfg.JWT.Secret, sessionRepo)
	optionalAuth := middleware.OptionalAuthMiddlewareWithSessionCheck(cfg.JWT.Secret, sessionRepo)

	// 7. Setup Gin router with registered routes
	appRouter := router.SetupRouter(&router.Config{
		HealthHandler:          healthHandler,
		AuthHandler:            authHandler,
		UserHandler:            userHandler,
		OnboardingHandler:      onboardingHandler,
		LanguageHandler:        langHandler,
		CurriculumHandler:      curriculumHandler,
		ExerciseHandler:        exerciseHandler,
		FlashcardHandler:       flashcardHandler,
		GamificationHandler:    gamificationHandler,
		LeaderboardHandler:     leaderboardHandler,
		PaymentHandler:         paymentHandler,
		AudioHandler:           audioHandler,
		AuthMiddleware:         authMiddleware,
		OptionalAuthMiddleware: optionalAuth,
		CORSAllowedOrigins:     cfg.HTTP.CORSAllowedOrigins,
		TrustedProxies:         cfg.HTTP.TrustedProxies,
	})

	// 8. Configure HTTP server
	srv := &http.Server{
		Addr:              ":" + cfg.App.Port,
		Handler:           appRouter,
		ReadHeaderTimeout: 5 * time.Second,
		ReadTimeout:       10 * time.Second,
		WriteTimeout:      20 * time.Second,
		IdleTimeout:       60 * time.Second,
		MaxHeaderBytes:    1 << 20,
	}

	// 9. Start server in a background goroutine
	serverErrCh := make(chan error, 1)
	go func() {
		log.Printf("Merantalk API server listening on port %s (%s environment)", cfg.App.Port, cfg.App.Env)
		if err := srv.ListenAndServe(); err != nil && !errors.Is(err, http.ErrServerClosed) {
			serverErrCh <- err
		}
	}()

	// 10. Graceful shutdown listening for OS signals or unexpected server error
	quit := make(chan os.Signal, 1)
	signal.Notify(quit, syscall.SIGINT, syscall.SIGTERM)
	select {
	case <-quit:
		log.Println("shutting down server gracefully...")
	case srvErr := <-serverErrCh:
		log.Printf("server listen error: %v", srvErr)
		return
	}

	shutdownCtx, shutdownCancel := context.WithTimeout(context.Background(), 5*time.Second)
	defer shutdownCancel()

	if err := srv.Shutdown(shutdownCtx); err != nil {
		log.Printf("server forced to shutdown: %v", err)
	}
	log.Println("server exited cleanly")
}
