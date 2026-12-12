package audio_test

import (
	"context"
	"errors"
	"net/http"
	"net/http/httptest"
	"sync/atomic"
	"testing"

	"merantalk/backend/config"
	"merantalk/backend/internal/app/audio"
	"merantalk/backend/internal/shared/apperror"

	"github.com/gin-gonic/gin"
)

type stubTTSProvider struct {
	configured bool
	calls      atomic.Int32
	mp3        []byte
	err        error
}

func (s *stubTTSProvider) IsConfigured() bool { return s.configured }
func (s *stubTTSProvider) SynthesizeMP3(_ context.Context, _, _, _ string) ([]byte, error) {
	s.calls.Add(1)
	if s.err != nil {
		return nil, s.err
	}
	return s.mp3, nil
}

type stubObjectStorage struct {
	configured bool
	calls      atomic.Int32
	urlPrefix  string
	err        error
}

func (s *stubObjectStorage) IsConfigured() bool { return s.configured }
func (s *stubObjectStorage) PutPublicMP3(_ context.Context, objectKey string, _ []byte) (string, error) {
	s.calls.Add(1)
	if s.err != nil {
		return "", s.err
	}
	return s.urlPrefix + "/" + objectKey, nil
}

func TestPronounce_UnconfiguredReturns503UnlessCached(t *testing.T) {
	repo := audio.NewMockRepository()
	uc := audio.NewUsecase(repo, nil, nil, config.AudioConfig{})
	ctx := context.Background()

	if uc.IsCloudEnabled() {
		t.Fatal("expected IsCloudEnabled to be false when TTS/storage unconfigured")
	}

	_, err := uc.Pronounce(ctx, "おはようございます", "ja-JP")
	var domErr *apperror.DomainError
	if !errors.As(err, &domErr) || domErr.Code != "AUDIO_TTS_UNAVAILABLE" {
		t.Fatalf("expected AUDIO_TTS_UNAVAILABLE, got %v", err)
	}

	// Pre-populated CDN entry must still resolve cleanly even when runtime synthesis keys are absent
	voiceID := audio.ResolveVoiceID("ja-JP", config.AudioConfig{})
	hash := audio.ComputeContentHash("ja-JP", voiceID, "おはようございます")
	_, _ = repo.SaveAsset(ctx, &audio.AudioAsset{
		ContentHash: hash,
		Locale:      "ja-JP",
		VoiceID:     voiceID,
		TextPreview: "おはようございます",
		AudioURL:    "https://cdn.example.com/tts/v1/ja-jp/" + hash + ".mp3",
		ByteSize:    1234,
	})

	res, err := uc.Pronounce(ctx, "おはようございます", "ja")
	if err != nil {
		t.Fatalf("expected cached lookup to succeed, got %v", err)
	}
	if !res.Cached || res.AudioURL != "https://cdn.example.com/tts/v1/ja-jp/"+hash+".mp3" {
		t.Fatalf("unexpected cached response: %+v", res)
	}
}

func TestPronounce_SynthesizesOnceAndCaches(t *testing.T) {
	repo := audio.NewMockRepository()
	provider := &stubTTSProvider{configured: true, mp3: []byte("ID3mockmp3bytes")}
	storage := &stubObjectStorage{configured: true, urlPrefix: "https://cdn.merantalk.com"}
	uc := audio.NewUsecase(repo, provider, storage, config.AudioConfig{})
	ctx := context.Background()

	first, err := uc.Pronounce(ctx, "こんにちは", "ja-JP")
	if err != nil {
		t.Fatalf("first synthesize failed: %v", err)
	}
	if first.Cached || provider.calls.Load() != 1 || storage.calls.Load() != 1 {
		t.Fatalf("expected exactly 1 synthesis+upload on cache miss, got cached=%v synth=%d upload=%d",
			first.Cached, provider.calls.Load(), storage.calls.Load())
	}

	second, err := uc.Pronounce(ctx, "  こんにちは  ", "ja")
	if err != nil {
		t.Fatalf("second cached lookup failed: %v", err)
	}
	if !second.Cached || second.AudioURL != first.AudioURL || provider.calls.Load() != 1 {
		t.Fatalf("expected cached hit without extra synthesis, got cached=%v calls=%d", second.Cached, provider.calls.Load())
	}
}

func TestPronounce_ValidationAndHandlerHTTP(t *testing.T) {
	gin.SetMode(gin.TestMode)
	repo := audio.NewMockRepository()
	provider := &stubTTSProvider{configured: true, mp3: []byte("mp3")}
	storage := &stubObjectStorage{configured: true, urlPrefix: "https://cdn.merantalk.com"}
	uc := audio.NewUsecase(repo, provider, storage, config.AudioConfig{})
	h := audio.NewHandler(uc)

	r := gin.New()
	v1 := r.Group("/api/v1")
	h.RegisterRoutes(v1, nil)

	// Missing text -> 400
	reqBad := httptest.NewRequest(http.MethodGet, "/api/v1/audio/pronounce?text=&lang=ja-JP", nil)
	recBad := httptest.NewRecorder()
	r.ServeHTTP(recBad, reqBad)
	if recBad.Code != http.StatusBadRequest {
		t.Fatalf("expected 400 for empty text, got %d", recBad.Code)
	}

	// Valid text -> 200
	reqOK := httptest.NewRequest(http.MethodGet, "/api/v1/audio/pronounce?text=Hello&lang=en-US", nil)
	recOK := httptest.NewRecorder()
	r.ServeHTTP(recOK, reqOK)
	if recOK.Code != http.StatusOK {
		t.Fatalf("expected 200 for valid text, got %d body=%s", recOK.Code, recOK.Body.String())
	}
}

