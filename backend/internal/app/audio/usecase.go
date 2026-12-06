package audio

import (
	"context"
	"fmt"
	"strings"
	"time"

	"merantalk/backend/config"

	"golang.org/x/sync/singleflight"
)

// Usecase handles audio pronunciation resolution, deduplicated synthesis, and CDN caching.
type Usecase interface {
	IsCloudEnabled() bool
	Pronounce(ctx context.Context, rawText, rawLocale string) (*PronounceResponse, error)
}

type usecase struct {
	repo     Repository
	provider TTSProvider
	storage  ObjectStorage
	cfg      config.AudioConfig
	sf       singleflight.Group
}

// NewUsecase creates an Audio Usecase backed by Repository, TTSProvider, and ObjectStorage.
func NewUsecase(repo Repository, provider TTSProvider, storage ObjectStorage, cfg config.AudioConfig) Usecase {
	if provider == nil {
		provider = &noopTTSProvider{}
	}
	if storage == nil {
		storage = &noopObjectStorage{}
	}
	return &usecase{
		repo:     repo,
		provider: provider,
		storage:  storage,
		cfg:      cfg,
	}
}

func (u *usecase) IsCloudEnabled() bool {
	return u.provider.IsConfigured() && u.storage.IsConfigured()
}

func (u *usecase) Pronounce(ctx context.Context, rawText, rawLocale string) (*PronounceResponse, error) {
	normalizedText, err := NormalizeAudioText(rawText)
	if err != nil {
		return nil, err
	}

	locale, ok := NormalizeLocale(rawLocale)
	if !ok {
		return nil, ErrUnsupportedLocale
	}

	voiceID := ResolveVoiceID(locale, u.cfg)
	contentHash := ComputeContentHash(locale, voiceID, normalizedText)

	// 1. Fast path: Redis URL cache
	if u.repo != nil {
		if cachedURL, hit := u.repo.GetCachedURL(ctx, contentHash); hit {
			return &PronounceResponse{
				AudioURL:    cachedURL,
				ContentHash: contentHash,
				Locale:      locale,
				Cached:      true,
			}, nil
		}

		// 2. Persistent registry lookup in PostgreSQL
		existing, err := u.repo.GetByHash(ctx, contentHash)
		if err != nil {
			return nil, fmt.Errorf("failed to query tts audio asset: %w", err)
		}
		if existing != nil && strings.TrimSpace(existing.AudioURL) != "" {
			u.repo.SetCachedURL(ctx, contentHash, existing.AudioURL)
			return &PronounceResponse{
				AudioURL:    existing.AudioURL,
				ContentHash: contentHash,
				Locale:      locale,
				Cached:      true,
			}, nil
		}
	}

	// 3. Cache miss: verify TTS provider + object storage are configured before synthesizing
	if !u.provider.IsConfigured() || !u.storage.IsConfigured() {
		return nil, ErrAudioTTSNotConfigured
	}

	// Deduplicate concurrent requests for identical (locale, voice, text), detached from caller cancel
	v, err, _ := u.sf.Do(contentHash, func() (any, error) {
		sfCtx, sfCancel := context.WithTimeout(context.WithoutCancel(ctx), 25*time.Second)
		defer sfCancel()
		if u.repo != nil {
			if existing, err := u.repo.GetByHash(sfCtx, contentHash); err == nil && existing != nil && existing.AudioURL != "" {
				u.repo.SetCachedURL(sfCtx, contentHash, existing.AudioURL)
				return &PronounceResponse{
					AudioURL:    existing.AudioURL,
					ContentHash: contentHash,
					Locale:      locale,
					Cached:      true,
				}, nil
			}
		}

		mp3Bytes, synthErr := u.provider.SynthesizeMP3(sfCtx, normalizedText, locale, voiceID)
		if synthErr != nil || len(mp3Bytes) == 0 {
			return nil, ErrSynthesisFailed
		}

		key := ObjectKey(locale, contentHash)
		cdnURL, uploadErr := u.storage.PutPublicMP3(sfCtx, key, mp3Bytes)
		if uploadErr != nil || strings.TrimSpace(cdnURL) == "" {
			return nil, ErrSynthesisFailed
		}

		if u.repo != nil {
			saved, saveErr := u.repo.SaveAsset(sfCtx, &AudioAsset{
				ContentHash: contentHash,
				Locale:      locale,
				VoiceID:     voiceID,
				TextPreview: TruncatePreview(normalizedText, 160),
				AudioURL:    cdnURL,
				ByteSize:    len(mp3Bytes),
			})
			if saveErr == nil && saved != nil {
				cdnURL = saved.AudioURL
			}
			u.repo.SetCachedURL(sfCtx, contentHash, cdnURL)
		}

		return &PronounceResponse{
			AudioURL:    cdnURL,
			ContentHash: contentHash,
			Locale:      locale,
			Cached:      false,
		}, nil
	})
	if err != nil {
		return nil, err
	}

	res, _ := v.(*PronounceResponse)
	return res, nil
}
