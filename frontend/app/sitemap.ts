import type { MetadataRoute } from 'next'
import { getSite } from '@/lib/content'
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const s = await getSite(), base = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'
  const of = (path: string, items: { slug: string }[]) => items.map((x) => `/${path}/${x.slug}`)
  return ['/', ...s.pages.map((p) => `/${p.slug}`), ...of('tools', s.tools), ...of('free', s.swaps), ...of('compare', s.comparisons), ...of('categories', s.categories), ...of('collections', s.sets), ...of('apps', s.platforms), ...of('blog', s.posts), ...of('reels', s.reels), ...of('mcp', s.mcp), ...of('skills', s.skills)].map((p) => ({ url: base + p }))
}
