package audio

import (
	"crypto/sha256"
	"encoding/hex"
	"regexp"
	"strings"
	"time"
	"unicode/utf8"

	"merantalk/backend/config"
	"merantalk/backend/internal/shared/apperror"
)

const (
	MaxAudioTextRunes         = 300
	DefaultPronounceRateLimit = 60
	DefaultPronounceMessage   = "terlalu banyak permintaan audio, silakan tunggu sebentar"
)

var whitespaceCollapseRegex = regexp.MustCompile(`[ \t\r\n]+`)

// Domain errors for the audio TTS subsystem.
var (
	ErrAudioTTSNotConfigured = apperror.NewServiceUnavailableError("AUDIO_TTS_UNAVAILABLE", "layanan suara cloud belum dikonfigurasi pada server")
	ErrInvalidAudioText      = apperror.NewBadRequestError("INVALID_AUDIO_TEXT", "teks pelafalan tidak valid atau terlalu panjang", nil)
	ErrUnsupportedLocale     = apperror.NewBadRequestError("UNSUPPORTED_AUDIO_LOCALE", "bahasa audio belum didukung", nil)
	ErrSynthesisFailed       = apperror.NewServiceUnavailableError("AUDIO_SYNTHESIS_FAILED", "gagal membuat audio pelafalan saat ini")
)

// AudioAsset represents a deterministic, CDN-backed synthesized speech clip stored in tts_audio_assets.
type AudioAsset struct {
	ID          string    `json:"id"`
	ContentHash string    `json:"content_hash"`
	Locale      string    `json:"locale"`
	VoiceID     string    `json:"voice_id"`
	TextPreview string    `json:"text_preview"`
	AudioURL    string    `json:"audio_url"`
	ByteSize    int       `json:"byte_size"`
	CreatedAt   time.Time `json:"created_at"`
}

// PronounceResponse is returned by GET /api/v1/audio/pronounce.
type PronounceResponse struct {
	AudioURL    string `json:"audio_url"`
	ContentHash string `json:"content_hash"`
	Locale      string `json:"locale"`
	Cached      bool   `json:"cached"`
}

// NormalizeLocale maps language codes (e.g., ja, ja-jp, en, en-us, en-gb) into canonical BCP-47 locales.
func NormalizeLocale(raw string) (string, bool) {
	cleaned := strings.ToLower(strings.TrimSpace(strings.ReplaceAll(raw, "_", "-")))
	switch cleaned {
	case "", "ja", "ja-jp":
		return "ja-JP", true
	case "en", "en-us":
		return "en-US", true
	case "en-gb", "en-uk":
		return "en-GB", true
	case "de", "de-de":
		return "de-DE", true
	case "zh", "zh-cn", "zh-hans", "zh-hans-cn", "cmn", "cmn-cn", "cmn-hans-cn":
		return "zh-CN", true
	case "fr", "fr-fr":
		return "fr-FR", true
	case "ko", "ko-kr":
		return "ko-KR", true
	default:
		return "", false
	}
}

// ResolveVoiceID picks the configured Neural/WaveNet voice name for a canonical locale,
// choosing provider-appropriate defaults when no explicit override is configured.
func ResolveVoiceID(locale string, cfg config.AudioConfig) string {
	provider := strings.ToLower(strings.TrimSpace(cfg.TTSProvider))
	switch locale {
	case "ja-JP":
		if strings.TrimSpace(cfg.VoiceJA) != "" {
			return strings.TrimSpace(cfg.VoiceJA)
		}
		if provider == "azure" {
			return "ja-JP-NanamiNeural"
		}
		return "ja-JP-Neural2-B"
	case "en-GB":
		if strings.TrimSpace(cfg.VoiceENGB) != "" {
			return strings.TrimSpace(cfg.VoiceENGB)
		}
		if provider == "azure" {
			return "en-GB-SoniaNeural"
		}
		return "en-GB-Neural2-A"
	case "de-DE":
		if strings.TrimSpace(cfg.VoiceDE) != "" {
			return strings.TrimSpace(cfg.VoiceDE)
		}
		if provider == "azure" {
			return "de-DE-KatjaNeural"
		}
		return "de-DE-Neural2-B"
	case "zh-CN":
		if strings.TrimSpace(cfg.VoiceZH) != "" {
			return strings.TrimSpace(cfg.VoiceZH)
		}
		if provider == "azure" {
			return "zh-CN-XiaoxiaoNeural"
		}
		return "cmn-CN-Wavenet-D"
	case "fr-FR":
		if strings.TrimSpace(cfg.VoiceFR) != "" {
			return strings.TrimSpace(cfg.VoiceFR)
		}
		if provider == "azure" {
			return "fr-FR-DeniseNeural"
		}
		return "fr-FR-Neural2-A"
	default:
		if strings.TrimSpace(cfg.VoiceENUS) != "" {
			return strings.TrimSpace(cfg.VoiceENUS)
		}
		if provider == "azure" {
			return "en-US-JennyNeural"
		}
		return "en-US-Neural2-J"
	}
}

// NormalizeAudioText collapses excess whitespace and enforces length bounds.
func NormalizeAudioText(raw string) (string, error) {
	normalized := strings.TrimSpace(whitespaceCollapseRegex.ReplaceAllString(raw, " "))
	count := utf8.RuneCountInString(normalized)
	if count == 0 || count > MaxAudioTextRunes {
		return "", ErrInvalidAudioText
	}
	return normalized, nil
}

// ComputeContentHash returns a deterministic SHA-256 hex key for (locale, voiceID, normalizedText).
func ComputeContentHash(locale, voiceID, normalizedText string) string {
	payload := strings.ToLower(strings.TrimSpace(locale)) + "|" +
		strings.TrimSpace(voiceID) + "|" +
		strings.TrimSpace(normalizedText)
	sum := sha256.Sum256([]byte(payload))
	return hex.EncodeToString(sum[:])
}

// ObjectKey returns the immutable CDN path for a synthesized audio clip.
func ObjectKey(locale, contentHash string) string {
	return "tts/v1/" + strings.ToLower(locale) + "/" + contentHash + ".mp3"
}

// TruncatePreview keeps a short human-readable preview for DB observability without storing large blobs.
func TruncatePreview(s string, maxRunes int) string {
	if maxRunes <= 0 {
		return ""
	}
	runes := []rune(s)
	if len(runes) <= maxRunes {
		return s
	}
	return string(runes[:maxRunes])
}
