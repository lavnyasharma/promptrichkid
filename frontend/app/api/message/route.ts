// Takes a form, checks it, and puts it in the CMS inbox
const kinds = ['Submit a tool', 'Feedback', 'Report a mistake'], recent = new Map<string, number[]>()
const clean = (v: unknown, max: number) => (typeof v === 'string' ? v.trim().slice(0, max) : '')
export async function POST(req: Request) {
  const origin = req.headers.get('origin')
  if (origin && new URL(origin).host !== (req.headers.get('x-forwarded-host') || req.headers.get('host'))) return Response.json({ error: 'Not allowed' }, { status: 403 })
  const d = (await req.json().catch(() => null)) as Record<string, unknown> | null
  if (!d || !kinds.includes(String(d.kind))) return Response.json({ error: 'Bad form' }, { status: 400 })
  if (d.website) return Response.json({ ok: true }) // Only bots fill in this hidden field
  const ip = ((process.env.NETLIFY && req.headers.get('x-nf-client-connection-ip')) || req.headers.get('x-forwarded-for') || 'local').split(',')[0].trim(), now = Date.now(), seen = (recent.get(ip) || []).filter((t) => now - t < 600_000)
  if (seen.length >= 5) return Response.json({ error: 'Too many' }, { status: 429 })
  if (recent.size > 5000) recent.clear()
  recent.set(ip, [...seen, now])
  const message = [clean(d.reason, 80), clean(d.message, 3000)].filter(Boolean).join('\n\n'), subject = clean(d.subject, 120) || message.slice(0, 60), link = clean(d.link, 500), email = clean(d.email, 200)
  if (!subject || (link && !/^https?:\/\//.test(link)) || (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))) return Response.json({ error: 'Bad form' }, { status: 400 })
  try {
    const r = await fetch(`${process.env.BACKEND_URL}/api/messages`, { method: 'POST', cache: 'no-store', headers: { 'content-type': 'application/json', 'x-site-secret': process.env.SITE_SECRET || '' }, body: JSON.stringify({ kind: d.kind, subject, message, link: link || undefined, email: email || undefined, mine: d.mine === 'on' }), signal: AbortSignal.timeout(10_000) })
    if (r.ok) return Response.json({ ok: true })
  } catch {}
  return Response.json({ error: 'Not saved' }, { status: 502 })
}
