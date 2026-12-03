package config

import (
	"fmt"
	"net/url"
	"os"
	"strconv"
	"strings"

	"github.com/joho/godotenv"
)

type Config struct {
	App      AppConfig
	Database DatabaseConfig
	Redis    RedisConfig
	JWT      JWTConfig
	OAuth    OAuthConfig
	Midtrans MidtransConfig
	Audio    AudioConfig
	HTTP     HTTPConfig
}

type AppConfig struct {
	Env  string
	Port string
}

type DatabaseConfig struct {
	Host      string
	Port      string
	User      string
	Password  string
	Name      string
	SSLMode   string
	MaxConns  int32
	MinConns  int32
	PgBouncer bool
}

type RedisConfig struct {
	Host         string
	Port         string
	Password     string
	TLS          bool
	PoolSize     int
	MinIdleConns int
}

type JWTConfig struct {
	Secret                  string
	AccessExpirationMinutes int
	RefreshExpirationDays   int
}

type OAuthConfig struct {
	GoogleClientID     string
	GoogleClientSecret string
}

type MidtransConfig struct {
	ServerKey    string
	ClientKey    string
	IsProduction bool
}

func (c MidtransConfig) SnapBaseURL() string {
	if c.IsProduction {
		return "https://app.midtrans.com/snap/v1/transactions"
	}
	return "https://app.sandbox.midtrans.com/snap/v1/transactions"
}

type AudioConfig struct {
	TTSProvider        string
	TTSAPIKey          string
	TTSRegion          string
	VoiceJA            string
	VoiceENUS          string
	VoiceENGB          string
	VoiceDE            string
	BlobReadWriteToken string
	S3Endpoint         string
	S3Bucket           string
	S3Region           string
	S3AccessKey        string
	S3SecretKey        string
	PublicBaseURL      string
}

type HTTPConfig struct {
	CORSAllowedOrigins []string
	TrustedProxies     []string
}

func getEnv(key, fallback string) string {
	if value, exists := os.LookupEnv(key); exists {
		if trimmed := strings.TrimSpace(value); trimmed != "" {
			return trimmed
		}
	}
	return fallback
}

const (
	defaultDevJWTSecret     = "super-secret-jwt-key-must-be-at-least-32-chars-long"
	defaultDevDBPassword    = "merantalk_secret"
	defaultDevRedisPassword = "merantalk_redis_secret"
)

func (c AppConfig) IsLocalDevOrTest() bool {
	env := strings.ToLower(strings.TrimSpace(c.Env))
	return env == "development" || env == "test"
}

func (c AppConfig) Validate() error {
	switch strings.ToLower(strings.TrimSpace(c.Env)) {
	case "development", "test", "staging", "production":
		return nil
	default:
		return fmt.Errorf("invalid ENV value %q: must be development, test, staging, or production", c.Env)
	}
}

func (c DatabaseConfig) Validate(isLocalDevOrTest bool) error {
	if isLocalDevOrTest {
		return nil
	}
	password := strings.TrimSpace(c.Password)
	if password == "" || password == defaultDevDBPassword {
		return fmt.Errorf("DB_PASSWORD must be set to a non-default value")
	}
	sslMode := strings.ToLower(strings.TrimSpace(c.SSLMode))
	if sslMode == "" || sslMode == "disable" {
		return fmt.Errorf("DB_SSLMODE cannot be 'disable'")
	}
	return nil
}

func (c RedisConfig) Validate(isLocalDevOrTest bool) error {
	if isLocalDevOrTest {
		return nil
	}
	password := strings.TrimSpace(c.Password)
	if password == "" || password == defaultDevRedisPassword {
		return fmt.Errorf("REDIS_PASSWORD must be set to a non-default value")
	}
	if !c.TLS && !strings.HasSuffix(strings.ToLower(strings.TrimSpace(c.Host)), ".upstash.io") {
		return fmt.Errorf("REDIS_TLS must be enabled for non-Upstash Redis hosts")
	}
	return nil
}

func (c JWTConfig) Validate(isLocalDevOrTest bool) error {
	if isLocalDevOrTest {
		return nil
	}
	secret := strings.TrimSpace(c.Secret)
	if secret == "" || secret == defaultDevJWTSecret || len(secret) < 32 {
		return fmt.Errorf("JWT_SECRET must be set to a non-default value of at least 32 characters")
	}
	return nil
}

