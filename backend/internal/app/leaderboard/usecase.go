package leaderboard

import (
	"context"
	"encoding/json"
	"fmt"
	"log"
	"strconv"
	"strings"
	"time"

	infraRedis "merantalk/backend/infrastructure/redis"
	"merantalk/backend/internal/shared/apperror"
	"merantalk/backend/internal/shared/progression"
	"github.com/redis/go-redis/v9"
	"golang.org/x/sync/singleflight"
)

const (
	leaderboardCacheTTL    = 30 * time.Second
	prevWeekRewardCacheTTL = 5 * time.Minute
	weeklyEpochCacheTTL    = 8 * 24 * time.Hour
)

type cachedDivisionStandings struct {
	Entries          []LeaderboardEntry `json:"entries"`
	TotalCompetitors int                `json:"total_competitors"`
}

type cachedUserStanding struct {
	Epoch   int64            `json:"epoch"`
	Entry   LeaderboardEntry `json:"entry"`
	TotalXP int              `json:"total_xp"`
}

type cachedPrevWeekReward struct {
	HasReward bool                 `json:"has_reward"`
	Reward    *PendingWeeklyReward `json:"reward,omitempty"`
}

// CacheStore abstracts low-level Redis operations so leaderboard caching and invalidation
// can be deterministically verified in unit tests.
type CacheStore interface {
	GetBytes(ctx context.Context, key string) ([]byte, bool)
	MGetBytes(ctx context.Context, keys ...string) ([][]byte, error)
	SetBytes(ctx context.Context, key string, val []byte, ttl time.Duration) error
	InvalidateStandings(ctx context.Context, deleteKeys []string, epochKey string, epochTTL time.Duration) error
	DelKeys(ctx context.Context, keys ...string) error
}

type redisCacheStore struct {
	client *redis.Client
}

func newRedisCacheStore(rdb *infraRedis.RedisClient) CacheStore {
	if rdb == nil || rdb.Client == nil {
		return nil
	}
	return &redisCacheStore{client: rdb.Client}
}

func (s *redisCacheStore) GetBytes(ctx context.Context, key string) ([]byte, bool) {
	raw, err := s.client.Get(ctx, key).Bytes()
	if err != nil || len(raw) == 0 {
		return nil, false
	}
	return raw, true
}

func (s *redisCacheStore) MGetBytes(ctx context.Context, keys ...string) ([][]byte, error) {
	vals, err := s.client.MGet(ctx, keys...).Result()
	if err != nil {
		return nil, err
	}
	out := make([][]byte, len(vals))
	for i, v := range vals {
		if v == nil {
			continue
		}
		switch raw := v.(type) {
		case string:
			out[i] = []byte(raw)
		case []byte:
			out[i] = raw
		default:
			out[i] = []byte(fmt.Sprint(raw))
		}
	}
	return out, nil
}

func (s *redisCacheStore) SetBytes(ctx context.Context, key string, val []byte, ttl time.Duration) error {
	return s.client.Set(ctx, key, val, ttl).Err()
}

func (s *redisCacheStore) InvalidateStandings(ctx context.Context, deleteKeys []string, epochKey string, epochTTL time.Duration) error {
	pipe := s.client.Pipeline()
	if len(deleteKeys) > 0 {
		pipe.Del(ctx, deleteKeys...)
	}
	pipe.Incr(ctx, epochKey)
	pipe.Expire(ctx, epochKey, epochTTL)
	_, err := pipe.Exec(ctx)
	return err
}

func (s *redisCacheStore) DelKeys(ctx context.Context, keys ...string) error {
	return s.client.Del(ctx, keys...).Err()
}

type usecase struct {
	leaderboardRepo Repository
	helper          *Helper
	cache           CacheStore
	sfGroup         singleflight.Group
}

// NewUsecase creates a new Leaderboard Usecase instance
func NewUsecase(leaderboardRepo Repository) Usecase {
	return NewUsecaseWithCacheStore(leaderboardRepo, nil)
}

// NewUsecaseWithCache creates a Leaderboard Usecase with optional Redis short-TTL caching.
func NewUsecaseWithCache(leaderboardRepo Repository, rdb *infraRedis.RedisClient) Usecase {
	return NewUsecaseWithCacheStore(leaderboardRepo, newRedisCacheStore(rdb))
}

// NewUsecaseWithCacheStore creates a Leaderboard Usecase backed by an explicit CacheStore implementation.
func NewUsecaseWithCacheStore(leaderboardRepo Repository, cache CacheStore) Usecase {
	return &usecase{
		leaderboardRepo: leaderboardRepo,
		helper:          NewHelper(),
		cache:           cache,
	}
}

