package leaderboard_test

import (
	"context"
	"fmt"
	"strconv"
	"sync"
	"testing"
	"time"

	"merantalk/backend/internal/app/leaderboard"
)

type inMemoryCacheStore struct {
	mu   sync.Mutex
	data map[string][]byte
}

func newInMemoryCacheStore() *inMemoryCacheStore {
	return &inMemoryCacheStore{data: make(map[string][]byte)}
}

func (s *inMemoryCacheStore) GetBytes(_ context.Context, key string) ([]byte, bool) {
	s.mu.Lock()
	defer s.mu.Unlock()
	raw, ok := s.data[key]
	if !ok || len(raw) == 0 {
		return nil, false
	}
	cp := make([]byte, len(raw))
	copy(cp, raw)
	return cp, true
}

func (s *inMemoryCacheStore) MGetBytes(_ context.Context, keys ...string) ([][]byte, error) {
	s.mu.Lock()
	defer s.mu.Unlock()
	out := make([][]byte, len(keys))
	for i, k := range keys {
		if raw, ok := s.data[k]; ok {
			cp := make([]byte, len(raw))
			copy(cp, raw)
			out[i] = cp
		}
	}
	return out, nil
}

func (s *inMemoryCacheStore) SetBytes(_ context.Context, key string, val []byte, _ time.Duration) error {
	s.mu.Lock()
	defer s.mu.Unlock()
	cp := make([]byte, len(val))
	copy(cp, val)
	s.data[key] = cp
	return nil
}

func (s *inMemoryCacheStore) InvalidateStandings(_ context.Context, deleteKeys []string, epochKey string, _ time.Duration) error {
	s.mu.Lock()
	defer s.mu.Unlock()
	for _, k := range deleteKeys {
		delete(s.data, k)
	}
	var current int64
	if raw, ok := s.data[epochKey]; ok {
		if n, err := strconv.ParseInt(string(raw), 10, 64); err == nil {
			current = n
		}
	}
	s.data[epochKey] = []byte(fmt.Sprintf("%d", current+1))
	return nil
}

func (s *inMemoryCacheStore) DelKeys(_ context.Context, keys ...string) error {
	s.mu.Lock()
	defer s.mu.Unlock()
	for _, k := range keys {
		delete(s.data, k)
	}
	return nil
}

func TestGetWeeklyLeaderboard_Success(t *testing.T) {
	repo := leaderboard.NewMockRepository()
	frameID := "frame-sakura"
	titleID := "title-polyglot"
	repo.Standings = []leaderboard.LeaderboardEntry{
		{UserID: "user-1", Name: "Kenji", WeeklyXP: 250, ActiveFrameID: &frameID, ActiveTitleID: &titleID},
		{UserID: "user-2", Name: "Yuki", WeeklyXP: 180},
	}

	uc := leaderboard.NewUsecase(repo)
	res, err := uc.GetWeeklyLeaderboard(context.Background(), "user-1", leaderboard.DivisionShinjuku)
	if err != nil {
		t.Fatalf("expected no error, got %v", err)
	}

	if res.DivisionName != "Liga Perunggu" {
		t.Errorf("expected 'Liga Perunggu', got '%s'", res.DivisionName)
	}
	if len(res.Entries) != 2 {
		t.Fatalf("expected 2 entries, got %d", len(res.Entries))
	}
	if res.Entries[0].Zone != "promotion" {
		t.Errorf("expected rank 1 zone to be 'promotion', got '%s'", res.Entries[0].Zone)
	}
	if res.Entries[0].UserID != "user-1" {
		t.Errorf("expected self entry UserID 'user-1', got %q", res.Entries[0].UserID)
	}
	if res.Entries[0].ActiveFrameID == nil || *res.Entries[0].ActiveFrameID != frameID {
		t.Errorf("expected ActiveFrameID %q, got %v", frameID, res.Entries[0].ActiveFrameID)
	}
	if res.Entries[0].ActiveTitleID == nil || *res.Entries[0].ActiveTitleID != titleID {
		t.Errorf("expected ActiveTitleID %q, got %v", titleID, res.Entries[0].ActiveTitleID)
	}
	if res.Entries[1].UserID != "" {
		t.Errorf("expected non-self entry UserID to be redacted, got %q", res.Entries[1].UserID)
	}
	if res.UserRank == nil || res.UserRank.UserID != "user-1" {
		t.Errorf("expected user rank to match user-1")
	}
}