func (c OAuthConfig) Validate() error {
	hasID := strings.TrimSpace(c.GoogleClientID) != ""
	hasSecret := strings.TrimSpace(c.GoogleClientSecret) != ""
	if hasID != hasSecret {
		return fmt.Errorf("GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET must both be set or both be empty")
	}
	return nil
}

func isLocalhostOrigin(raw string) bool {
	u, err := url.Parse(raw)
	if err != nil {
		return false
	}
	host := strings.ToLower(strings.TrimSpace(u.Hostname()))
	return host == "localhost" || host == "127.0.0.1" || host == "::1"
}

func (c HTTPConfig) Validate(isLocalDevOrTest bool) error {
	for _, origin := range c.CORSAllowedOrigins {
		trimmed := strings.TrimSpace(origin)
		if trimmed == "*" {
			return fmt.Errorf("CORS_ALLOWED_ORIGINS cannot include wildcard '*' when credentials are enabled")
		}
		if !isLocalDevOrTest && isLocalhostOrigin(trimmed) {
			return fmt.Errorf("CORS_ALLOWED_ORIGINS cannot include localhost origin %q", trimmed)
		}
	}
	if !isLocalDevOrTest && len(c.CORSAllowedOrigins) == 0 {
		return fmt.Errorf("CORS_ALLOWED_ORIGINS must be explicitly set")
	}
	return nil
}

func (c *Config) Validate() error {
	if c == nil {
		return fmt.Errorf("config cannot be nil")
	}
	if err := c.App.Validate(); err != nil {
		return err
	}

	isLocalDevOrTest := c.App.IsLocalDevOrTest()
	if err := c.JWT.Validate(isLocalDevOrTest); err != nil {
		return fmt.Errorf("%w in %s", err, c.App.Env)
	}
	if err := c.Database.Validate(isLocalDevOrTest); err != nil {
		return fmt.Errorf("%w in %s", err, c.App.Env)
	}
	if err := c.Redis.Validate(isLocalDevOrTest); err != nil {
		return fmt.Errorf("%w in %s", err, c.App.Env)
	}
	if err := c.OAuth.Validate(); err != nil {
		return err
	}
	if err := c.HTTP.Validate(isLocalDevOrTest); err != nil {
		return fmt.Errorf("%w in %s", err, c.App.Env)
	}
	return nil
}

func parseOptionalPositiveInt(key string) int {
	raw := getEnv(key, "")
	if raw == "" {
		return 0
	}
	val, err := strconv.Atoi(raw)
	if err != nil || val < 1 {
		return 0
	}
	return val
}

