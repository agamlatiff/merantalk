import { api, unwrapApiResponse, type RequestOptions } from '@/shared/services/api'
import type { ApiResponse } from '@/shared/types/api'
import type {
  ScriptPracticeResponse,
  ScriptPracticeResultItem,
  ScriptProgressItem,
  ScriptProgressResponse,
} from '@/features/curriculum/types/curriculum'

export const SCRIPT_PROGRESS_QUERY_KEY = ['curriculum', 'script-progress'] as const

const GUEST_SCRIPT_DRAFT_PREFIX = 'merantalk_script_guest_v1_'

function getGuestDraftKey(languageCode: string): string {
  const normalized = languageCode.trim().toLowerCase() || 'zh'
  return `${GUEST_SCRIPT_DRAFT_PREFIX}${normalized}`
}

function isBrowserStorageAvailable(): boolean {
  return typeof window !== 'undefined' && typeof window.localStorage !== 'undefined'
}

export function readGuestScriptDraft(languageCode: string): Record<string, ScriptProgressItem> {
  if (!isBrowserStorageAvailable()) return {}
  try {
    const raw = window.localStorage.getItem(getGuestDraftKey(languageCode))
    if (!raw) return {}
    const parsed = JSON.parse(raw) as unknown
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return {}
    return parsed as Record<string, ScriptProgressItem>
  } catch {
    return {}
  }
}

export function clearGuestScriptDraft(languageCode: string): void {
  if (!isBrowserStorageAvailable()) return
  try {
    window.localStorage.removeItem(getGuestDraftKey(languageCode))
  } catch {
    // Ignore storage quota/privacy mode failures
  }
}

export function recordGuestScriptDraft(
  languageCode: string,
  results: ScriptPracticeResultItem[]
): ScriptProgressResponse {
  const lang = languageCode.trim().toLowerCase() || 'zh'
  const draftMap = { ...readGuestScriptDraft(lang) }
  const nowIso = new Date().toISOString()

  for (const res of results) {
    const symbol = res.symbol.trim()
    if (!symbol) continue
    const prev = draftMap[symbol]
    const practiceCount = (prev?.practice_count ?? 0) + 1
    const correctCount = (prev?.correct_count ?? 0) + (res.is_correct ? 1 : 0)
    const rawScore = prev
      ? res.is_correct
        ? Math.min(100, Math.max(70, prev.mastery_score + 15))
        : Math.max(0, prev.mastery_score - 10)
      : res.is_correct
        ? 70
        : 15
    const masteryScore = Math.max(0, Math.min(100, rawScore))
    const isMastered = Boolean(prev?.is_mastered) || res.is_correct || masteryScore >= 70

    draftMap[symbol] = {
      language_code: lang,
      category: res.category?.trim() || prev?.category || '',
      symbol,
      practice_count: practiceCount,
      correct_count: correctCount,
      mastery_score: masteryScore,
      is_mastered: isMastered,
      last_practiced_at: nowIso,
    }
  }

  if (isBrowserStorageAvailable()) {
    try {
      window.localStorage.setItem(getGuestDraftKey(lang), JSON.stringify(draftMap))
    } catch {
      // Ignore storage quota/privacy mode failures
    }
  }

  const items = Object.values(draftMap)
  return {
    language_code: lang,
    total_mastered: items.filter((item) => item.is_mastered).length,
    items,
  }
}

export const scriptProgressService = {
  async getScriptProgress(
    languageCode: string,
    options?: RequestOptions
  ): Promise<ScriptProgressResponse> {
    const lang = languageCode.trim().toLowerCase() || 'zh'
    const response = await api.get<ApiResponse<ScriptProgressResponse>>(
      '/curriculum/script-progress',
      {
        params: { lang },
        signal: options?.signal,
      }
    )
    return unwrapApiResponse(response, 'Gagal memuat progres penguasaan aksara.')
  },

  async submitScriptPractice(
    languageCode: string,
    results: ScriptPracticeResultItem[],
    options?: RequestOptions
  ): Promise<ScriptPracticeResponse> {
    const lang = languageCode.trim().toLowerCase() || 'zh'
    const response = await api.post<ApiResponse<ScriptPracticeResponse>>(
      '/curriculum/script-practice',
      {
        language_code: lang,
        results,
      },
      { signal: options?.signal }
    )
    return unwrapApiResponse(response, 'Gagal menyimpan progres latihan aksara.')
  },

  async syncGuestDraftToAccount(languageCode: string): Promise<ScriptPracticeResponse | null> {
    const draftMap = readGuestScriptDraft(languageCode)
    const masteredDrafts = Object.values(draftMap).filter((item) => item.practice_count > 0)
    if (masteredDrafts.length === 0) return null

    const batch: ScriptPracticeResultItem[] = masteredDrafts.slice(0, 50).map((item) => ({
      symbol: item.symbol,
      category: item.category,
      is_correct: item.correct_count > 0 || item.is_mastered,
    }))
    const synced = await this.submitScriptPractice(languageCode, batch)
    clearGuestScriptDraft(languageCode)
    return synced
  },
}
