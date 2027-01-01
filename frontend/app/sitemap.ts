import type { MetadataRoute } from 'next'
import { getSite } from '@/lib/content'
import { siteUrl } from '@/lib/seo'
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const s = await getSite()
  const of = (path: string, items: { slug: string }[]) => items.map((x) => `/${path}/${x.slug}`)
  return ['/', ...s.pages.filter((p) => !p.hide).map((p) => `/${p.slug}`), ...of('free', s.swaps), ...of('tools', s.tools), ...of('compare', s.comparisons), ...of('categories', s.categories), ...of('collections', s.sets), ...of('apps', s.platforms), ...of('blog', s.posts), ...of('reels', s.reels), ...of('mcp', s.mcp), ...of('skills', s.skills)].map((p) => ({ url: siteUrl + p, ...(s.changed[p] ? { lastModified: s.changed[p] } : {}) }))
}