// CacheInvalidator deletes cached weekly leaderboard division standings and bumps the standing epoch.
type CacheInvalidator struct {
	cache CacheStore
}

// NewCacheInvalidator creates a weekly leaderboard cache invalidator backed by Redis.
func NewCacheInvalidator(rdb *infraRedis.RedisClient) *CacheInvalidator {
	return NewCacheInvalidatorWithStore(newRedisCacheStore(rdb))
}

// NewCacheInvalidatorWithStore creates a cache invalidator backed by an explicit CacheStore.
func NewCacheInvalidatorWithStore(cache CacheStore) *CacheInvalidator {
	return &CacheInvalidator{cache: cache}
}

// InvalidateWeeklyLeaderboard deletes the 4 current-week division keys and bumps the standing epoch in Redis.
func (c *CacheInvalidator) InvalidateWeeklyLeaderboard(ctx context.Context) {
	if c == nil || c.cache == nil {
		return
	}
	invalidateWeeklyCacheWithStore(ctx, c.cache)
}

// InvalidateWeeklyLeaderboardCache deletes the 4 current-week division keys and bumps the standing epoch in Redis.
func InvalidateWeeklyLeaderboardCache(ctx context.Context, rdb *infraRedis.RedisClient) {
	store := newRedisCacheStore(rdb)
	if store == nil {
		return
	}
	invalidateWeeklyCacheWithStore(ctx, store)
}

func divisionStandingsCacheKey(div LeagueDivision, seasonWeek int) string {
	return fmt.Sprintf("leaderboard:weekly:v2:%s:%d", div, seasonWeek)
}

func userStandingCacheKey(userID string, seasonWeek int) string {
	return fmt.Sprintf("leaderboard:standing:v2:%s:%d", userID, seasonWeek)
}

func weeklyEpochCacheKey(seasonWeek int) string {
	return fmt.Sprintf("leaderboard:epoch:v1:%d", seasonWeek)
}

func prevWeekRewardCacheKey(userID string, prevYear, prevWeek int) string {
	return fmt.Sprintf("leaderboard:prevreward:v1:%s:%d:%d", userID, prevYear, prevWeek)
}

func invalidateWeeklyCacheWithStore(ctx context.Context, cache CacheStore) {
	wibNow := time.Now().UTC().In(progression.WIBLocation)
	_, seasonWeek := wibNow.ISOWeek()
	keys := []string{
		divisionStandingsCacheKey(DivisionBronze, seasonWeek),
		divisionStandingsCacheKey(DivisionSilver, seasonWeek),
		divisionStandingsCacheKey(DivisionGold, seasonWeek),
		divisionStandingsCacheKey(DivisionDiamond, seasonWeek),
	}
	if err := cache.InvalidateStandings(ctx, keys, weeklyEpochCacheKey(seasonWeek), weeklyEpochCacheTTL); err != nil {
		log.Printf("leaderboard: failed to invalidate weekly cache keys: %v", err)
	}
}

func (u *usecase) loadDivisionStandings(ctx context.Context, cfg DivisionConfig, seasonWeek int) ([]LeaderboardEntry, int, error) {
	cacheKey := divisionStandingsCacheKey(cfg.Division, seasonWeek)
	if u.cache != nil {
		if raw, ok := u.cache.GetBytes(ctx, cacheKey); ok {
			var cached cachedDivisionStandings
			if jsonErr := json.Unmarshal(raw, &cached); jsonErr == nil {
				return cached.Entries, cached.TotalCompetitors, nil
			}
		}
	}

	val, err, _ := u.sfGroup.Do(cacheKey, func() (any, error) {
		sfCtx, sfCancel := context.WithTimeout(context.WithoutCancel(ctx), 15*time.Second)
		defer sfCancel()
		var (
			entries          []LeaderboardEntry
			totalCompetitors int
			qErr             error
		)
		if metaReader, ok := u.leaderboardRepo.(DivisionMetaReader); ok {
			entries, totalCompetitors, qErr = metaReader.GetDivisionStandingsWithTotal(sfCtx, cfg.MinXP, cfg.MaxXP, 50)
		} else {
			entries, qErr = u.leaderboardRepo.GetDivisionStandings(sfCtx, cfg.MinXP, cfg.MaxXP, 50)
			totalCompetitors = len(entries)
		}
		if qErr != nil {
			return nil, qErr
		}
		if entries == nil {
			entries = []LeaderboardEntry{}
		}
		if totalCompetitors < len(entries) {
			totalCompetitors = len(entries)
		}

		res := cachedDivisionStandings{
			Entries:          entries,
			TotalCompetitors: totalCompetitors,
		}
		if u.cache != nil {
			if payload, mErr := json.Marshal(res); mErr == nil {
				if setErr := u.cache.SetBytes(sfCtx, cacheKey, payload, leaderboardCacheTTL); setErr != nil {
					log.Printf("leaderboard: failed to write cache key %s: %v", cacheKey, setErr)
				}
			}
		}
		return res, nil
	})
	if err != nil {
		return nil, 0, err
	}
	res := val.(cachedDivisionStandings)
	copied := make([]LeaderboardEntry, len(res.Entries))
	copy(copied, res.Entries)
	return copied, res.TotalCompetitors, nil
}

