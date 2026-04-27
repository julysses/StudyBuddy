// POST { youtube_url }
// Extracts video ID, calls YouTube Data API v3, returns { transcript, title }
// Implemented in Phase 2A

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' })

  const auth = req.headers['authorization'] || ''
  if (!auth.startsWith('Bearer ')) return res.status(401).json({ error: 'Unauthorized' })

  // TODO Phase 2A: implement YouTube transcript extraction
  res.status(501).json({ error: 'Not yet implemented' })
}
