// The week 1 content fixes, for a CMS that is already in use. Safe to run twice: anything already changed is left alone.
//   pnpm --filter backend exec payload run src/seed/updates/2027-01-week1.ts
import { readFileSync } from 'node:fs'
import { getPayload, type CollectionSlug } from 'payload'
import config from '../../payload.config'

/* eslint-disable @typescript-eslint/no-explicit-any */
const read = (f: string) => JSON.parse(readFileSync(new URL(f, import.meta.url), 'utf8'))
const payload = await getPayload({ config }), context = { quiet: true }
const bySlug = async (collection: CollectionSlug, slug: string): Promise<any> => (await payload.find({ collection, where: { slug: { equals: slug } }, depth: 0 })).docs[0]
const save = (collection: CollectionSlug, id: number, data: any) => payload.update({ collection, id, data, context } as any)

for (const slug of ['photoshop', 'illustrator', 'indesign']) {
  const x = await bySlug('swaps', slug), add = read('../content/alternatives.json').find((a: any) => a.slug === slug).options.find((o: any) => o.name === 'Affinity')
  if (!x || x.options.some((o: any) => o.name === 'Affinity')) continue
  await save('swaps', x.id, { options: [x.options[0], add, ...x.options.slice(1)] }); console.log('Affinity added to', slug)
}
const slack = await bySlug('swaps', 'slack'), old = 'Chat and voice rooms, with your full history.'
if (slack?.options.some((o: any) => o.line === old)) { await save('swaps', slack.id, { options: slack.options.map((o: any) => (o.line === old ? { ...o, line: 'Chat and voice rooms in one place.' } : o)) }); console.log('Discord line fixed') }
const { date, swaps } = read('../more/checked.json'), checked = `${date}T12:00:00.000Z`
const todo = ((await payload.find({ collection: 'swaps', limit: 0, pagination: false, depth: 0 })).docs as any[]).filter((x) => swaps.includes(x.slug) && !(x.checked && new Date(x.checked) >= new Date(checked)))
// Four at a time, because each save to the online database takes a few seconds
for (let i = 0; i < todo.length; i += 4) await Promise.all(todo.slice(i, i + 4).map((x) => save('swaps', x.id, { checked })))
console.log('swaps with a checked date:', todo.length)
for (const slug of ['connect', 'sale', 'sponsor']) {
  const p = await bySlug('pages', slug)
  if (p && !p.hide) { await save('pages', p.id, { hide: true }); console.log('hidden from Google:', slug) }
}
const post = await bySlug('articles', 'is-chatgpt-plus-worth-it')
if (post && JSON.stringify(post.body).includes('"Our draft advice"')) { await save('articles', post.id, { body: JSON.parse(JSON.stringify(post.body).replaceAll('"Our draft advice"', '"Our advice"')) }); console.log('article heading fixed') }
const settings: any = await payload.findGlobal({ slug: 'settings', depth: 0 })
if (settings.finePrint.includes('Verdicts are drafts from public information, not hands-on reviews.')) {
  await payload.updateGlobal({ slug: 'settings', context, data: { finePrint: settings.finePrint.replace('Verdicts are drafts from public information, not hands-on reviews.', 'Verdicts come from public information, not hands-on tests.') } } as any); console.log('small print fixed')
}
const nav: any = await payload.findGlobal({ slug: 'navigation', depth: 0 })
if (!nav.phone.some((l: any) => l.to === '/free')) {
  const phone = nav.phone.filter((l: any) => l.to !== '/reels').map(({ label, to }: any) => ({ label, to }))
  await payload.updateGlobal({ slug: 'navigation', context, data: { phone: [phone[0], { label: 'Free swaps', to: '/free' }, ...phone.slice(1)] } } as any); console.log('phone menu fixed')
}
// Only true once the counter is on, so it waits for the token
const privacy = await bySlug('pages', 'privacy'), heading = 'Counting visits without cookies'
if (settings.counterToken && privacy && !privacy.layout.some((b: any) => b.heading === heading)) {
  const at = privacy.layout.findIndex((b: any) => b.heading === 'Counting visits') + 1
  await save('pages', privacy.id, { layout: [...privacy.layout.slice(0, at), { blockType: 'text', heading, body: 'We also use Cloudflare Web Analytics to see how many visits each page gets. It sets no cookies and builds no profile of you. It runs for everyone, whatever you choose about Google.' }, ...privacy.layout.slice(at)] }); console.log('privacy page updated')
}
// Wait for the last save to finish, or the website keeps the old text
await new Promise((done) => setTimeout(done, 3000))
for (const tag of ['swaps', 'pages', 'articles', 'settings', 'navigation']) await fetch(`${process.env.FRONTEND_URL}/api/revalidate`, { method: 'POST', headers: { 'content-type': 'application/json', 'x-site-secret': process.env.SITE_SECRET || '' }, body: JSON.stringify({ tag }) }).catch(() => console.log('The website is not running, so it will update later.'))
process.exit(0)
