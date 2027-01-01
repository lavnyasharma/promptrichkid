// The CMS calls this after every publish. Only the changed list is thrown away, then pages redraw when next opened.
import { revalidateTag } from 'next/cache'
import { fromCms } from '@/lib/secret'
export async function POST(req: Request) {
  if (!fromCms(req.headers.get('x-site-secret'))) return Response.json({ error: 'Not allowed' }, { status: 401 })
  const { tag } = (await req.json().catch(() => ({}))) as { tag?: unknown }
  if (typeof tag !== 'string' || !/^[a-z-]{2,40}$/.test(tag)) return Response.json({ error: 'Bad tag' }, { status: 400 })
  revalidateTag(tag, { expire: 0 })
  return Response.json({ updated: tag })
}
