package exercise

import (
	"crypto/sha256"
	_ "embed"
	"encoding/json"
	"fmt"
	"slices"
	"strings"
)

//go:embed en_a1_audio.json
var englishAudioManifest []byte

//go:embed en_a2_audio.json
var englishA2AudioManifest []byte

//go:embed en_b1_audio.json
var englishB1AudioManifest []byte

//go:embed en_b2_audio.json
var englishB2AudioManifest []byte

//go:embed en_c1_audio.json
var englishC1AudioManifest []byte

//go:embed en_c2_audio.json
var englishC2AudioManifest []byte

var englishClips = loadEnglishClips(englishAudioManifest)
var englishA2Clips = loadEnglishClips(englishA2AudioManifest)
var englishB1Clips = loadEnglishClips(englishB1AudioManifest)
var englishB2Clips = loadEnglishClips(englishB2AudioManifest)
var englishC1Clips = loadEnglishClips(englishC1AudioManifest)
var englishC2Clips = loadEnglishClips(englishC2AudioManifest)

func loadEnglishClips(manifest []byte) map[string]string {
	var clips map[string]string
	if err := json.Unmarshal(manifest, &clips); err != nil {
		panic(err)
	}
	return clips
}

func englishListeningClip(text string) string {
	key := fmt.Sprintf("%x", sha256.Sum256([]byte(text)))
	if clip, ok := englishClips[key]; ok {
		return "/audio/en-a1/" + clip + ".mp3"
	}
	if clip, ok := englishA2Clips[key]; ok {
		return "/audio/en-a2/" + clip + ".mp3"
	}
	if clip, ok := englishB1Clips[key]; ok {
		return "/audio/en-b1/" + clip + ".mp3"
	}
	if clip, ok := englishB2Clips[key]; ok {
		return "/audio/en-b2/" + clip + ".mp3"
	}
	if clip, ok := englishC1Clips[key]; ok {
		return "/audio/en-c1/" + clip + ".mp3"
	}
	if clip, ok := englishC2Clips[key]; ok {
		return "/audio/en-c2/" + clip + ".mp3"
	}
	return ""
}

// Work only on a student-facing copy. Keep both option lists in sync.
// Sorting by an item-specific digest makes drafts stable across requests
// without retaining information about the author's original ordering.
func prepareEnglishQuestion(ex *Exercise) {
	if !strings.EqualFold(ex.LanguageCode, "en-us") {
		return
	}
	switch ex.ExerciseType {
	case ExerciseTypeListeningChoice:
		text, _ := ex.Content["audio_text"].(string)
		if path := englishListeningClip(text); path != "" {
			ex.MediaURL = &path
			delete(ex.Content, "audio_text")
			// Legacy opt_1 was correct for 213 of 299 items. The grader
			// accepts labels as well, so expose labels without ordinal IDs.
			if options, ok := ex.Content["options"].([]any); ok {
				labels := make([]any, len(options))
				for i, opt := range options {
					_, label, valid := parseObjectOptionPair(opt)
					if !valid {
						return
					}
					labels[i] = label
				}
				setEnglishOptions(ex, labels)
			}
		}
	case ExerciseTypeSentenceBuilder:
		// An IPA rendering of the full sentence gives away the token order.
		delete(ex.Content, "romaji")
		if tokens, ok := ex.Content["tokens"].([]any); ok {
			ex.Content["tokens"] = orderEnglishItems(ex.ID, tokens)
		}
	case ExerciseTypeFillBlank:
		// The translation may contain the completed sentence. Release it only after submission.
		delete(ex.Content, "translation")
		if items, ok := ex.Content["options"].([]any); ok && len(items) > 0 {
			for _, v := range items {
				if _, ok := v.(string); !ok {
					return
				}
			}
			setEnglishOptions(ex, items)
		}
	}
}

func setEnglishOptions(ex *Exercise, items []any) {
	ordered := orderEnglishItems(ex.ID, items)
	ex.Content["options"] = ordered
	ex.Options = make([]string, len(ordered))
	for i, v := range ordered {
		ex.Options[i] = v.(string)
	}
}

func orderEnglishItems(id string, items []any) []any {
	ordered := slices.Clone(items)
	digest := func(v any) string { sum := sha256.Sum256([]byte(id + "\x00" + fmt.Sprint(v))); return string(sum[:]) }
	slices.SortStableFunc(ordered, func(a, b any) int { return strings.Compare(digest(a), digest(b)) })
	return ordered
}
