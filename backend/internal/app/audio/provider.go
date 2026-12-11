package audio

import (
	"bytes"
	"context"
	"encoding/base64"
	"encoding/json"
	"fmt"
	"html"
	"io"
	"net/http"
	"strings"
	"time"

	"merantalk/backend/config"
)

// TTSProvider synthesizes plain text into MP3 audio bytes.
type TTSProvider interface {
	IsConfigured() bool
	SynthesizeMP3(ctx context.Context, text, locale, voiceID string) ([]byte, error)
}

// NewTTSProvider builds the configured Neural TTS provider (google, azure, or openai).
func NewTTSProvider(cfg config.AudioConfig) TTSProvider {
	switch strings.ToLower(strings.TrimSpace(cfg.TTSProvider)) {
	case "google":
		return &googleTTSProvider{
			apiKey: strings.TrimSpace(cfg.TTSAPIKey),
			client: &http.Client{Timeout: 15 * time.Second},
		}
	case "azure":
		return &azureTTSProvider{
			apiKey: strings.TrimSpace(cfg.TTSAPIKey),
			region: strings.TrimSpace(cfg.TTSRegion),
			client: &http.Client{Timeout: 15 * time.Second},
		}
	case "openai":
		return &openAITTSProvider{
			apiKey: strings.TrimSpace(cfg.TTSAPIKey),
			client: &http.Client{Timeout: 20 * time.Second},
		}
	default:
		return &noopTTSProvider{}
	}
}

type noopTTSProvider struct{}

func (n *noopTTSProvider) IsConfigured() bool { return false }
func (n *noopTTSProvider) SynthesizeMP3(_ context.Context, _, _, _ string) ([]byte, error) {
	return nil, ErrAudioTTSNotConfigured
}

// ── Google Cloud Text-to-Speech REST Provider ──
type googleTTSProvider struct {
	apiKey string
	client *http.Client
}

func (g *googleTTSProvider) IsConfigured() bool {
	return g.apiKey != ""
}

func (g *googleTTSProvider) SynthesizeMP3(ctx context.Context, text, locale, voiceID string) ([]byte, error) {
	if !g.IsConfigured() {
		return nil, ErrAudioTTSNotConfigured
	}
	googleLangCode := locale
	if locale == "zh-CN" || strings.HasPrefix(strings.ToLower(voiceID), "cmn-") {
		googleLangCode = "cmn-CN"
	}
	payload := map[string]any{
		"input": map[string]string{"text": text},
		"voice": map[string]string{
			"languageCode": googleLangCode,
			"name":         voiceID,
		},
		"audioConfig": map[string]any{
			"audioEncoding":   "MP3",
			"speakingRate":    0.96,
			"sampleRateHertz": 24000,
		},
	}
	body, err := json.Marshal(payload)
	if err != nil {
		return nil, err
	}

	req, err := http.NewRequestWithContext(ctx, http.MethodPost, "https://texttospeech.googleapis.com/v1/text:synthesize", bytes.NewReader(body))
	if err != nil {
		return nil, err
	}
	req.Header.Set("Content-Type", "application/json")
	req.Header.Set("X-Goog-Api-Key", g.apiKey)

	resp, err := g.client.Do(req)
	if err != nil {
		return nil, fmt.Errorf("google tts request failed: %w", err)
	}
	defer resp.Body.Close()

	respBytes, err := io.ReadAll(io.LimitReader(resp.Body, 4<<20))
	if err != nil {
		return nil, err
	}
	if resp.StatusCode < 200 || resp.StatusCode >= 300 {
		return nil, fmt.Errorf("google tts status %d", resp.StatusCode)
	}

	var parsed struct {
		AudioContent string `json:"audioContent"`
	}
	if err := json.Unmarshal(respBytes, &parsed); err != nil || parsed.AudioContent == "" {
		return nil, fmt.Errorf("invalid google tts response payload")
	}
	return base64.StdEncoding.DecodeString(parsed.AudioContent)
}

// ── Azure Speech Neural TTS REST Provider ──
type azureTTSProvider struct {
	apiKey string
	region string
	client *http.Client
}

func (a *azureTTSProvider) IsConfigured() bool {
	return a.apiKey != "" && a.region != ""
}

func (a *azureTTSProvider) SynthesizeMP3(ctx context.Context, text, locale, voiceID string) ([]byte, error) {
	if !a.IsConfigured() {
		return nil, ErrAudioTTSNotConfigured
	}
	ssml := fmt.Sprintf(
		`<speak version='1.0' xml:lang='%s'><voice xml:lang='%s' name='%s'>%s</voice></speak>`,
		html.EscapeString(locale),
		html.EscapeString(locale),
		html.EscapeString(voiceID),
		html.EscapeString(text),
	)
	endpoint := fmt.Sprintf("https://%s.tts.speech.microsoft.com/cognitiveservices/v1", a.region)
	req, err := http.NewRequestWithContext(ctx, http.MethodPost, endpoint, strings.NewReader(ssml))
	if err != nil {
		return nil, err
	}
	req.Header.Set("Ocp-Apim-Subscription-Key", a.apiKey)
	req.Header.Set("Content-Type", "application/ssml+xml")
	req.Header.Set("X-Microsoft-OutputFormat", "audio-24khz-48kbitrate-mono-mp3")
	req.Header.Set("User-Agent", "merantalk-audio-engine")

	resp, err := a.client.Do(req)
	if err != nil {
		return nil, fmt.Errorf("azure tts request failed: %w", err)
	}
	defer resp.Body.Close()

	mp3, err := io.ReadAll(io.LimitReader(resp.Body, 4<<20))
	if err != nil {
		return nil, err
	}
	if resp.StatusCode < 200 || resp.StatusCode >= 300 || len(mp3) == 0 {
		return nil, fmt.Errorf("azure tts status %d", resp.StatusCode)
	}
	return mp3, nil
}

// ── OpenAI TTS REST Provider ──
type openAITTSProvider struct {
	apiKey string
	client *http.Client
}

func (o *openAITTSProvider) IsConfigured() bool {
	return o.apiKey != ""
}

func (o *openAITTSProvider) SynthesizeMP3(ctx context.Context, text, _, voiceID string) ([]byte, error) {
	if !o.IsConfigured() {
		return nil, ErrAudioTTSNotConfigured
	}
	voice := voiceID
	if voice == "" || strings.Contains(voice, "Neural") {
		voice = "alloy"
	}
	payload := map[string]any{
		"model":           "gpt-4o-mini-tts",
		"input":           text,
		"voice":           voice,
		"response_format": "mp3",
	}
	body, err := json.Marshal(payload)
	if err != nil {
		return nil, err
	}
	req, err := http.NewRequestWithContext(ctx, http.MethodPost, "https://api.openai.com/v1/audio/speech", bytes.NewReader(body))
	if err != nil {
		return nil, err
	}
	req.Header.Set("Authorization", "Bearer "+o.apiKey)
	req.Header.Set("Content-Type", "application/json")

	resp, err := o.client.Do(req)
	if err != nil {
		return nil, fmt.Errorf("openai tts request failed: %w", err)
	}
	defer resp.Body.Close()

	mp3, err := io.ReadAll(io.LimitReader(resp.Body, 4<<20))
	if err != nil {
		return nil, err
	}
	if resp.StatusCode < 200 || resp.StatusCode >= 300 || len(mp3) == 0 {
		return nil, fmt.Errorf("openai tts status %d", resp.StatusCode)
	}
	return mp3, nil
}
