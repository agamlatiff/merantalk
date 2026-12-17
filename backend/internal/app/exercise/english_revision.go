package exercise

import (
	_ "embed"
	"encoding/json"
	"reflect"
)

// Compatibility for installations still serving the original A1 seeds.
// Remove after migrations 150, 152 and 153 have reached all environments.
// Never mutate the shared content maps or send the key to student projections.
type englishRevision struct {
	Previous    string
	Original    map[string]any
	Kind        string
	Prompt      string
	Content     json.RawMessage
	Answer      json.RawMessage
	Explanation string
}

//go:embed en_a1_revisions.json
var englishRevisionData []byte

var englishRevisions = func() map[string]englishRevision {
	var revisions map[string]englishRevision
	if err := json.Unmarshal(englishRevisionData, &revisions); err != nil {
		panic(err)
	}
	return revisions
}()

func englishRevisionFor(ex *Exercise, content []byte) (englishRevision, bool) {
	r, ok := englishRevisions[ex.ID]
	if !ok || r.Previous != ex.Prompt {
		return englishRevision{}, false
	}
	var original map[string]any
	if json.Unmarshal(content, &original) != nil || !reflect.DeepEqual(r.Original, original) {
		return englishRevision{}, false
	}
	ex.ExerciseType = r.Kind
	ex.Prompt = r.Prompt
	return r, true
}
