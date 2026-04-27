// POST { unit_id, raw_content, subject_type, days_until_exam, weak_spots }
// Calls Anthropic Claude API, upserts study_kits + quizzes tables
// Implemented in Phase 2A

import { createClient } from '@supabase/supabase-js'

function getSupabase() {
  return createClient(
    process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL,
    process.env.SUPABASE_SERVICE_KEY
  )
}

function verifyAuth(req) {
  const auth = req.headers['authorization'] || ''
  return auth.startsWith('Bearer ') ? auth.slice(7) : null
}

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' })

  const token = verifyAuth(req)
  if (!token) return res.status(401).json({ error: 'Unauthorized' })

  // TODO Phase 2A: implement full kit generation
  res.status(501).json({ error: 'Not yet implemented' })
}
