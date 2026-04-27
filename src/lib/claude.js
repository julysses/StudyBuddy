// Client-side wrappers for /api/ calls
// All calls include the Supabase session JWT in Authorization header

import { supabase } from './supabase'

async function authHeaders() {
  const { data: { session } } = await supabase.auth.getSession()
  return { Authorization: `Bearer ${session?.access_token}` }
}

export async function detectUnits({ courseId, rawContent }) {
  const res = await fetch('/api/detect-units', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', ...(await authHeaders()) },
    body: JSON.stringify({ course_id: courseId, raw_content: rawContent }),
  })
  if (!res.ok) throw new Error(await res.text())
  return res.json()
}

export async function generateKit({ unitId, rawContent, subjectType, daysUntilExam, weakSpots = [] }) {
  const res = await fetch('/api/generate-kit', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', ...(await authHeaders()) },
    body: JSON.stringify({
      unit_id: unitId,
      raw_content: rawContent,
      subject_type: subjectType,
      days_until_exam: daysUntilExam,
      weak_spots: weakSpots,
    }),
  })
  if (!res.ok) throw new Error(await res.text())
  return res.json()
}

export async function generateAudio(unitId) {
  const res = await fetch('/api/generate-audio', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', ...(await authHeaders()) },
    body: JSON.stringify({ unit_id: unitId }),
  })
  if (!res.ok) throw new Error(await res.text())
  return res.json()
}

export async function coachCheckIn(payload) {
  const res = await fetch('/api/coach-check-in', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', ...(await authHeaders()) },
    body: JSON.stringify(payload),
  })
  if (!res.ok) throw new Error(await res.text())
  return res.json()
}

export async function weeklyReset(userId) {
  const res = await fetch('/api/weekly-reset', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', ...(await authHeaders()) },
    body: JSON.stringify({ user_id: userId }),
  })
  if (!res.ok) throw new Error(await res.text())
  return res.json()
}

export async function youtubeTranscript(youtubeUrl) {
  const res = await fetch('/api/youtube-transcript', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', ...(await authHeaders()) },
    body: JSON.stringify({ youtube_url: youtubeUrl }),
  })
  if (!res.ok) throw new Error(await res.text())
  return res.json()
}

export async function transcribeAudio(file) {
  const form = new FormData()
  form.append('file', file)
  const headers = await authHeaders()
  const res = await fetch('/api/transcribe', { method: 'POST', headers, body: form })
  if (!res.ok) throw new Error(await res.text())
  return res.json()
}
