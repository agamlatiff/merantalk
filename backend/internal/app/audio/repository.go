package audio

import (
	"context"
	"errors"
	"strings"
	"sync"
	"time"

	"merantalk/backend/infrastructure/postgres"
	"merantalk/backend/infrastructure/redis"

	"github.com/jackc/pgx/v5"
	"github.com/jackc/pgx/v5/pgconn"
	goredis "github.com/redis/go-redis/v9"
)

const audioURLCacheTTL = 7 * 24 * time.Hour

// Repository persists and caches deterministic TTS audio asset metadata.
type Repository interface {
	GetByHash(ctx context.Context, contentHash string) (*AudioAsset, error)
	SaveAsset(ctx context.Context, asset *AudioAsset) (*AudioAsset, error)
	GetCachedURL(ctx context.Context, contentHash string) (string, bool)
	SetCachedURL(ctx context.Context, contentHash, audioURL string)
}

type postgresRepository struct {
	pg  *postgres.PostgresDB
	rdb *redis.RedisClient
}

// NewRepository creates a PostgreSQL + optional Redis-backed audio asset repository.
func NewRepository(pg *postgres.PostgresDB, rdb *redis.RedisClient) Repository {
	return &postgresRepository{pg: pg, rdb: rdb}
}

func (r *postgresRepository) cacheKey(contentHash string) string {
	return "audio:tts:v1:" + contentHash
}

func (r *postgresRepository) GetCachedURL(ctx context.Context, contentHash string) (string, bool) {
	if r.rdb == nil || r.rdb.Client == nil || contentHash == "" {
		return "", false
	}
	val, err := r.rdb.Client.Get(ctx, r.cacheKey(contentHash)).Result()
	if err != nil || errors.Is(err, goredis.Nil) || strings.TrimSpace(val) == "" {
		return "", false
	}
	return val, true
}

func (r *postgresRepository) SetCachedURL(ctx context.Context, contentHash, audioURL string) {
	if r.rdb == nil || r.rdb.Client == nil || contentHash == "" || strings.TrimSpace(audioURL) == "" {
		return
	}
	_ = r.rdb.Client.Set(ctx, r.cacheKey(contentHash), audioURL, audioURLCacheTTL).Err()
}

func (r *postgresRepository) GetByHash(ctx context.Context, contentHash string) (*AudioAsset, error) {
	if r.pg == nil || r.pg.Pool == nil {
		return nil, nil
	}
	const query = `
		SELECT id::text, content_hash, locale, voice_id, text_preview, audio_url, byte_size, created_at
		FROM public.tts_audio_assets
		WHERE content_hash = $1
		LIMIT 1
	`
	var a AudioAsset
	err := r.pg.Pool.QueryRow(ctx, query, contentHash).Scan(
		&a.ID,
		&a.ContentHash,
		&a.Locale,
		&a.VoiceID,
		&a.TextPreview,
		&a.AudioURL,
		&a.ByteSize,
		&a.CreatedAt,
	)
	if err != nil {
		var pgErr *pgconn.PgError
		if errors.Is(err, pgx.ErrNoRows) || (errors.As(err, &pgErr) && pgErr.Code == "42P01") {
			return nil, nil
		}
		return nil, err
	}
	return &a, nil
}

func (r *postgresRepository) SaveAsset(ctx context.Context, asset *AudioAsset) (*AudioAsset, error) {
	if r.pg == nil || r.pg.Pool == nil || asset == nil {
		return asset, nil
	}
	const query = `
		INSERT INTO public.tts_audio_assets (content_hash, locale, voice_id, text_preview, audio_url, byte_size)
		VALUES ($1, $2, $3, $4, $5, $6)
		ON CONFLICT (content_hash) DO UPDATE
		SET audio_url = EXCLUDED.audio_url,
		    byte_size = GREATEST(public.tts_audio_assets.byte_size, EXCLUDED.byte_size)
		RETURNING id::text, content_hash, locale, voice_id, text_preview, audio_url, byte_size, created_at
	`
	var saved AudioAsset
	err := r.pg.Pool.QueryRow(
		ctx,
		query,
		asset.ContentHash,
		asset.Locale,
		asset.VoiceID,
		asset.TextPreview,
		asset.AudioURL,
		asset.ByteSize,
	).Scan(
		&saved.ID,
		&saved.ContentHash,
		&saved.Locale,
		&saved.VoiceID,
		&saved.TextPreview,
		&saved.AudioURL,
		&saved.ByteSize,
		&saved.CreatedAt,
	)
	if err != nil {
		return nil, err
	}
	return &saved, nil
}

// MockRepository provides an in-memory Repository implementation for unit tests.
type MockRepository struct {
	mu     sync.RWMutex
	Assets map[string]*AudioAsset
	Cache  map[string]string
}

func NewMockRepository() *MockRepository {
	return &MockRepository{
		Assets: make(map[string]*AudioAsset),
		Cache:  make(map[string]string),
	}
}

func (m *MockRepository) GetByHash(_ context.Context, contentHash string) (*AudioAsset, error) {
	m.mu.RLock()
	defer m.mu.RUnlock()
	if a, ok := m.Assets[contentHash]; ok {
		copyA := *a
		return &copyA, nil
	}
	return nil, nil
}

func (m *MockRepository) SaveAsset(_ context.Context, asset *AudioAsset) (*AudioAsset, error) {
	m.mu.Lock()
	defer m.mu.Unlock()
	copyA := *asset
	if copyA.ID == "" {
		copyA.ID = "aud_" + copyA.ContentHash[:12]
	}
	if copyA.CreatedAt.IsZero() {
		copyA.CreatedAt = time.Now().UTC()
	}
	m.Assets[copyA.ContentHash] = &copyA
	res := copyA
	return &res, nil
}

func (m *MockRepository) GetCachedURL(_ context.Context, contentHash string) (string, bool) {
	m.mu.RLock()
	defer m.mu.RUnlock()
	u, ok := m.Cache[contentHash]
	return u, ok && u != ""
}

func (m *MockRepository) SetCachedURL(_ context.Context, contentHash, audioURL string) {
	m.mu.Lock()
	defer m.mu.Unlock()
	if contentHash != "" && audioURL != "" {
		m.Cache[contentHash] = audioURL
	}
}
