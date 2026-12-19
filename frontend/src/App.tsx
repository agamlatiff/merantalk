import { lazy, Suspense } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import {
  ProtectedRoute,
  OnboardingRoute,
  GuestRoute,
  HomeRoute,
  PreviewableRoute,
} from '@/features/auth/components/ProtectedRoute'
import { ErrorBoundary } from '@/shared/components/ui/ErrorBoundary'
import { GlobalTopProgressBar } from '@/shared/components/ui/GlobalTopProgressBar'
import { GlobalActionBlocker } from '@/shared/components/ui/GlobalActionBlocker'
import { PersistentAppShell } from '@/shared/components/layout/PersistentAppShell'
import { RouteLoadingFallback } from '@/shared/components/routing/RouteLoadingFallback'
import { ScrollToTop } from '@/shared/components/routing/ScrollToTop'
import { TooltipProvider } from '@/components/ui/tooltip'
import { Toaster } from '@/components/ui/sonner'

const LandingPage = lazy(() =>
  import('@/features/landing/pages/LandingPage').then((m) => ({ default: m.LandingPage }))
)

const LoginPage = lazy(() =>
  import('@/features/auth/pages/LoginPage').then((m) => ({ default: m.LoginPage }))
)
const RegisterPage = lazy(() =>
  import('@/features/auth/pages/RegisterPage').then((m) => ({ default: m.RegisterPage }))
)
const OnboardingPage = lazy(() =>
  import('@/features/onboarding/pages/OnboardingPage').then((m) => ({
    default: m.OnboardingPage,
  }))
)
const CurriculumPage = lazy(() =>
  import('@/features/curriculum/pages/CurriculumPage').then((m) => ({
    default: m.CurriculumPage,
  }))
)
const GermanAlphabetPage = lazy(() =>
  import('@/features/curriculum/pages/GermanAlphabetPage').then((m) => ({
    default: m.GermanAlphabetPage,
  }))
)
const EnglishAlphabetPage = lazy(() =>
  import('@/features/curriculum/pages/EnglishAlphabetPage').then((m) => ({
    default: m.EnglishAlphabetPage,
  }))
)
const MandarinPinyinStudioPage = lazy(() =>
  import('@/features/curriculum/pages/MandarinPinyinStudioPage').then((m) => ({
    default: m.MandarinPinyinStudioPage,
  }))
)
const FrenchAlphabetPage = lazy(() =>
  import('@/features/curriculum/pages/FrenchAlphabetPage').then((m) => ({
    default: m.FrenchAlphabetPage,
  }))
)
const QuestLogPage = lazy(() =>
  import('@/features/gamification/pages/QuestLogPage').then((m) => ({ default: m.QuestLogPage }))
)
const LearnWorkspacePage = lazy(() =>
  import('@/features/exercise/pages/LearnWorkspacePage').then((m) => ({
    default: m.LearnWorkspacePage,
  }))
)
const QuestCompletePage = lazy(() =>
  import('@/features/exercise/pages/QuestCompletePage').then((m) => ({
    default: m.QuestCompletePage,
  }))
)
const ReadinessExamPage = lazy(() =>
  import('@/features/exercise/pages/ReadinessExamPage').then((m) => ({
    default: m.ReadinessExamPage,
  }))
)
const FlashcardPage = lazy(() =>
  import('@/features/flashcard/pages/FlashcardPage').then((m) => ({ default: m.FlashcardPage }))
)
const LeaderboardPage = lazy(() =>
  import('@/features/leaderboard/pages/LeaderboardPage').then((m) => ({
    default: m.LeaderboardPage,
  }))
)
const GrammarPage = lazy(() =>
  import('@/features/curriculum/pages/GrammarPage').then((m) => ({ default: m.GrammarPage }))
)
const GrammarDetailPage = lazy(() =>
  import('@/features/curriculum/pages/GrammarDetailPage').then((m) => ({
    default: m.GrammarDetailPage,
  }))
)
const KanaPage = lazy(() =>
  import('@/features/curriculum/pages/KanaPage').then((m) => ({ default: m.KanaPage }))
)
const SrsReviewPage = lazy(() =>
  import('@/features/exercise/pages/SrsReviewPage').then((m) => ({ default: m.SrsReviewPage }))
)
const MistakeClinicPage = lazy(() =>
  import('@/features/exercise/pages/MistakeClinicPage').then((m) => ({
    default: m.MistakeClinicPage,
  }))
)
const PricingPage = lazy(() =>
  import('@/features/pricing/pages/PricingPage').then((m) => ({ default: m.PricingPage }))
)
const NotFoundPage = lazy(() =>
  import('@/shared/pages/NotFoundPage').then((m) => ({ default: m.NotFoundPage }))
)

