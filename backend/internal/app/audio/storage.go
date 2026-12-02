package audio

import (
	"bytes"
	"context"
	"crypto/hmac"
	"crypto/sha256"
	"encoding/hex"
	"encoding/json"
	"fmt"
	"io"
	"net/http"
	"net/url"
	"strings"
	"time"

	"merantalk/backend/config"
)

// ObjectStorage uploads immutable MP3 clips and returns their public CDN URL.
type ObjectStorage interface {
	IsConfigured() bool
	PutPublicMP3(ctx context.Context, objectKey string, data []byte) (string, error)
}

// NewObjectStorage selects Vercel Blob or S3-compatible (Cloudflare R2) storage based on configuration.
func NewObjectStorage(cfg config.AudioConfig) ObjectStorage {
	if strings.TrimSpace(cfg.BlobReadWriteToken) != "" {
		return &vercelBlobStorage{
			token:  strings.TrimSpace(cfg.BlobReadWriteToken),
			client: &http.Client{Timeout: 15 * time.Second},
		}
	}
	if strings.TrimSpace(cfg.S3Endpoint) != "" &&
		strings.TrimSpace(cfg.S3Bucket) != "" &&
		strings.TrimSpace(cfg.S3AccessKey) != "" &&
		strings.TrimSpace(cfg.S3SecretKey) != "" &&
		strings.TrimSpace(cfg.PublicBaseURL) != "" {
		region := strings.TrimSpace(cfg.S3Region)
		if region == "" {
			region = "auto"
		}
		return &s3CompatibleStorage{
			endpoint:      strings.TrimRight(strings.TrimSpace(cfg.S3Endpoint), "/"),
			bucket:        strings.TrimSpace(cfg.S3Bucket),
			region:        region,
			accessKey:     strings.TrimSpace(cfg.S3AccessKey),
			secretKey:     strings.TrimSpace(cfg.S3SecretKey),
			publicBaseURL: strings.TrimRight(strings.TrimSpace(cfg.PublicBaseURL), "/"),
			client:        &http.Client{Timeout: 15 * time.Second},
		}
	}
	return &noopObjectStorage{}
}

type noopObjectStorage struct{}

func (n *noopObjectStorage) IsConfigured() bool { return false }
func (n *noopObjectStorage) PutPublicMP3(_ context.Context, _ string, _ []byte) (string, error) {
	return "", ErrAudioTTSNotConfigured
}

// ── Vercel Blob REST Storage ──
type vercelBlobStorage struct {
	token  string
	client *http.Client
}

func (v *vercelBlobStorage) IsConfigured() bool {
	return v.token != ""
}

func (v *vercelBlobStorage) PutPublicMP3(ctx context.Context, objectKey string, data []byte) (string, error) {
	if !v.IsConfigured() {
		return "", ErrAudioTTSNotConfigured
	}
	cleanKey := strings.TrimLeft(objectKey, "/")
	endpoint := "https://blob.vercel-storage.com/" + cleanKey

	req, err := http.NewRequestWithContext(ctx, http.MethodPut, endpoint, bytes.NewReader(data))
	if err != nil {
		return "", err
	}
	req.Header.Set("Authorization", "Bearer "+v.token)
	req.Header.Set("x-api-version", "7")
	req.Header.Set("x-content-type", "audio/mpeg")
	req.Header.Set("x-add-random-suffix", "0")
	req.Header.Set("x-cache-control-max-age", "31536000")

	resp, err := v.client.Do(req)
	if err != nil {
		return "", fmt.Errorf("vercel blob upload failed: %w", err)
	}
	defer resp.Body.Close()

	body, err := io.ReadAll(io.LimitReader(resp.Body, 1<<20))
	if err != nil {
		return "", err
	}
	if resp.StatusCode < 200 || resp.StatusCode >= 300 {
		return "", fmt.Errorf("vercel blob status %d", resp.StatusCode)
	}

	var parsed struct {
		URL string `json:"url"`
	}
	if err := json.Unmarshal(body, &parsed); err != nil || parsed.URL == "" {
		return "", fmt.Errorf("invalid vercel blob response")
	}
	return parsed.URL, nil
}

