// POST { unit_id }
// Generates podcast script via Claude, TTS via ElevenLabs, uploads to Supabase Storage
// Implemented in Phase 2E

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' })

  const auth = req.headers['authorization'] || ''
  if (!auth.startsWith('Bearer ')) return res.status(401).json({ error: 'Unauthorized' })

  // TODO Phase 2E: implement audio generation
  res.status(501).json({ error: 'Not yet implemented' })
}
