// POST { course_id, raw_content }
// Calls Claude to parse units, inserts into units table
// Implemented in Phase 2A

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' })

  const auth = req.headers['authorization'] || ''
  if (!auth.startsWith('Bearer ')) return res.status(401).json({ error: 'Unauthorized' })

  // TODO Phase 2A: implement unit detection
  res.status(501).json({ error: 'Not yet implemented' })
}