// ── S3 / Cloudflare R2 SigV4 Storage ──
type s3CompatibleStorage struct {
	endpoint      string
	bucket        string
	region        string
	accessKey     string
	secretKey     string
	publicBaseURL string
	client        *http.Client
}

func (s *s3CompatibleStorage) IsConfigured() bool {
	return s.endpoint != "" && s.bucket != "" && s.accessKey != "" && s.secretKey != "" && s.publicBaseURL != ""
}

func (s *s3CompatibleStorage) PutPublicMP3(ctx context.Context, objectKey string, data []byte) (string, error) {
	if !s.IsConfigured() {
		return "", ErrAudioTTSNotConfigured
	}
	cleanKey := strings.TrimLeft(objectKey, "/")
	targetURL := fmt.Sprintf("%s/%s/%s", s.endpoint, url.PathEscape(s.bucket), cleanKey)
	parsedURL, err := url.Parse(targetURL)
	if err != nil {
		return "", err
	}

	now := time.Now().UTC()
	amzDate := now.Format("20060102T150405Z")
	dateStamp := now.Format("20060102")
	payloadSum := sha256.Sum256(data)
	payloadHash := hex.EncodeToString(payloadSum[:])

	req, err := http.NewRequestWithContext(ctx, http.MethodPut, targetURL, bytes.NewReader(data))
	if err != nil {
		return "", err
	}
	req.Header.Set("Host", parsedURL.Host)
	req.Header.Set("Content-Type", "audio/mpeg")
	req.Header.Set("Cache-Control", "public, max-age=31536000, immutable")
	req.Header.Set("x-amz-date", amzDate)
	req.Header.Set("x-amz-content-sha256", payloadHash)

	canonicalHeaders := fmt.Sprintf(
		"cache-control:%s\ncontent-type:%s\nhost:%s\nx-amz-content-sha256:%s\nx-amz-date:%s\n",
		"public, max-age=31536000, immutable",
		"audio/mpeg",
		parsedURL.Host,
		payloadHash,
		amzDate,
	)
	signedHeaders := "cache-control;content-type;host;x-amz-content-sha256;x-amz-date"
	canonicalRequest := fmt.Sprintf("PUT\n%s\n\n%s\n%s\n%s", parsedURL.EscapedPath(), canonicalHeaders, signedHeaders, payloadHash)
	reqHash := sha256.Sum256([]byte(canonicalRequest))
	credentialScope := fmt.Sprintf("%s/%s/s3/aws4_request", dateStamp, s.region)
	stringToSign := fmt.Sprintf("AWS4-HMAC-SHA256\n%s\n%s\n%s", amzDate, credentialScope, hex.EncodeToString(reqHash[:]))

	kDate := hmacSHA256([]byte("AWS4"+s.secretKey), dateStamp)
	kRegion := hmacSHA256(kDate, s.region)
	kService := hmacSHA256(kRegion, "s3")
	kSigning := hmacSHA256(kService, "aws4_request")
	signature := hex.EncodeToString(hmacSHA256(kSigning, stringToSign))

	authHeader := fmt.Sprintf(
		"AWS4-HMAC-SHA256 Credential=%s/%s, SignedHeaders=%s, Signature=%s",
		s.accessKey, credentialScope, signedHeaders, signature,
	)
	req.Header.Set("Authorization", authHeader)

	resp, err := s.client.Do(req)
	if err != nil {
		return "", fmt.Errorf("s3 upload failed: %w", err)
	}
	defer resp.Body.Close()
	_, _ = io.Copy(io.Discard, io.LimitReader(resp.Body, 4096))

	if resp.StatusCode < 200 || resp.StatusCode >= 300 {
		return "", fmt.Errorf("s3 upload status %d", resp.StatusCode)
	}
	return s.publicBaseURL + "/" + cleanKey, nil
}

func hmacSHA256(key []byte, data string) []byte {
	mac := hmac.New(sha256.New, key)
	_, _ = mac.Write([]byte(data))
	return mac.Sum(nil)
}
