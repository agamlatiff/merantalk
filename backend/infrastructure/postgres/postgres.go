package postgres

import (
	"context"
	"fmt"
	"net"
	"net/url"
	"os"
	"strings"
	"time"

	"merantalk/backend/config"

	"github.com/jackc/pgx/v5"
	"github.com/jackc/pgx/v5/pgxpool"
)

// PostgresDB wraps the PostgreSQL connection pool
type PostgresDB struct {
	Pool *pgxpool.Pool
}

func NewPostgresDB(ctx context.Context, cfg config.DatabaseConfig) (*PostgresDB, error) {
	query := url.Values{}
	query.Set("sslmode", cfg.SSLMode)
	connURI := (&url.URL{
		Scheme:   "postgres",
		User:     url.UserPassword(cfg.User, cfg.Password),
		Host:     net.JoinHostPort(cfg.Host, cfg.Port),
		Path:     "/" + cfg.Name,
		RawQuery: query.Encode(),
	}).String()

	// Parse pool configuration
	poolConfig, err := pgxpool.ParseConfig(connURI)
	if err != nil {
		return nil, fmt.Errorf("failed to parse postgres config: %w", err)
	}

	// Connection pool tuning parameters & network timeouts (serverless-safe defaults on Vercel)
	isServerless := os.Getenv("VERCEL") == "1"
	maxConns := int32(25)
	minConns := int32(2)
	maxConnLifetime := 1 * time.Hour
	maxConnIdleTime := 30 * time.Minute
	if isServerless {
		maxConns = 4
		minConns = 0
		maxConnLifetime = 15 * time.Minute
		maxConnIdleTime = 2 * time.Minute
	}
	if cfg.MaxConns > 0 {
		maxConns = cfg.MaxConns
	}
	if cfg.MinConns > 0 {
		minConns = cfg.MinConns
	}
	if minConns > maxConns {
		minConns = maxConns
	}

	poolConfig.MaxConns = maxConns
	poolConfig.MinConns = minConns
	poolConfig.MaxConnLifetime = maxConnLifetime
	poolConfig.MaxConnIdleTime = maxConnIdleTime
	poolConfig.ConnConfig.ConnectTimeout = 5 * time.Second
	if cfg.PgBouncer || strings.Contains(strings.ToLower(cfg.Host), "-pooler.") {
		poolConfig.ConnConfig.DefaultQueryExecMode = pgx.QueryExecModeSimpleProtocol
	}
	if poolConfig.ConnConfig.RuntimeParams == nil {
		poolConfig.ConnConfig.RuntimeParams = make(map[string]string)
	}
	poolConfig.ConnConfig.RuntimeParams["statement_timeout"] = "15000"

	// Create the connection pool
	pool, err := pgxpool.NewWithConfig(ctx, poolConfig)
	if err != nil {
		return nil, fmt.Errorf("failed to create postgres connection pool: %w", err)
	}

	// Fail-fast verification: ensure database is reachable
	pingCtx, cancel := context.WithTimeout(ctx, 5*time.Second)
	defer cancel()

	if err := pool.Ping(pingCtx); err != nil {
		pool.Close()
		return nil, fmt.Errorf("failed to ping postgres database: %w", err)
	}
	return &PostgresDB{Pool: pool}, nil
}

// Close gracefully releases all connections in the pool
func (p *PostgresDB) Close() {
	if p != nil && p.Pool != nil {
		p.Pool.Close()
	}
}

// Ping verifies whether the database connection is still alive
func (p *PostgresDB) Ping(ctx context.Context) error {
	if p == nil || p.Pool == nil {
		return fmt.Errorf("postgres pool is not initialized")
	}
	return p.Pool.Ping(ctx)
}

// JSONText converts marshaled JSON bytes into plain UTF-8 text (defaulting to "{}")
// so pgx SimpleProtocol / PgBouncer never serializes []byte as bytea hex into jsonb columns.
func JSONText(raw []byte) string {
	trimmed := strings.TrimSpace(string(raw))
	if trimmed == "" {
		return "{}"
	}
	return trimmed
}

// NullableJSONText converts optional marshaled JSON bytes into a nullable UTF-8 text pointer
// for PgBouncer / SimpleProtocol safety while preserving SQL NULL when raw is empty.
func NullableJSONText(raw []byte) *string {
	trimmed := strings.TrimSpace(string(raw))
	if trimmed == "" {
		return nil
	}
	return &trimmed
}
