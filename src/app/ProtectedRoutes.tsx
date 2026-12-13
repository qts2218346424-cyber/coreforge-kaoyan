import { Suspense, useEffect } from 'react'
import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import ErrorBoundary from '../components/ErrorBoundary'
import Layout from '../components/Layout'
import PageFallback from './PageFallback'
import { prefetchCoreRoutesOnIdle, routeLoaders, safeLazy } from './routes'

const Dashboard = safeLazy(routeLoaders.dashboard, 'dashboard')
const StudyPlan = safeLazy(routeLoaders.plan, 'plan')
const Chat = safeLazy(routeLoaders.chat, 'chat')
const Workflow = safeLazy(routeLoaders.workflow, 'workflow')
const Editor = safeLazy(routeLoaders.editor, 'editor')
const Study = safeLazy(routeLoaders.study, 'study')
const Settings = safeLazy(routeLoaders.settings, 'settings')
const Quiz = safeLazy(routeLoaders.quiz, 'quiz')
const Vocabulary = safeLazy(routeLoaders.vocabulary, 'vocabulary')
const Politics = safeLazy(routeLoaders.politics, 'politics')
const Music = safeLazy(routeLoaders.music, 'music')
const Pomodoro = safeLazy(routeLoaders.pomodoro, 'pomodoro')
const English = safeLazy(routeLoaders.english, 'english')
const Retest = safeLazy(routeLoaders.retest, 'retest')

export default function ProtectedRoutes() {
  const { isAuthenticated, isLoading, isLocalMode } = useAuth()
  const location = useLocation()

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
  }, [location.pathname])

  useEffect(() => {
    prefetchCoreRoutesOnIdle(location.pathname)
  }, [])

  if (isLoading) {
    return <PageFallback />
  }

  // 本地开源单机模式免登直接放行；仅线上云端商业推广站未登录时重定向至登录页
  if (!isAuthenticated && !isLocalMode) {
    return <Navigate to="/login" state={{ from: location }} replace />
  }

  return (
    <>
      <Layout>
        <ErrorBoundary variant="inline" resetKey={location.pathname + location.search}>
          <Suspense fallback={<PageFallback />}>
            <Routes>
              <Route path="/" element={<Navigate to="/dashboard" replace />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/plan" element={<StudyPlan />} />
              <Route path="/graph" element={<Navigate to="/study?tab=graph" replace />} />
              <Route path="/workflow" element={<Workflow />} />
              <Route path="/editor" element={<Editor />} />
              <Route path="/study" element={<Study />} />
              <Route path="/learn" element={<Navigate to="/study" replace />} />
              <Route path="/quiz" element={<Quiz key="quiz" />} />
              <Route path="/cs408" element={<Quiz key="cs408" lockedDomain="cs_408" />} />
              <Route path="/math" element={<Quiz key="math" lockedDomain="math" />} />
              <Route path="/vocabulary" element={<Vocabulary />} />
              <Route path="/english" element={<English />} />
              <Route path="/politics" element={<Politics />} />
              <Route path="/history" element={<Politics />} />
              <Route path="/music" element={<Music />} />
              <Route path="/pomodoro" element={<Pomodoro />} />
              <Route path="/chat" element={<Chat />} />
              <Route path="/retest" element={<Retest />} />
              <Route path="/settings" element={<Settings />} />
              <Route path="*" element={<Navigate to="/dashboard" replace />} />
            </Routes>
          </Suspense>
        </ErrorBoundary>
      </Layout>
    </>
  )
}

