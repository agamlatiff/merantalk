package config

import "strings"

type MidtransConfig struct {
	ServerKey    string
	SignatureKey string
	ClientKey    string
	IsProduction bool
}

func (c MidtransConfig) SnapBaseURL() string {
	if c.IsProduction {
		return "https://app.midtrans.com/snap/v1/transactions"
	}
	return "https://app.sandbox.midtrans.com/snap/v1/transactions"
}

// WebhookSignatureKey returns the dedicated Midtrans Signature Secret Key when configured
// (Midtrans Multiple Server Keys), falling back to ServerKey for legacy accounts.
func (c MidtransConfig) WebhookSignatureKey() string {
	if sig := strings.TrimSpace(c.SignatureKey); sig != "" {
		return sig
	}
	return strings.TrimSpace(c.ServerKey)
}

func loadMidtransConfig() MidtransConfig {
	return MidtransConfig{
		ServerKey:    getEnv("MIDTRANS_SERVER_KEY", ""),
		SignatureKey: getEnv("MIDTRANS_SIGNATURE_KEY", ""),
		ClientKey:    getEnv("MIDTRANS_CLIENT_KEY", ""),
		IsProduction: parseBoolEnv("MIDTRANS_IS_PRODUCTION", false),
	}
}

type AudioConfig struct {
	TTSProvider        string
	TTSAPIKey          string
	TTSRegion          string
	VoiceJA            string
	VoiceENUS          string
	VoiceENGB          string
	VoiceDE            string
	VoiceZH            string
	VoiceFR            string
	BlobReadWriteToken string
	S3Endpoint         string
	S3Bucket           string
	S3Region           string
	S3AccessKey        string
	S3SecretKey        string
	PublicBaseURL      string
}

func loadAudioConfig() AudioConfig {
	return AudioConfig{
		TTSProvider:        strings.ToLower(getEnv("AUDIO_TTS_PROVIDER", "")),
		TTSAPIKey:          getEnv("AUDIO_TTS_API_KEY", ""),
		TTSRegion:          getEnv("AUDIO_TTS_REGION", ""),
		VoiceJA:            getEnv("AUDIO_VOICE_JA", "ja-JP-Neural2-B"),
		VoiceENUS:          getEnv("AUDIO_VOICE_EN_US", "en-US-Neural2-J"),
		VoiceENGB:          getEnv("AUDIO_VOICE_EN_GB", "en-GB-Neural2-A"),
		VoiceDE:            getEnv("AUDIO_VOICE_DE", "de-DE-Neural2-B"),
		VoiceZH:            getEnv("AUDIO_VOICE_ZH", ""),
		VoiceFR:            getEnv("AUDIO_VOICE_FR", ""),
		BlobReadWriteToken: getEnv("BLOB_READ_WRITE_TOKEN", ""),
		S3Endpoint:         getEnv("AUDIO_S3_ENDPOINT", ""),
		S3Bucket:           getEnv("AUDIO_S3_BUCKET", ""),
		S3Region:           getEnv("AUDIO_S3_REGION", "auto"),
		S3AccessKey:        getEnv("AUDIO_S3_ACCESS_KEY", ""),
		S3SecretKey:        getEnv("AUDIO_S3_SECRET_KEY", ""),
		PublicBaseURL:      strings.TrimRight(getEnv("AUDIO_CDN_PUBLIC_BASE_URL", ""), "/"),
	}
}
