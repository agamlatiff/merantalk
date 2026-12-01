package auth

import "testing"

func TestGoogleOAuthClient_ResolveRedirectURL_FailClosed(t *testing.T) {
	t.Run("empty_allowed_origins_only_allows_postmessage", func(t *testing.T) {
		client := NewGoogleOAuthVerifierWithOrigins("client-id", "client-secret", nil).(*googleOAuthClient)

		if got, ok := client.resolveRedirectURL(""); !ok || got != "postmessage" {
			t.Fatalf("expected empty redirect_uri -> postmessage, got (%q, %v)", got, ok)
		}
		if got, ok := client.resolveRedirectURL("postmessage"); !ok || got != "postmessage" {
			t.Fatalf("expected postmessage -> postmessage, got (%q, %v)", got, ok)
		}
		if got, ok := client.resolveRedirectURL("https://attacker.com/login"); ok {
			t.Fatalf("expected external URL to be rejected when allowedOrigins is empty, got (%q, %v)", got, ok)
		}
		if got, ok := client.resolveRedirectURL("http://localhost:5173/login"); ok {
			t.Fatalf("expected localhost URL to be rejected when allowedOrigins is empty, got (%q, %v)", got, ok)
		}
	})

	t.Run("explicit_allowed_origins_enforced", func(t *testing.T) {
		client := NewGoogleOAuthVerifierWithOrigins("client-id", "client-secret", []string{"https://merantalk.vercel.app"}).(*googleOAuthClient)

		if got, ok := client.resolveRedirectURL("https://merantalk.vercel.app/login"); !ok || got != "https://merantalk.vercel.app/login" {
			t.Fatalf("expected allowlisted /login URL to succeed, got (%q, %v)", got, ok)
		}
		if got, ok := client.resolveRedirectURL("https://merantalk.vercel.app/register"); !ok || got != "https://merantalk.vercel.app/register" {
			t.Fatalf("expected allowlisted /register URL to succeed, got (%q, %v)", got, ok)
		}
		if got, ok := client.resolveRedirectURL("https://merantalk.vercel.app/other"); ok {
			t.Fatalf("expected non-auth path to be rejected, got (%q, %v)", got, ok)
		}
		if got, ok := client.resolveRedirectURL("https://evil.example.com/login"); ok {
			t.Fatalf("expected non-allowlisted origin to be rejected, got (%q, %v)", got, ok)
		}
	})
}
