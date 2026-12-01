package auth

import (
	"context"
	"crypto/subtle"
	"strings"
	"sync"
	"time"
)

// MockGoogleOAuthVerifier implements GoogleOAuthVerifier for unit and HTTP tests.
type MockGoogleOAuthVerifier struct {
	Identity        *GoogleIdentity
	Err             error
	LastCode        string
	LastRedirectURI string
}

var _ GoogleOAuthVerifier = (*MockGoogleOAuthVerifier)(nil)

func (m *MockGoogleOAuthVerifier) ExchangeAndVerify(_ context.Context, code string, redirectURI string) (*GoogleIdentity, error) {
	m.LastCode = code
	m.LastRedirectURI = redirectURI
	if m.Err != nil {
		return nil, m.Err
	}
	if m.Identity == nil {
		return nil, ErrGoogleAuthFailed
	}
	cp := *m.Identity
	return &cp, nil
}

type sessionEntry struct {
	token     string
	expiresAt time.Time
}

type loginAttemptEntry struct {
	count     int
	expiresAt time.Time
}

// MockSessionRepository implements SessionRepository and LoginRateLimiter for unit testing
type MockSessionRepository struct {
	mu               sync.Mutex
	Sessions         map[string]sessionEntry // key: userID:sessionID
	TTLs             map[string]time.Duration
	loginAttempts    map[string]loginAttemptEntry
	SetSessionErr    error
	GetSessionErr    error
	RotateSessionErr error
	DeleteSessErr    error
	DeleteAllSessErr error
	AllowLoginErr    error
}

// NewMockSessionRepository creates an in-memory mock SessionRepository
func NewMockSessionRepository() *MockSessionRepository {
	return &MockSessionRepository{
		Sessions:      make(map[string]sessionEntry),
		TTLs:          make(map[string]time.Duration),
		loginAttempts: make(map[string]loginAttemptEntry),
	}
}

var (
	_ SessionRepository = (*MockSessionRepository)(nil)
	_ LoginRateLimiter  = (*MockSessionRepository)(nil)
)

func (m *MockSessionRepository) SetSession(ctx context.Context, userID string, sessionID string, tokenHash string, ttl time.Duration) error {
	m.mu.Lock()
	defer m.mu.Unlock()

	if m.SetSessionErr != nil {
		return m.SetSessionErr
	}
	key := userID + ":" + sessionID
	m.Sessions[key] = sessionEntry{
		token:     tokenHash,
		expiresAt: time.Now().Add(ttl),
	}
	m.TTLs[key] = ttl
	m.TTLs[userID] = ttl
	return nil
}

func (m *MockSessionRepository) GetSession(ctx context.Context, userID string, sessionID string) (string, error) {
	m.mu.Lock()
	defer m.mu.Unlock()

	if m.GetSessionErr != nil {
		return "", m.GetSessionErr
	}
	key := userID + ":" + sessionID
	entry, ok := m.Sessions[key]
	if !ok {
		return "", ErrTokenExpired
	}
	if time.Now().After(entry.expiresAt) {
		delete(m.Sessions, key)
		delete(m.TTLs, key)
		return "", ErrTokenExpired
	}
	return entry.token, nil
}

func (m *MockSessionRepository) RotateSession(
	ctx context.Context,
	userID string,
	sessionID string,
	expectedTokenHash string,
	newTokenHash string,
	ttl time.Duration,
) error {
	m.mu.Lock()
	defer m.mu.Unlock()

	if m.RotateSessionErr != nil {
		return m.RotateSessionErr
	}
	key := userID + ":" + sessionID
	entry, ok := m.Sessions[key]
	if !ok {
		return ErrTokenExpired
	}
	if time.Now().After(entry.expiresAt) {
		delete(m.Sessions, key)
		delete(m.TTLs, key)
		return ErrTokenExpired
	}
	if subtle.ConstantTimeCompare([]byte(entry.token), []byte(expectedTokenHash)) != 1 {
		// Revoke session upon mismatch to enforce refresh token reuse detection.
		delete(m.Sessions, key)
		delete(m.TTLs, key)
		if !m.hasAnyUserSessionLocked(userID) {
			delete(m.TTLs, userID)
		}
		return ErrRefreshTokenReused
	}
	m.Sessions[key] = sessionEntry{
		token:     newTokenHash,
		expiresAt: time.Now().Add(ttl),
	}
	m.TTLs[key] = ttl
	m.TTLs[userID] = ttl
	return nil
}