func TestGetWeeklyLeaderboard_NormalizesInvalidDivisionAndOutOfTopZone(t *testing.T) {
	repo := leaderboard.NewMockRepository()
	for i := 0; i < 12; i++ {
		repo.Standings = append(repo.Standings, leaderboard.LeaderboardEntry{
			UserID:   "other",
			Name:     "Competitor",
			WeeklyXP: 100,
		})
	}
	repo.UserStandings["user-99"] = &leaderboard.LeaderboardEntry{
		UserID:   "user-99",
		Name:     "Hana",
		WeeklyXP: 50,
	}

	uc := leaderboard.NewUsecase(repo)
	res, err := uc.GetWeeklyLeaderboard(context.Background(), "user-99", leaderboard.TokyoDivision(""))
	if err != nil {
		t.Fatalf("expected no error, got %v", err)
	}
	if res.Division != leaderboard.DivisionShinjuku {
		t.Errorf("expected normalized division %q, got %q", leaderboard.DivisionShinjuku, res.Division)
	}
	if res.UserRank == nil {
		t.Fatal("expected user rank to be populated")
	}
	if res.UserRank.Zone != "demotion" {
		t.Errorf("expected rank 13 zone to be 'demotion', got %q", res.UserRank.Zone)
	}
}

func TestGetWeeklyLeaderboard_UniversalDivisionsAliasesPrivacyAndSundayReset(t *testing.T) {
	repo := leaderboard.NewMockRepository()
	repo.Standings = []leaderboard.LeaderboardEntry{
		{UserID: "user-1", Username: "mina", TotalXP: 450, WeeklyXP: 120},
	}
	repo.UserStandings["user-1"] = &leaderboard.LeaderboardEntry{
		UserID:   "user-1",
		Username: "mina",
		TotalXP:  450,
		WeeklyXP: 120,
	}

	uc := leaderboard.NewUsecase(repo)

	// Empty division auto-selects silver for user with 450 TotalXP
	autoRes, err := uc.GetWeeklyLeaderboard(context.Background(), "user-1", "")
	if err != nil {
		t.Fatalf("expected no error, got %v", err)
	}
	if autoRes.Division != leaderboard.DivisionSilver || autoRes.DivisionName != "Liga Perak" {
		t.Fatalf("expected auto-selected silver division, got %q (%s)", autoRes.Division, autoRes.DivisionName)
	}

	// Legacy station alias maps cleanly and public callers do not receive raw UserIDs
	aliasRes, err := uc.GetWeeklyLeaderboard(context.Background(), "", leaderboard.LeagueDivision("shibuya"))
	if err != nil {
		t.Fatalf("expected no error for legacy alias, got %v", err)
	}
	if aliasRes.Division != leaderboard.DivisionSilver {
		t.Fatalf("expected shibuya alias to normalize to silver, got %q", aliasRes.Division)
	}
	if len(aliasRes.Entries) != 1 || aliasRes.Entries[0].UserID != "" {
		t.Fatalf("expected unauthenticated response to redact UserID, got %+v", aliasRes.Entries)
	}

	// Peeking at another division preserves UserDivision (Silver) while showing Gold standings
	peekRes, err := uc.GetWeeklyLeaderboard(context.Background(), "user-1", leaderboard.DivisionGold)
	if err != nil {
		t.Fatalf("expected no error when peeking at gold division, got %v", err)
	}
	if peekRes.Division != leaderboard.DivisionGold {
		t.Fatalf("expected viewed division gold, got %q", peekRes.Division)
	}
	if peekRes.UserDivision != leaderboard.DivisionSilver {
		t.Fatalf("expected UserDivision to remain silver when peeking at gold, got %q", peekRes.UserDivision)
	}

	helper := leaderboard.NewHelper()
	sunday := time.Date(2026, 11, 15, 10, 0, 0, 0, time.UTC)
	if days := helper.CalculateDaysUntilSundayReset(sunday); days != 0 {
		t.Errorf("expected 0 full days remaining on Sunday, got %d", days)
	}
}

func TestClaimWeeklyReward_LifecycleAndErrors(t *testing.T) {
	repo := leaderboard.NewMockRepository()
	repo.Standings = []leaderboard.LeaderboardEntry{
		{UserID: "user-1", Username: "mina", TotalXP: 900, WeeklyXP: 120},
	}
	repo.PendingRewards["user-1"] = &leaderboard.PendingWeeklyReward{
		Division:    leaderboard.DivisionGold,
		Rank:        2,
		WeeklyXP:    340,
		GemsAwarded: 50,
		Claimed:     false,
	}
	repo.UserGems["user-1"] = 100

	uc := leaderboard.NewUsecase(repo)

	board, err := uc.GetWeeklyLeaderboard(context.Background(), "user-1", leaderboard.DivisionGold)
	if err != nil {
		t.Fatalf("expected leaderboard success, got %v", err)
	}
	if board.LastWeekReward == nil || board.LastWeekReward.Claimed || board.LastWeekReward.GemsAwarded != 50 {
		t.Fatalf("expected unclaimed 50-gem reward on leaderboard, got %+v", board.LastWeekReward)
	}
	if board.LastWeekReward.DivisionName != "Liga Emas" {
		t.Fatalf("expected DivisionName 'Liga Emas', got %q", board.LastWeekReward.DivisionName)
	}

	claimRes, err := uc.ClaimWeeklyReward(context.Background(), "user-1")
	if err != nil {
		t.Fatalf("expected claim to succeed, got %v", err)
	}
	if claimRes.NewGems != 150 || !claimRes.Reward.Claimed || claimRes.Reward.GemsAwarded != 50 {
		t.Fatalf("unexpected claim response: %+v", claimRes)
	}

	// Second claim must be rejected as already claimed
	if _, err := uc.ClaimWeeklyReward(context.Background(), "user-1"); err != leaderboard.ErrWeeklyRewardAlreadyClaimed {
		t.Fatalf("expected ErrWeeklyRewardAlreadyClaimed, got %v", err)
	}

	// User without Top-3 reward receives ErrNoPendingWeeklyReward
	if _, err := uc.ClaimWeeklyReward(context.Background(), "user-no-reward"); err != leaderboard.ErrNoPendingWeeklyReward {
		t.Fatalf("expected ErrNoPendingWeeklyReward, got %v", err)
	}
}

