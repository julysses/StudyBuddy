import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { useAuth } from './hooks/useAuth'

import Landing from './pages/Landing'
import Auth from './pages/Auth'
import Onboarding from './pages/Onboarding'
import Dashboard from './pages/Dashboard'
import CheckIn from './pages/CheckIn'
import WeeklyReset from './pages/WeeklyReset'
import KitView from './pages/KitView'
import SprintMode from './pages/SprintMode'
import QuizMode from './pages/QuizMode'
import Schedule from './pages/Schedule'
import Progress from './pages/Progress'
import AudioMode from './pages/AudioMode'
import Courses from './pages/Courses'
import Settings from './pages/Settings'

function RequireAuth({ children }) {
  const { user, loading } = useAuth()
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin w-8 h-8 border-2 border-primary-500 border-t-transparent rounded-full" />
      </div>
    )
  }
  if (!user) return <Navigate to="/auth" replace />
  return children
}

function RedirectIfAuthed({ children }) {
  const { user, loading } = useAuth()
  if (loading) return null
  if (user) return <Navigate to="/dashboard" replace />
  return children
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/auth" element={<RedirectIfAuthed><Auth /></RedirectIfAuthed>} />
        <Route path="/onboard" element={<RequireAuth><Onboarding /></RequireAuth>} />
        <Route path="/dashboard" element={<RequireAuth><Dashboard /></RequireAuth>} />
        <Route path="/checkin" element={<RequireAuth><CheckIn /></RequireAuth>} />
        <Route path="/weekly-reset" element={<RequireAuth><WeeklyReset /></RequireAuth>} />
        <Route path="/kit/:unitId" element={<RequireAuth><KitView /></RequireAuth>} />
        <Route path="/sprint/:scheduleId" element={<RequireAuth><SprintMode /></RequireAuth>} />
        <Route path="/quiz/:quizId" element={<RequireAuth><QuizMode /></RequireAuth>} />
        <Route path="/schedule" element={<RequireAuth><Schedule /></RequireAuth>} />
        <Route path="/progress" element={<RequireAuth><Progress /></RequireAuth>} />
        <Route path="/audio/:unitId" element={<RequireAuth><AudioMode /></RequireAuth>} />
        <Route path="/courses" element={<RequireAuth><Courses /></RequireAuth>} />
        <Route path="/settings" element={<RequireAuth><Settings /></RequireAuth>} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}
