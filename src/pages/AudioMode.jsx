import { useParams } from 'react-router-dom'

export default function AudioMode() {
  const { unitId } = useParams()
  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-2xl font-bold mb-2">Audio Mode</h1>
        <p className="text-slate-500 text-sm mb-1">Unit: {unitId}</p>
        <p className="text-slate-400">Coming in Phase 2E</p>
      </div>
    </div>
  )
}