func (u *usecase) loadUserStanding(ctx context.Context, userID string, seasonWeek int) (*LeaderboardEntry, error) {
	cacheKey := userStandingCacheKey(userID, seasonWeek)
	epochKey := weeklyEpochCacheKey(seasonWeek)
	var currentEpoch int64

	if u.cache != nil {
		if vals, err := u.cache.MGetBytes(ctx, epochKey, cacheKey); err == nil && len(vals) == 2 {
			if len(vals[0]) > 0 {
				if parsed, pErr := strconv.ParseInt(string(vals[0]), 10, 64); pErr == nil {
					currentEpoch = parsed
				}
			}
			if len(vals[1]) > 0 {
				var cached cachedUserStanding
				if jsonErr := json.Unmarshal(vals[1], &cached); jsonErr == nil && cached.Epoch == currentEpoch {
					entry := cached.Entry
					entry.TotalXP = cached.TotalXP
					return &entry, nil
				}
			}
		}
	}

	standing, err := u.leaderboardRepo.GetUserStanding(ctx, userID)
	if err != nil || standing == nil {
		return standing, err
	}
	if u.cache != nil {
		wrapper := cachedUserStanding{
			Epoch:   currentEpoch,
			Entry:   *standing,
			TotalXP: standing.TotalXP,
		}
		if payload, mErr := json.Marshal(wrapper); mErr == nil {
			if setErr := u.cache.SetBytes(ctx, cacheKey, payload, leaderboardCacheTTL); setErr != nil {
				log.Printf("leaderboard: failed to write standing cache %s: %v", cacheKey, setErr)
			}
		}
	}
	return standing, nil
}

func (u *usecase) loadPreviousWeekReward(ctx context.Context, rewardReader WeeklyRewardRepository, userID string, prevYear, prevWeek int) (*PendingWeeklyReward, error) {
	cacheKey := prevWeekRewardCacheKey(userID, prevYear, prevWeek)
	if u.cache != nil {
		if raw, ok := u.cache.GetBytes(ctx, cacheKey); ok {
			var cached cachedPrevWeekReward
			if jsonErr := json.Unmarshal(raw, &cached); jsonErr == nil {
				if !cached.HasReward {
					return nil, nil
				}
				return cached.Reward, nil
			}
		}
	}

	status, err := rewardReader.GetPreviousWeekRewardStatus(ctx, userID, prevYear, prevWeek)
	if err != nil {
		return nil, err
	}
	if u.cache != nil {
		wrapper := cachedPrevWeekReward{HasReward: status != nil, Reward: status}
		if payload, mErr := json.Marshal(wrapper); mErr == nil {
			if setErr := u.cache.SetBytes(ctx, cacheKey, payload, prevWeekRewardCacheTTL); setErr != nil {
				log.Printf("leaderboard: failed to write prev reward cache %s: %v", cacheKey, setErr)
			}
		}
	}
	return status, nil
}

func resolveStandingDivisionXP(standing *LeaderboardEntry) int {
	if standing == nil {
		return 0
	}
	if standing.TotalXP > 0 {
		return standing.TotalXP
	}
	if standing.WeeklyXP > 0 {
		return standing.WeeklyXP
	}
	return 0
}

