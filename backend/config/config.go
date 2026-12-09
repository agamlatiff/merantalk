package config

import (
	"fmt"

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

func LoadConfig() (*Config, error) {
	if err := godotenv.Load(".env"); err != nil {
		_ = godotenv.Load("../.env")
	}

	appCfg := loadAppConfig()
	cfg := &Config{
		App:      appCfg,
		Database: loadDatabaseConfig(),
		Redis:    loadRedisConfig(),
		JWT:      loadJWTConfig(),
		OAuth:    loadOAuthConfig(),
		Midtrans: loadMidtransConfig(),
		Audio:    loadAudioConfig(),
		HTTP:     loadHTTPConfig(appCfg.IsLocalDevOrTest()),
	}

	if err := cfg.Validate(); err != nil {
		return nil, err
	}

	return cfg, nil
}
