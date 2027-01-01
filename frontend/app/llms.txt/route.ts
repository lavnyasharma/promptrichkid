// A plain text guide to the site for AI assistants. It fills itself in from the CMS.
import { getSite } from '@/lib/content'
import { plainName, siteUrl } from '@/lib/seo'
export const dynamic = 'force-static'
export async function GET() {
  const s = await getSite(), part = (title: string, rows: string[]) => (rows.length ? `## ${title}\n\n${rows.join('\n')}\n` : '')
  const row = (name: string, path: string, line: string) => `- [${name}](${siteUrl}${path}): ${line}`
  const text = [
    `# ${s.settings.name}\n\n> ${s.settings.description}\n`,
    part('Free alternatives to paid apps', s.swaps.map((x) => row(`Free alternatives to ${plainName(x.paid)}`, `/free/${x.slug}`, `${x.job}. ${x.names}.`))),
    part('Free plan or paid plan', s.comparisons.map((x) => row(x.title, `/compare/${x.slug}`, x.short))),
    part('Free tools by category', s.categories.map((x) => row(x.name, `/categories/${x.slug}`, x.line))),
    part('Articles', s.posts.map((x) => row(x.title, `/blog/${x.slug}`, x.line))),
  ].join('\n')
  return new Response(text, { headers: { 'content-type': 'text/plain; charset=utf-8' } })
}
