package redis

import (
	"context"
	"crypto/tls"
	"fmt"
	"os"
	"strings"
	"time"

	"merantalk/backend/config"

	"github.com/redis/go-redis/v9"
)

type RedisClient struct {
	Client *redis.Client
}

func NewRedisClient(ctx context.Context, cfg config.RedisConfig) (*RedisClient, error) {
	addr := fmt.Sprintf("%s:%s", cfg.Host, cfg.Port)

	isServerless := os.Getenv("VERCEL") == "1"
	poolSize := 20
	minIdleConns := 2
	var connMaxIdleTime time.Duration
	var connMaxLifetime time.Duration
	if isServerless {
		poolSize = 5
		minIdleConns = 0
		connMaxIdleTime = 2 * time.Minute
		connMaxLifetime = 15 * time.Minute
	}
	if cfg.PoolSize > 0 {
		poolSize = cfg.PoolSize
	}
	if cfg.MinIdleConns > 0 {
		minIdleConns = cfg.MinIdleConns
	}
	if minIdleConns > poolSize {
		minIdleConns = poolSize
	}

	opts := &redis.Options{
		Addr:            addr,
		Password:        cfg.Password,
		DB:              0,
		PoolSize:        poolSize,
		MinIdleConns:    minIdleConns,
		ConnMaxIdleTime: connMaxIdleTime,
		ConnMaxLifetime: connMaxLifetime,
		DialTimeout:     5 * time.Second,
		ReadTimeout:     1500 * time.Millisecond,
		WriteTimeout:    1500 * time.Millisecond,
		MaxRetries:      1,
	}
	if cfg.TLS || strings.HasSuffix(strings.ToLower(cfg.Host), ".upstash.io") {
		opts.TLSConfig = &tls.Config{
			MinVersion: tls.VersionTLS12,
			ServerName: cfg.Host,
		}
	}

	rdb := redis.NewClient(opts)

	// Verify Redis connectivity within 5 seconds
	pingCtx, cancel := context.WithTimeout(ctx, 5*time.Second)
	defer cancel()

	// Ensure Redis Ping is Successful
	if err := rdb.Ping(pingCtx).Err(); err != nil {
		_ = rdb.Close()
		return nil, fmt.Errorf("failed to ping redis: %w", err)
	}

	return &RedisClient{Client: rdb}, nil
}


func (r *RedisClient) Close() error {
	if r != nil && r.Client != nil {
		return r.Client.Close()
	}
	return nil
}

func (r *RedisClient) Ping(ctx context.Context) error {
	if r == nil || r.Client == nil {
		return fmt.Errorf("redis client is not initialized")
	}
	return r.Client.Ping(ctx).Err()
}