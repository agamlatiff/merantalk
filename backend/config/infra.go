package config

import (
	"fmt"
	"strings"
)

const (
	defaultDevDBPassword    = "merantalk_secret"
	defaultDevRedisPassword = "merantalk_redis_secret"
)

type AppConfig struct {
	Env  string
	Port string
}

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

func loadAppConfig() AppConfig {
	return AppConfig{
		Env:  strings.ToLower(getEnv("ENV", "development")),
		Port: getEnv("PORT", "8080"),
	}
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

func loadDatabaseConfig() DatabaseConfig {
	return DatabaseConfig{
		Host:      getEnv("DB_HOST", "localhost"),
		Port:      getEnv("DB_PORT", "5432"),
		User:      getEnv("DB_USER", "merantalk"),
		Password:  getEnv("DB_PASSWORD", defaultDevDBPassword),
		Name:      getEnv("DB_NAME", "merantalk"),
		SSLMode:   strings.ToLower(getEnv("DB_SSLMODE", "disable")),
		MaxConns:  int32(parseOptionalPositiveInt("DB_MAX_CONNS")),
		MinConns:  int32(parseOptionalPositiveInt("DB_MIN_CONNS")),
		PgBouncer: parseBoolEnv("DB_PGBOUNCER", false),
	}
}

type RedisConfig struct {
	Host         string
	Port         string
	Password     string
	TLS          bool
	PoolSize     int
	MinIdleConns int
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

func loadRedisConfig() RedisConfig {
	return RedisConfig{
		Host:         getEnv("REDIS_HOST", "localhost"),
		Port:         getEnv("REDIS_PORT", "6379"),
		Password:     getEnv("REDIS_PASSWORD", ""),
		TLS:          parseBoolEnv("REDIS_TLS", false),
		PoolSize:     parseOptionalPositiveInt("REDIS_POOL_SIZE"),
		MinIdleConns: parseOptionalPositiveInt("REDIS_MIN_IDLE_CONNS"),
	}
}