// GetWeeklyLeaderboard orchestrates the weekly division standings and user rank
func (u *usecase) GetWeeklyLeaderboard(
	ctx context.Context,
	userID string,
	requestedDivision LeagueDivision,
) (*WeeklyLeaderboardResponse, error) {
	wibNow := time.Now().UTC().In(progression.WIBLocation)
	_, seasonWeek := wibNow.ISOWeek()
	daysRemaining := u.helper.CalculateDaysUntilSundayReset(wibNow)

	var preloadedStanding *LeaderboardEntry
	if strings.TrimSpace(string(requestedDivision)) == "" && userID != "" {
		if standing, err := u.loadUserStanding(ctx, userID, seasonWeek); err == nil && standing != nil {
			preloadedStanding = standing
			requestedDivision = u.helper.DetermineDivision(resolveStandingDivisionXP(standing))
		}
	}

	cfg := u.helper.GetDivisionConfig(requestedDivision)
	resolvedDivision := cfg.Division

	entries, totalCompetitors, err := u.loadDivisionStandings(ctx, cfg, seasonWeek)
	if err != nil {
		return nil, fmt.Errorf("failed to query division standings: %w", err)
	}

	var userRankItem *LeaderboardEntry
	var userDivision LeagueDivision
	for i := range entries {
		rank := i + 1
		entries[i].Rank = rank
		entries[i].Division = resolvedDivision
		entries[i].Zone = u.helper.CalculateZone(rank)
		entries[i].IsCurrentUser = (userID != "" && entries[i].UserID == userID)

		if entries[i].IsCurrentUser {
			copied := entries[i]
			userRankItem = &copied
			userDivision = resolvedDivision
		}
		// Avoid exposing internal user UUIDs on public unauthenticated responses or non-self rows.
		if !entries[i].IsCurrentUser {
			entries[i].UserID = ""
		}
	}

	// If current user is authenticated but not in top 50 of requested division, resolve their standing & actual division
	if userID != "" && userRankItem == nil {
		standing := preloadedStanding
		if standing == nil {
			if fetched, sErr := u.loadUserStanding(ctx, userID, seasonWeek); sErr == nil {
				standing = fetched
			}
		}
		if standing != nil {
			userDiv := u.helper.DetermineDivision(resolveStandingDivisionXP(standing))
			userDivision = userDiv
			if userDiv == resolvedDivision {
				standingCopy := *standing
				if standingCopy.Rank <= 0 {
					standingCopy.Rank = len(entries) + 1
				}
				standingCopy.Division = resolvedDivision
				standingCopy.IsCurrentUser = true
				standingCopy.Zone = u.helper.CalculateZone(standingCopy.Rank)
				userRankItem = &standingCopy
			}
		}
	}

	var lastWeekReward *PendingWeeklyReward
	if userID != "" {
		if rewardReader, ok := u.leaderboardRepo.(WeeklyRewardRepository); ok {
			prevYear, prevWeek := u.helper.PreviousSeasonISOWeek(wibNow)
			if status, rErr := u.loadPreviousWeekReward(ctx, rewardReader, userID, prevYear, prevWeek); rErr != nil {
				log.Printf("leaderboard: failed to check last week reward for user %s: %v", userID, rErr)
			} else if status != nil {
				divCfg := u.helper.GetDivisionConfig(status.Division)
				status.Division = divCfg.Division
				status.DivisionName = divCfg.Name
				lastWeekReward = status
			}
		}
	}

	return &WeeklyLeaderboardResponse{
		Division:         resolvedDivision,
		DivisionName:     cfg.Name,
		DivisionTier:     cfg.Tier,
		UserDivision:     userDivision,
		SeasonWeek:       seasonWeek,
		DaysRemaining:    daysRemaining,
		UserRank:         userRankItem,
		LastWeekReward:   lastWeekReward,
		Entries:          entries,
		TotalCompetitors: totalCompetitors,
	}, nil
}

// ClaimWeeklyReward settles and credits the authenticated user's previous-week Top-3 podium Gems prize once per week.
func (u *usecase) ClaimWeeklyReward(ctx context.Context, userID string) (*ClaimWeeklyRewardResponse, error) {
	if strings.TrimSpace(userID) == "" {
		return nil, apperror.ErrUnauthorized
	}
	rewardRepo, ok := u.leaderboardRepo.(WeeklyRewardRepository)
	if !ok {
		return nil, ErrNoPendingWeeklyReward
	}
	wibNow := time.Now().UTC().In(progression.WIBLocation)
	prevYear, prevWeek := u.helper.PreviousSeasonISOWeek(wibNow)
	res, err := rewardRepo.ClaimPreviousWeekRewardTx(ctx, userID, prevYear, prevWeek)
	if err != nil {
		return nil, err
	}
	if u.cache != nil {
		cacheKey := prevWeekRewardCacheKey(userID, prevYear, prevWeek)
		if delErr := u.cache.DelKeys(ctx, cacheKey); delErr != nil {
			log.Printf("leaderboard: failed to invalidate prev reward cache %s: %v", cacheKey, delErr)
		}
	}
	divCfg := u.helper.GetDivisionConfig(res.Reward.Division)
	res.Reward.Division = divCfg.Division
	res.Reward.DivisionName = divCfg.Name
	return res, nil
}

