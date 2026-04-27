// POST { user_id }
// Aggregates weekly wins/barriers, generates Sunday reset summary via Claude
// Implemented in Phase 2D

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' })

  const auth = req.headers['authorization'] || ''
  if (!auth.startsWith('Bearer ')) return res.status(401).json({ error: 'Unauthorized' })

  // TODO Phase 2D: implement weekly reset generator
  res.status(501).json({ error: 'Not yet implemented' })
}
