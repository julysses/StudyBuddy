import { Link } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'

export default function Dashboard() {
  const { user, signOut } = useAuth()

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-2xl font-bold mb-2">Dashboard</h1>
        <p className="text-slate-400 mb-4">Welcome, {user?.email}</p>
        <div className="flex flex-col gap-2 items-center">
          <Link to="/onboard" className="text-violet-400 hover:text-violet-300 text-sm">Go to Onboarding</Link>
          <Link to="/checkin" className="text-violet-400 hover:text-violet-300 text-sm">Daily Check-In</Link>
          <button onClick={signOut} className="text-slate-500 hover:text-slate-300 text-sm mt-4">Sign out</button>
        </div>
      </div>
    </div>
  )
}