func LoadConfig() (*Config, error) {
	if err := godotenv.Load(".env"); err != nil {
		_ = godotenv.Load("../.env")
	}

	env := strings.ToLower(getEnv("ENV", "development"))
	isLocalDevOrTest := env == "development" || env == "test"

	jwtSecret := getEnv("JWT_SECRET", defaultDevJWTSecret)
	dbPassword := getEnv("DB_PASSWORD", defaultDevDBPassword)
	dbSSLMode := strings.ToLower(getEnv("DB_SSLMODE", "disable"))
	redisPassword := strings.TrimSpace(os.Getenv("REDIS_PASSWORD"))

	jwtExpMin, err := strconv.Atoi(getEnv("JWT_EXPIRATION_MINUTES", "15"))
	if err != nil || jwtExpMin < 1 {
		jwtExpMin = 15
	}

	jwtRefreshExpDays, err := strconv.Atoi(getEnv("JWT_REFRESH_EXPIRATION_DAYS", "30"))
	if err != nil || jwtRefreshExpDays < 1 {
		jwtRefreshExpDays = 30
	}

	corsOriginsStr := getEnv("CORS_ALLOWED_ORIGINS", "")
	var corsOrigins []string
	for _, origin := range strings.Split(corsOriginsStr, ",") {
		if trimmed := strings.TrimRight(strings.TrimSpace(origin), "/"); trimmed != "" {
			corsOrigins = append(corsOrigins, trimmed)
		}
	}
	if len(corsOrigins) == 0 && isLocalDevOrTest {
		corsOrigins = []string{"http://localhost:5173", "http://localhost:3000", "http://localhost"}
	}

	trustedProxiesStr := getEnv("TRUSTED_PROXIES", "")
	var trustedProxies []string
	for _, proxy := range strings.Split(trustedProxiesStr, ",") {
		if trimmed := strings.TrimSpace(proxy); trimmed != "" {
			trustedProxies = append(trustedProxies, trimmed)
		}
	}

	cfg := &Config{
		App: AppConfig{
			Env:  env,
			Port: getEnv("PORT", "8080"),
		},
		Database: DatabaseConfig{
			Host:      getEnv("DB_HOST", "localhost"),
			Port:      getEnv("DB_PORT", "5432"),
			User:      getEnv("DB_USER", "merantalk"),
			Password:  dbPassword,
			Name:      getEnv("DB_NAME", "merantalk"),
			SSLMode:   dbSSLMode,
			MaxConns:  int32(parseOptionalPositiveInt("DB_MAX_CONNS")),
			MinConns:  int32(parseOptionalPositiveInt("DB_MIN_CONNS")),
			PgBouncer: strings.EqualFold(getEnv("DB_PGBOUNCER", "false"), "true"),
		},
		Redis: RedisConfig{
			Host:         getEnv("REDIS_HOST", "localhost"),
			Port:         getEnv("REDIS_PORT", "6379"),
			Password:     redisPassword,
			TLS:          strings.EqualFold(getEnv("REDIS_TLS", "false"), "true"),
			PoolSize:     parseOptionalPositiveInt("REDIS_POOL_SIZE"),
			MinIdleConns: parseOptionalPositiveInt("REDIS_MIN_IDLE_CONNS"),
		},
		JWT: JWTConfig{
			Secret:                  jwtSecret,
			AccessExpirationMinutes: jwtExpMin,
			RefreshExpirationDays:   jwtRefreshExpDays,
		},
		OAuth: OAuthConfig{
			GoogleClientID:     getEnv("GOOGLE_CLIENT_ID", ""),
			GoogleClientSecret: getEnv("GOOGLE_CLIENT_SECRET", ""),
		},
		Midtrans: MidtransConfig{
			ServerKey:    getEnv("MIDTRANS_SERVER_KEY", ""),
			ClientKey:    getEnv("MIDTRANS_CLIENT_KEY", ""),
			IsProduction: strings.EqualFold(getEnv("MIDTRANS_IS_PRODUCTION", "false"), "true"),
		},
		Audio: AudioConfig{
			TTSProvider:        strings.ToLower(getEnv("AUDIO_TTS_PROVIDER", "")),
			TTSAPIKey:          getEnv("AUDIO_TTS_API_KEY", ""),
			TTSRegion:          getEnv("AUDIO_TTS_REGION", ""),
			VoiceJA:            getEnv("AUDIO_VOICE_JA", "ja-JP-Neural2-B"),
			VoiceENUS:          getEnv("AUDIO_VOICE_EN_US", "en-US-Neural2-J"),
			VoiceENGB:          getEnv("AUDIO_VOICE_EN_GB", "en-GB-Neural2-A"),
			VoiceDE:            getEnv("AUDIO_VOICE_DE", "de-DE-Neural2-B"),
			BlobReadWriteToken: getEnv("BLOB_READ_WRITE_TOKEN", ""),
			S3Endpoint:         getEnv("AUDIO_S3_ENDPOINT", ""),
			S3Bucket:           getEnv("AUDIO_S3_BUCKET", ""),
			S3Region:           getEnv("AUDIO_S3_REGION", "auto"),
			S3AccessKey:        getEnv("AUDIO_S3_ACCESS_KEY", ""),
			S3SecretKey:        getEnv("AUDIO_S3_SECRET_KEY", ""),
			PublicBaseURL:      strings.TrimRight(getEnv("AUDIO_CDN_PUBLIC_BASE_URL", ""), "/"),
		},
		HTTP: HTTPConfig{
			CORSAllowedOrigins: corsOrigins,
			TrustedProxies:     trustedProxies,
		},
	}

	if err := cfg.Validate(); err != nil {
		return nil, err
	}

	return cfg, nil
}