func (m *MockSessionRepository) hasAnyUserSessionLocked(userID string) bool {
	prefix := userID + ":"
	for k := range m.Sessions {
		if strings.HasPrefix(k, prefix) {
			return true
		}
	}
	return false
}

func (m *MockSessionRepository) DeleteSession(ctx context.Context, userID string, sessionID string) error {
	m.mu.Lock()
	defer m.mu.Unlock()

	if m.DeleteSessErr != nil {
		return m.DeleteSessErr
	}
	key := userID + ":" + sessionID
	delete(m.Sessions, key)
	delete(m.TTLs, key)
	if !m.hasAnyUserSessionLocked(userID) {
		delete(m.TTLs, userID)
	}
	return nil
}

func (m *MockSessionRepository) DeleteSessionIfHashMatches(ctx context.Context, userID string, sessionID string, expectedTokenHash string) error {
	m.mu.Lock()
	defer m.mu.Unlock()

	if m.DeleteSessErr != nil {
		return m.DeleteSessErr
	}
	key := userID + ":" + sessionID
	entry, ok := m.Sessions[key]
	if !ok {
		return ErrTokenExpired
	}
	if time.Now().After(entry.expiresAt) {
		delete(m.Sessions, key)
		delete(m.TTLs, key)
		if !m.hasAnyUserSessionLocked(userID) {
			delete(m.TTLs, userID)
		}
		return ErrTokenExpired
	}
	if subtle.ConstantTimeCompare([]byte(entry.token), []byte(expectedTokenHash)) != 1 {
		return ErrTokenExpired
	}
	delete(m.Sessions, key)
	delete(m.TTLs, key)
	if !m.hasAnyUserSessionLocked(userID) {
		delete(m.TTLs, userID)
	}
	return nil
}

func (m *MockSessionRepository) AllowLoginAttempt(_ context.Context, normalizedEmail string, maxAttempts int, window time.Duration) (bool, int, error) {
	m.mu.Lock()
	defer m.mu.Unlock()

	if m.AllowLoginErr != nil {
		return true, 0, m.AllowLoginErr
	}
	email := strings.ToLower(strings.TrimSpace(normalizedEmail))
	if email == "" || maxAttempts <= 0 {
		return true, 0, nil
	}
	if m.loginAttempts == nil {
		m.loginAttempts = make(map[string]loginAttemptEntry)
	}
	now := time.Now()
	entry, ok := m.loginAttempts[email]
	if !ok || now.After(entry.expiresAt) {
		m.loginAttempts[email] = loginAttemptEntry{
			count:     1,
			expiresAt: now.Add(window),
		}
		return true, 0, nil
	}
	entry.count++
	m.loginAttempts[email] = entry
	if entry.count > maxAttempts {
		retryAfter := int(entry.expiresAt.Sub(now).Seconds())
		if retryAfter < 1 {
			retryAfter = 1
		}
		return false, retryAfter, nil
	}
	return true, 0, nil
}

func (m *MockSessionRepository) DeleteAllSessions(ctx context.Context, userID string) error {
	m.mu.Lock()
	defer m.mu.Unlock()

	if m.DeleteAllSessErr != nil {
		return m.DeleteAllSessErr
	}
	prefix := userID + ":"
	for k := range m.Sessions {
		if strings.HasPrefix(k, prefix) {
			delete(m.Sessions, k)
			delete(m.TTLs, k)
		}
	}
	delete(m.TTLs, userID)
	return nil
}
