import type { Swap, SwapOption } from './types'

export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'
// People search for "free Figma alternative", not "free Figma paid plans alternative"
export const plainName = (paid: string) => paid.replace(/ (paid plans|premium)$/i, '')
export const listNames = (names: string[], last = 'and') => (names.length < 2 ? names.join('') : `${names.slice(0, -1).join(', ')} ${last} ${names.at(-1)}`)
const first = (x: Swap) => [...x.options].sort((a, b) => Number(b.name === x.best) - Number(a.name === x.best))
// Google cuts titles at about 60 letters, and the site name takes 12 of them
export const swapTitle = (x: Swap) => {
  const n = first(x).map((o) => o.name), name = plainName(x.paid)
  const long = `Free ${name} alternative${n.length > 1 ? 's' : ''}: ${n.length > 2 ? `${n[0]}, ${n[1]} and more` : listNames(n)}`
  return long.length <= 52 ? long : n.length > 1 ? `${n.length} free ${name} alternatives` : `Free ${name} alternative`
}
export const swapLine = (x: Swap) => `Looking for a free alternative to ${plainName(x.paid)}? See ${listNames(first(x).map((o) => o.name))}: what each costs, where it works and the catch.`

// Short answers made only from what the CMS says about each option
export function swapAnswers(x: Swap): { q: string; a: string }[] {
  const name = plainName(x.paid), best = first(x)[0], out: { q: string; a: string }[] = []
  const which = (test: (o: SwapOption) => boolean) => listNames(x.options.filter(test).map((o) => o.name))
  if (best) out.push({ q: `What is the best free alternative to ${name}?`, a: `Try ${best.name} first. ${best.line} The catch: ${best.catch}` })
  const browser = which((o) => /browser/i.test(o.where)), phone = which((o) => /phone|android/i.test(o.where)), open = which((o) => /open source/i.test(o.type))
  if (browser) out.push({ q: `Is there a free ${name} alternative online?`, a: `Yes. ${browser} can be used in a browser.` })
  if (phone) out.push({ q: `Which one works on a phone?`, a: `${phone}.` })
  if (open) out.push({ q: `Is there an open source alternative to ${name}?`, a: `Yes: ${open}.` })
  return out
}

// Facts for search engines, in the format they ask for. "<" is escaped so text can never close the tag.
export const JsonLd = ({ data }: { data: Record<string, unknown> }) => <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', ...data }).replaceAll('<', '\\u003c') }} />
export const Trail = ({ path }: { path: [string, string][] }) => <JsonLd data={{ '@type': 'BreadcrumbList', itemListElement: path.map(([name, to], i) => ({ '@type': 'ListItem', position: i + 1, name, item: siteUrl + to })) }} />
