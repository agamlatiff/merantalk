package config

import (
	"os"
	"strconv"
	"strings"
)

func getEnv(key, fallback string) string {
	if value, exists := os.LookupEnv(key); exists {
		if trimmed := strings.TrimSpace(value); trimmed != "" {
			return trimmed
		}
	}
	return fallback
}

func parseOptionalPositiveInt(key string) int {
	return parsePositiveInt(key, 0)
}

func parsePositiveInt(key string, fallback int) int {
	raw := getEnv(key, "")
	if raw == "" {
		return fallback
	}
	val, err := strconv.Atoi(raw)
	if err != nil || val < 1 {
		return fallback
	}
	return val
}

func parseBoolEnv(key string, fallback bool) bool {
	defaultStr := "false"
	if fallback {
		defaultStr = "true"
	}
	return strings.EqualFold(getEnv(key, defaultStr), "true")
}

func parseCSV(key string, trimTrailingSlash bool) []string {
	raw := getEnv(key, "")
	if raw == "" {
		return nil
	}
	var items []string
	for _, part := range strings.Split(raw, ",") {
		trimmed := strings.TrimSpace(part)
		if trimTrailingSlash {
			trimmed = strings.TrimRight(trimmed, "/")
		}
		if trimmed != "" {
			items = append(items, trimmed)
		}
	}
	return items
}
