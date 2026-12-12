// Vercel serverless function: /api/play?q=bollywood  -> full-length tracks from Jamendo
// Set env var JAMENDO_CLIENT_ID in Vercel (Project > Settings > Environment Variables). Secret is NOT needed for this.
export default async function handler(req, res) {
  const id = process.env.JAMENDO_CLIENT_ID;
  if (!id) return res.status(500).json({ error: 'JAMENDO_CLIENT_ID missing' });
  const q = String(req.query.q || 'bollywood').slice(0, 80);
  const u = 'https://api.jamendo.com/v3.0/tracks/?format=json&limit=30&audioformat=mp32&order=popularity_total'
    + '&client_id=' + encodeURIComponent(id) + '&search=' + encodeURIComponent(q);
  try {
    const r = await fetch(u);
    const d = await r.json();
    const results = (d.results || []).filter(t => t.audio).map(t => ({
      id: t.id, title: t.name, user: { name: t.artist_name }, duration: t.duration,
      artwork: { '150x150': t.image }, url: t.audio
    }));
    res.setHeader('Cache-Control', 's-maxage=600, stale-while-revalidate=3600');
    res.status(200).json({ results });
  } catch (e) {
    res.status(502).json({ error: 'upstream failed' });
  }
}
