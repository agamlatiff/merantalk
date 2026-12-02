package main

import (
	"context"
	"encoding/json"
	"flag"
	"log"
	"strings"
	"time"

	"merantalk/backend/config"
	"merantalk/backend/infrastructure/postgres"
	"merantalk/backend/infrastructure/redis"
	"merantalk/backend/internal/app/audio"
)

type audioTask struct {
	table   string
	id      string
	locale  string
	text    string
}

func main() {
	dryRun := flag.Bool("dry-run", false, "List pending audio items without calling TTS/storage")
	limit := flag.Int("limit", 0, "Maximum number of items to process (0 = unlimited)")
	localeFilter := flag.String("locale", "", "Filter by BCP-47 locale (e.g., ja-JP or en-US)")
	flag.Parse()

	ctx, cancel := context.WithTimeout(context.Background(), 30*time.Minute)
	defer cancel()

	cfg, err := config.LoadConfig()
	if err != nil {
		log.Fatalf("audio-gen: config error: %v", err)
	}

	pg, err := postgres.NewPostgresDB(ctx, cfg.Database)
	if err != nil {
		log.Fatalf("audio-gen: postgres error: %v", err)
	}
	defer pg.Close()

	rdb, _ := redis.NewRedisClient(ctx, cfg.Redis)
	if rdb != nil {
		defer func() { _ = rdb.Close() }()
	}

	repo := audio.NewRepository(pg, rdb)
	provider := audio.NewTTSProvider(cfg.Audio)
	storage := audio.NewObjectStorage(cfg.Audio)
	uc := audio.NewUsecase(repo, provider, storage, cfg.Audio)

	if !*dryRun && (!provider.IsConfigured() || !storage.IsConfigured()) {
		log.Fatalf("audio-gen: configure AUDIO_TTS_PROVIDER/AUDIO_TTS_API_KEY and BLOB_READ_WRITE_TOKEN (or AUDIO_S3_*) first, or run with --dry-run")
	}

	tasks, err := collectPendingTasks(ctx, pg, strings.TrimSpace(*localeFilter))
	if err != nil {
		log.Fatalf("audio-gen: failed to scan database content: %v", err)
	}
	if *limit > 0 && len(tasks) > *limit {
		tasks = tasks[:*limit]
	}

	log.Printf("audio-gen: collected %d items needing audio URL backfill", len(tasks))
	if *dryRun {
		return
	}

	var succeeded, failed int
	for i, task := range tasks {
		res, err := uc.Pronounce(ctx, task.text, task.locale)
		if err != nil {
			failed++
			log.Printf("audio-gen: [%d/%d] failed (%s %s): %v", i+1, len(tasks), task.table, task.id, err)
			continue
		}
		if err := backfillAudioURL(ctx, pg, task, res.AudioURL); err != nil {
			failed++
			log.Printf("audio-gen: [%d/%d] backfill failed (%s %s): %v", i+1, len(tasks), task.table, task.id, err)
			continue
		}
		succeeded++
		if (i+1)%50 == 0 || i+1 == len(tasks) {
			log.Printf("audio-gen: progress %d/%d (ok=%d fail=%d)", i+1, len(tasks), succeeded, failed)
		}
	}
	log.Printf("audio-gen: finished (ok=%d fail=%d)", succeeded, failed)
}

func collectPendingTasks(ctx context.Context, pg *postgres.PostgresDB, localeFilter string) ([]audioTask, error) {
	var tasks []audioTask

	// 1. Kana characters (ja-JP)
	if localeFilter == "" || strings.EqualFold(localeFilter, "ja-JP") {
		rows, err := pg.Pool.Query(ctx, `
			SELECT id::text, character
			FROM public.kana_characters
			WHERE (audio_url IS NULL OR audio_url = '')
			  AND character <> ''
		`)
		if err != nil {
			return nil, err
		}
		for rows.Next() {
			var id, ch string
			if err := rows.Scan(&id, &ch); err == nil {
				tasks = append(tasks, audioTask{table: "kana_characters", id: id, locale: "ja-JP", text: ch})
			}
		}
		rows.Close()
	}

	// 2. Flashcard cards
	rows, err := pg.Pool.Query(ctx, `
		SELECT fc.id::text, fd.language_code, fc.front_text
		FROM public.flashcard_cards fc
		JOIN public.flashcard_decks fd ON fd.id = fc.deck_id
		WHERE (fc.audio_url IS NULL OR fc.audio_url = '')
		  AND fc.front_text <> ''
	`)
	if err != nil {
		return nil, err
	}
	for rows.Next() {
		var id, langCode, text string
		if err := rows.Scan(&id, &langCode, &text); err == nil {
			locale, ok := audio.NormalizeLocale(langCode)
			if !ok {
				continue
			}
			if localeFilter != "" && !strings.EqualFold(locale, localeFilter) {
				continue
			}
			tasks = append(tasks, audioTask{table: "flashcard_cards", id: id, locale: locale, text: text})
		}
	}
	rows.Close()

	// 3. Curriculum exercises with audio_text
	exRows, err := pg.Pool.Query(ctx, `
		SELECT e.id::text, l2.code, COALESCE(NULLIF(e.content->>'audio_text', ''), '')
		FROM public.exercises e
		JOIN public.lessons l ON l.id = e.lesson_id
		JOIN public.units u ON u.id = l.unit_id
		JOIN public.proficiency_levels pl ON pl.id = u.level_id
		JOIN public.languages l2 ON l2.id = pl.language_id
		WHERE COALESCE(e.content->>'audio_url', '') = ''
		  AND COALESCE(e.content->>'audio_text', '') <> ''
	`)
	if err != nil {
		return nil, err
	}
	for exRows.Next() {
		var id, langCode, text string
		if err := exRows.Scan(&id, &langCode, &text); err == nil {
			locale, ok := audio.NormalizeLocale(langCode)
			if !ok {
				continue
			}
			if localeFilter != "" && !strings.EqualFold(locale, localeFilter) {
				continue
			}
			tasks = append(tasks, audioTask{table: "exercises", id: id, locale: locale, text: text})
		}
	}
	exRows.Close()

	return tasks, nil
}

func backfillAudioURL(ctx context.Context, pg *postgres.PostgresDB, task audioTask, audioURL string) error {
	switch task.table {
	case "kana_characters":
		_, err := pg.Pool.Exec(ctx, `UPDATE public.kana_characters SET audio_url = $2 WHERE id = $1::uuid`, task.id, audioURL)
		return err
	case "flashcard_cards":
		_, err := pg.Pool.Exec(ctx, `UPDATE public.flashcard_cards SET audio_url = $2 WHERE id = $1::uuid`, task.id, audioURL)
		return err
	case "exercises":
		patch, _ := json.Marshal(map[string]string{"audio_url": audioURL})
		_, err := pg.Pool.Exec(ctx, `UPDATE public.exercises SET content = content || $2::jsonb WHERE id = $1::uuid`, task.id, string(patch))
		return err
	default:
		return nil
	}
}