func TestGetWeeklyLeaderboard_CachePreservesTotalXPAndInvalidatesViaEpoch(t *testing.T) {
	repo := leaderboard.NewMockRepository()
	repo.Standings = []leaderboard.LeaderboardEntry{
		{UserID: "bronze-1", Username: "annida", Name: "Annida", TotalXP: 0, WeeklyXP: 0, CurrentLevel: 1},
		{UserID: "bronze-2", Username: "fahri", Name: "Mohamad Fahri", TotalXP: 0, WeeklyXP: 0, CurrentLevel: 1},
		{UserID: "bronze-3", Username: "avril", Name: "Avril Kanajo", TotalXP: 0, WeeklyXP: 0, CurrentLevel: 1},
		{UserID: "agam", Username: "agam", Name: "Agam Latifullah", TotalXP: 450, WeeklyXP: 276, CurrentLevel: 5},
	}
	repo.UserStandings["agam"] = &leaderboard.LeaderboardEntry{
		UserID:       "agam",
		Username:     "agam",
		Name:         "Agam Latifullah",
		TotalXP:      450,
		WeeklyXP:     276,
		CurrentLevel: 5,
		Rank:         1,
	}

	store := newInMemoryCacheStore()
	uc := leaderboard.NewUsecaseWithCacheStore(repo, store)
	invalidator := leaderboard.NewCacheInvalidatorWithStore(store)

	// 1st call populates Redis JSON cache; 2nd call hits Redis JSON cache.
	// Previously TotalXP (json:"-") was dropped to 0 on Redis hit, misclassifying Agam (276 weekly XP) into Bronze.
	for attempt := 1; attempt <= 2; attempt++ {
		res, err := uc.GetWeeklyLeaderboard(context.Background(), "agam", "")
		if err != nil {
			t.Fatalf("attempt %d: expected no error, got %v", attempt, err)
		}
		if res.Division != leaderboard.DivisionSilver || res.UserDivision != leaderboard.DivisionSilver {
			t.Fatalf("attempt %d: expected Silver division on cache read/write, got division=%q user_division=%q", attempt, res.Division, res.UserDivision)
		}
		if len(res.Entries) != 1 || res.Entries[0].UserID != "agam" || !res.Entries[0].IsCurrentUser {
			t.Fatalf("attempt %d: expected Agam in Silver standings, got %+v", attempt, res.Entries)
		}
	}

	// Peeking at Bronze while belonging to Silver must NOT attach Silver user_rank under Bronze.
	peekBronze, err := uc.GetWeeklyLeaderboard(context.Background(), "agam", leaderboard.DivisionBronze)
	if err != nil {
		t.Fatalf("expected Bronze peek to succeed, got %v", err)
	}
	if peekBronze.Division != leaderboard.DivisionBronze {
		t.Fatalf("expected viewed division Bronze, got %q", peekBronze.Division)
	}
	if peekBronze.UserDivision != leaderboard.DivisionSilver {
		t.Fatalf("expected user_division Silver when peeking at Bronze, got %q", peekBronze.UserDivision)
	}
	if peekBronze.UserRank != nil {
		t.Fatalf("expected UserRank nil when peeking at Bronze, got %+v", peekBronze.UserRank)
	}

	// Simulate user earning XP and promoting to Gold (900 TotalXP) + cache invalidation via epoch bump.
	repo.Standings[3].TotalXP = 900
	repo.UserStandings["agam"].TotalXP = 900
	invalidator.InvalidateWeeklyLeaderboard(context.Background())

	promotedRes, err := uc.GetWeeklyLeaderboard(context.Background(), "agam", "")
	if err != nil {
		t.Fatalf("expected promoted leaderboard to succeed, got %v", err)
	}
	if promotedRes.Division != leaderboard.DivisionGold || promotedRes.UserDivision != leaderboard.DivisionGold {
		t.Fatalf("expected instant promotion to Gold via epoch invalidation, got division=%q user_division=%q", promotedRes.Division, promotedRes.UserDivision)
	}
}

