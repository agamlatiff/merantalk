package curriculum

import (
	"context"
	"sort"
	"sync"
	"time"
)

type mockScriptProgressState struct {
	mu    sync.RWMutex
	users map[string]map[string]map[string]ScriptProgressItem // userID -> lang -> symbol -> item
}

var mockScriptProgressStore = struct {
	mu    sync.Mutex
	repos map[*MockRepository]*mockScriptProgressState
}{
	repos: make(map[*MockRepository]*mockScriptProgressState),
}

func (m *MockRepository) scriptState() *mockScriptProgressState {
	mockScriptProgressStore.mu.Lock()
	defer mockScriptProgressStore.mu.Unlock()
	st, exists := mockScriptProgressStore.repos[m]
	if !exists {
		st = &mockScriptProgressState{
			users: make(map[string]map[string]map[string]ScriptProgressItem),
		}
		mockScriptProgressStore.repos[m] = st
	}
	return st
}

// ListScriptProgress returns mocked per-symbol mastery rows for one user and language.
func (m *MockRepository) ListScriptProgress(_ context.Context, userID string, languageCode string) ([]ScriptProgressItem, error) {
	st := m.scriptState()
	st.mu.RLock()
	defer st.mu.RUnlock()

	langMap := st.users[userID][languageCode]
	items := make([]ScriptProgressItem, 0, len(langMap))
	for _, item := range langMap {
		items = append(items, item)
	}
	sort.Slice(items, func(i, j int) bool {
		return items[i].Symbol < items[j].Symbol
	})
	return items, nil
}

// RecordScriptPractice updates mocked script mastery using the exact same rules as PostgresRepository.
func (m *MockRepository) RecordScriptPractice(
	_ context.Context,
	userID string,
	languageCode string,
	results []ScriptPracticeResultItem,
) (int, []ScriptProgressItem, error) {
	st := m.scriptState()
	st.mu.Lock()
	defer st.mu.Unlock()

	if st.users[userID] == nil {
		st.users[userID] = make(map[string]map[string]ScriptProgressItem)
	}
	if st.users[userID][languageCode] == nil {
		st.users[userID][languageCode] = make(map[string]ScriptProgressItem)
	}
	langMap := st.users[userID][languageCode]

	now := time.Now().UTC()
	for _, res := range results {
		item, exists := langMap[res.Symbol]
		if !exists {
			score := 15
			correct := 0
			mastered := false
			if res.IsCorrect {
				score = 70
				correct = 1
				mastered = true
			}
			ts := now
			langMap[res.Symbol] = ScriptProgressItem{
				LanguageCode:    languageCode,
				Category:        res.Category,
				Symbol:          res.Symbol,
				PracticeCount:   1,
				CorrectCount:    correct,
				MasteryScore:    score,
				IsMastered:      mastered,
				LastPracticedAt: &ts,
			}
			continue
		}

		if res.Category != "" {
			item.Category = res.Category
		}
		item.PracticeCount++
		if res.IsCorrect {
			item.CorrectCount++
			score := item.MasteryScore + 15
			if score < 70 {
				score = 70
			}
			if score > 100 {
				score = 100
			}
			item.MasteryScore = score
			item.IsMastered = true
		} else {
			score := item.MasteryScore - 10
			if score < 0 {
				score = 0
			}
			item.MasteryScore = score
			item.IsMastered = item.IsMastered || score >= 70
		}
		ts := now
		item.LastPracticedAt = &ts
		langMap[res.Symbol] = item
	}

	items := make([]ScriptProgressItem, 0, len(langMap))
	mastered := 0
	for _, item := range langMap {
		if item.IsMastered {
			mastered++
		}
		items = append(items, item)
	}
	sort.Slice(items, func(i, j int) bool {
		return items[i].Symbol < items[j].Symbol
	})
	return mastered, items, nil
}
