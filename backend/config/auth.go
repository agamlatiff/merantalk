package config

import (
	"fmt"
	"net/url"
	"strings"
)

const defaultDevJWTSecret = "super-secret-jwt-key-must-be-at-least-32-chars-long"

type JWTConfig struct {
	Secret                  string
	AccessExpirationMinutes int
	RefreshExpirationDays   int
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

func loadJWTConfig() JWTConfig {
	return JWTConfig{
		Secret:                  getEnv("JWT_SECRET", defaultDevJWTSecret),
		AccessExpirationMinutes: parsePositiveInt("JWT_EXPIRATION_MINUTES", 15),
		RefreshExpirationDays:   parsePositiveInt("JWT_REFRESH_EXPIRATION_DAYS", 30),
	}
}

type OAuthConfig struct {
	GoogleClientID     string
	GoogleClientSecret string
}

func (c OAuthConfig) Validate() error {
	hasID := strings.TrimSpace(c.GoogleClientID) != ""
	hasSecret := strings.TrimSpace(c.GoogleClientSecret) != ""
	if hasID != hasSecret {
		return fmt.Errorf("GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET must both be set or both be empty")
	}
	return nil
}

func loadOAuthConfig() OAuthConfig {
	return OAuthConfig{
		GoogleClientID:     getEnv("GOOGLE_CLIENT_ID", ""),
		GoogleClientSecret: getEnv("GOOGLE_CLIENT_SECRET", ""),
	}
}

type HTTPConfig struct {
	CORSAllowedOrigins []string
	TrustedProxies     []string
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

func loadHTTPConfig(isLocalDevOrTest bool) HTTPConfig {
	corsOrigins := parseCSV("CORS_ALLOWED_ORIGINS", true)
	if len(corsOrigins) == 0 && isLocalDevOrTest {
		corsOrigins = []string{"http://localhost:5173", "http://localhost:3000", "http://localhost"}
	}
	return HTTPConfig{
		CORSAllowedOrigins: corsOrigins,
		TrustedProxies:     parseCSV("TRUSTED_PROXIES", false),
	}
}