func TestResolveVoiceID_GermanDefaultAndOverride(t *testing.T) {
	if got := audio.ResolveVoiceID("de-DE", config.AudioConfig{}); got != "de-DE-Neural2-B" {
		t.Fatalf("expected default German voice de-DE-Neural2-B, got %q", got)
	}
	if got := audio.ResolveVoiceID("de-DE", config.AudioConfig{VoiceDE: "de-DE-KatjaNeural"}); got != "de-DE-KatjaNeural" {
		t.Fatalf("expected overridden German voice de-DE-KatjaNeural, got %q", got)
	}

	repo := audio.NewMockRepository()
	provider := &stubTTSProvider{configured: true, mp3: []byte("ID3de")}
	storage := &stubObjectStorage{configured: true, urlPrefix: "https://cdn.merantalk.com"}
	uc := audio.NewUsecase(repo, provider, storage, config.AudioConfig{VoiceDE: "de-DE-Neural2-B"})

	res, err := uc.Pronounce(context.Background(), "Guten Morgen", "de")
	if err != nil {
		t.Fatalf("German pronounce failed: %v", err)
	}
	if res.Locale != "de-DE" {
		t.Fatalf("expected locale de-DE, got %q", res.Locale)
	}
	expectedHash := audio.ComputeContentHash("de-DE", "de-DE-Neural2-B", "Guten Morgen")
	if res.ContentHash != expectedHash {
		t.Fatalf("expected German content hash %q, got %q", expectedHash, res.ContentHash)
	}
	if res.AudioURL != "https://cdn.merantalk.com/tts/v1/de-de/"+expectedHash+".mp3" {
		t.Fatalf("unexpected German audio URL: %q", res.AudioURL)
	}
}

func TestResolveVoiceID_MandarinGoogleAzureAndOverride(t *testing.T) {
	for _, rawLocale := range []string{"zh", "zh-CN", "zh-Hans", "cmn", "cmn-CN", "cmn-Hans-CN"} {
		norm, ok := audio.NormalizeLocale(rawLocale)
		if !ok || norm != "zh-CN" {
			t.Fatalf("NormalizeLocale(%q) = (%q, %v), want (\"zh-CN\", true)", rawLocale, norm, ok)
		}
	}
	if got := audio.ResolveVoiceID("zh-CN", config.AudioConfig{TTSProvider: "google"}); got != "cmn-CN-Wavenet-D" {
		t.Fatalf("expected Google Mandarin default cmn-CN-Wavenet-D, got %q", got)
	}
	if got := audio.ResolveVoiceID("zh-CN", config.AudioConfig{TTSProvider: "azure"}); got != "zh-CN-XiaoxiaoNeural" {
		t.Fatalf("expected Azure Mandarin default zh-CN-XiaoxiaoNeural, got %q", got)
	}
	if got := audio.ResolveVoiceID("zh-CN", config.AudioConfig{TTSProvider: "google", VoiceZH: "cmn-CN-Wavenet-A"}); got != "cmn-CN-Wavenet-A" {
		t.Fatalf("expected overridden Mandarin voice cmn-CN-Wavenet-A, got %q", got)
	}
}

func TestResolveVoiceID_FrenchDefaultAzureAndOverride(t *testing.T) {
	norm, ok := audio.NormalizeLocale("fr")
	if !ok || norm != "fr-FR" {
		t.Fatalf("NormalizeLocale(\"fr\") = (%q, %v), want (\"fr-FR\", true)", norm, ok)
	}
	if got := audio.ResolveVoiceID("fr-FR", config.AudioConfig{TTSProvider: "google"}); got != "fr-FR-Neural2-A" {
		t.Fatalf("expected Google French default fr-FR-Neural2-A, got %q", got)
	}
	if got := audio.ResolveVoiceID("fr-FR", config.AudioConfig{TTSProvider: "azure"}); got != "fr-FR-DeniseNeural" {
		t.Fatalf("expected Azure French default fr-FR-DeniseNeural, got %q", got)
	}
	if got := audio.ResolveVoiceID("fr-FR", config.AudioConfig{TTSProvider: "google", VoiceFR: "fr-FR-Neural2-B"}); got != "fr-FR-Neural2-B" {
		t.Fatalf("expected overridden French voice fr-FR-Neural2-B, got %q", got)
	}
}
