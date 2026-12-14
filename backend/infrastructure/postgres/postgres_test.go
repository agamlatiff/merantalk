package postgres

import "testing"

func TestJSONText(t *testing.T) {
	tests := []struct {
		name string
		raw  []byte
		want string
	}{
		{name: "nil slice", raw: nil, want: "{}"},
		{name: "empty slice", raw: []byte{}, want: "{}"},
		{name: "whitespace only", raw: []byte("   \n\t "), want: "{}"},
		{name: "valid json object", raw: []byte(`{"language_id":"123","assigned_level":"A1"}`), want: `{"language_id":"123","assigned_level":"A1"}`},
		{name: "trims surrounding whitespace", raw: []byte("  {\"ok\":true}  "), want: `{"ok":true}`},
	}

	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			if got := JSONText(tc.raw); got != tc.want {
				t.Fatalf("JSONText(%q) = %q, want %q", string(tc.raw), got, tc.want)
			}
		})
	}
}

func TestNullableJSONText(t *testing.T) {
	if got := NullableJSONText(nil); got != nil {
		t.Fatalf("NullableJSONText(nil) = %v, want nil", *got)
	}
	if got := NullableJSONText([]byte("   ")); got != nil {
		t.Fatalf("NullableJSONText(spaces) = %v, want nil", *got)
	}

	got := NullableJSONText([]byte(` {"event":"settlement"} `))
	if got == nil {
		t.Fatal("NullableJSONText(valid) returned nil, want non-nil pointer")
	}
	if *got != `{"event":"settlement"}` {
		t.Fatalf("*NullableJSONText(valid) = %q, want %q", *got, `{"event":"settlement"}`)
	}
}