const MeraPlayground = import.meta.env.DEV ? lazy(() => import('./dev/MeraPlayground')) : null

function App() {
  return (
    <ErrorBoundary>
      <TooltipProvider delayDuration={120}>
        <BrowserRouter>
          <ScrollToTop />
          <GlobalTopProgressBar />
          <GlobalActionBlocker />
          <Toaster />
          <Suspense fallback={<RouteLoadingFallback />}>
          <Routes>
            {MeraPlayground && <Route path="/dev/mera" element={<MeraPlayground />} />}
            {/* Guest Routes (Only accessible when NOT logged in) */}
            <Route element={<GuestRoute />}>
              <Route path="/login" element={<LoginPage />} />
              <Route path="/register" element={<RegisterPage />} />
            </Route>

            {/* Onboarding Wizard (Accessible to authenticated users who need setup) */}
            <Route element={<OnboardingRoute />}>
              <Route path="/onboarding" element={<OnboardingPage />} />
            </Route>

            {/* Public Landing Page (Accessible to both guests and authenticated learners) */}
            <Route element={<HomeRoute />}>
              <Route path="/" element={<LandingPage />} />
            </Route>
            <Route path="/welcome" element={<LandingPage />} />

            {/* Previewable App Routes (Accessible to Guests in Trial Mode & Onboarded Users) */}
            <Route element={<PreviewableRoute />}>
              <Route element={<PersistentAppShell />}>
                <Route path="/curriculum" element={<CurriculumPage />} />
                <Route path="/curriculum/:languageId" element={<CurriculumPage />} />
                <Route path="/grammar" element={<GrammarPage />} />
                <Route path="/grammar/:id" element={<GrammarDetailPage />} />
                <Route path="/kana" element={<KanaPage />} />
                <Route path="/kana/:script" element={<KanaPage />} />
                <Route path="/alfabet/de" element={<GermanAlphabetPage />} />
                <Route path="/alfabet/en" element={<EnglishAlphabetPage />} />
                <Route path="/alfabet/zh" element={<MandarinPinyinStudioPage />} />
                <Route path="/alfabet/fr" element={<FrenchAlphabetPage />} />
                <Route path="/pinyin" element={<MandarinPinyinStudioPage />} />
                <Route path="/pricing" element={<PricingPage />} />
                <Route path="/leaderboard" element={<LeaderboardPage />} />
                <Route path="/flashcards" element={<FlashcardPage />} />
              </Route>
              <Route path="/roadmap" element={<Navigate to="/curriculum" replace />} />
              <Route path="/roadmap/:track" element={<Navigate to="/curriculum" replace />} />
              <Route path="/courses" element={<Navigate to="/curriculum" replace />} />
              <Route path="/flashcard" element={<Navigate to="/flashcards" replace />} />
              <Route path="/career" element={<Navigate to="/curriculum" replace />} />
              <Route path="/learn/:id" element={<LearnWorkspacePage />} />
              <Route path="/learn/:id/complete" element={<QuestCompletePage />} />
            </Route>

            {/* Account-Only Protected Routes (Requires Auth + Onboarding) */}
            <Route element={<ProtectedRoute />}>
              <Route element={<PersistentAppShell />}>
                <Route path="/quests" element={<QuestLogPage />} />
              </Route>
              <Route path="/review" element={<SrsReviewPage />} />
              <Route path="/mistakes" element={<MistakeClinicPage />} />
              <Route path="/exam/:langCode/:levelCode" element={<ReadinessExamPage />} />
              <Route path="/exam/:levelId" element={<ReadinessExamPage />} />
            </Route>

            {/* Default Fallback */}
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
          </Suspense>
        </BrowserRouter>
      </TooltipProvider>
    </ErrorBoundary>
  )
}

export default App
