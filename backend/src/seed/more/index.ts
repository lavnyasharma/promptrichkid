// Adds a batch of our own entries to a CMS that is already in use:  pnpm --filter backend add
// It only adds. Anything with the same web address is left alone, so it is safe to run twice.
import { readFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { getPayload, type CollectionSlug } from 'payload'
import config from '../../payload.config'

/* eslint-disable @typescript-eslint/no-explicit-any */
const dir = path.dirname(fileURLToPath(import.meta.url))
const rows = (f: string) => readFileSync(`${dir}/${f}.txt`, 'utf8').split('\n').filter((l) => l.trim() && !l.startsWith('#')).map((l) => l.trimEnd().split('|'))
const slugOf = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
const payload = await getPayload({ config }), context = { quiet: true }
const all = async (collection: CollectionSlug): Promise<any[]> => (await payload.find({ collection, limit: 0, pagination: false, depth: 0 })).docs
const topics = new Map((await all('topics')).map((t) => [`${t.kind}/${t.name}`, t.id])), platforms = new Map((await all('platforms')).map((p) => [p.name, p.id]))
const tools = new Map((await all('tools')).map((t) => [t.slug, t.id]))
const need = (v: any, what: string) => { if (!v) throw new Error(`Not found: ${what}`); return v }
const create = async (collection: CollectionSlug, data: any): Promise<number> => (await payload.create({ collection, data: { _status: 'published', ...data }, context } as any)).id as number
const freeText: Record<string, string> = { O: 'The whole thing. It is free and open source.', F: 'It is free to use.', P: 'You can start for free. We have not confirmed today\'s limits yet.' }
const added = new Date().toISOString(), place = new Map<string, number[]>()
let n = 0
for (const [name, url, topic, kind, level, line, bestFor, verdict, keywords, groups, works] of rows('tools')) {
  const slug = slugOf(name)
  if (tools.has(slug)) continue
  const [free, ai] = kind.split('+')
  const id = await create('tools', { slug, name, url, topic: need(topics.get(`tools/${topic}`), topic), price: free === 'P' ? 'Freemium' : 'Free', level, line, free: freeText[free], bestFor, verdict, keywords: keywords.split(','), worksWith: works.split(',').filter(Boolean).map((p) => need(platforms.get(p), p)), ai: Boolean(ai), pick: false, added })
  tools.set(slug, id); n++
  for (const g of groups.split(',')) place.set(g, [...(place.get(g) || []), id])
}
console.log('tools added:', n)
for (const c of await all('categories')) {
  const groups = c.groups.map((g: any) => ({ ...g, tools: [...new Set([...g.tools, ...(place.get(`${c.slug}/${g.name}`) || [])])] }))
  if (groups.some((g: any, i: number) => g.tools.length !== c.groups[i].tools.length)) await payload.update({ collection: 'categories', id: c.id, data: { groups }, context })
}
const swaps = new Set((await all('swaps')).map((s) => s.slug)); n = 0
for (const [paid, job, topic, ...options] of rows('swaps')) {
  const slug = slugOf(paid)
  if (swaps.has(slug)) continue
  const list = options.map((o) => { const [name, url, type, where, line, c] = o.split('~'); return { name, url, type, where, line, catch: c } })
  await create('swaps', { slug, paid, job, topic: need(topics.get(`swaps/${topic}`), topic), best: list[0].name, options: list }); n++
}
console.log('swaps added:', n)
const sets = new Set((await all('sets')).map((s) => s.slug)); n = 0
for (const [title, line, list, tip] of rows('sets')) {
  const slug = slugOf(title)
  if (sets.has(slug)) continue
  await create('sets', { slug, title, line, tip, tools: list.split(',').map((t) => need(tools.get(t), t)) }); n++
}
console.log('collections added:', n)
const topicFor = async (kind: string, name: string) => {
  const key = `${kind}/${name}`
  if (!topics.has(key)) topics.set(key, await create('topics', { kind, name }))
  return topics.get(key)
}
const servers = new Map((await all('mcp-servers')).map((m) => [m.slug, m])); n = 0
for (const [slug, name, by, topic, runs, auth, at, guide, line, ask] of rows('mcp')) {
  if (servers.has(slug)) continue
  await create('mcp-servers', { slug, name, by, topic: await topicFor('mcp', topic), runs, auth, at, guide, line, ask }); n++
}
console.log('MCP servers added:', n); n = 0
for (const [slug, guide] of rows('mcp-guides')) {
  const m = servers.get(slug)
  if (m && !m.guide) { await payload.update({ collection: 'mcp-servers', id: m.id, data: { guide }, context } as any); n++ }
}
console.log('official guides added:', n)
const skills = new Map((await all('skills')).map((s) => [s.slug, s])); n = 0
for (const [slug, name, maker, topic, repo, folder, install, line, ask] of rows('skills')) {
  if (skills.has(slug)) continue
  await create('skills', { slug, name, maker, topic: await topicFor('skills', topic), repo, folder, install, line, ask }); n++
}
console.log('skills added:', n); n = 0
// Fill in the newer boxes on the first skills, and move two to a better topic
const makers: Record<string, string> = { anthropics: 'Anthropic', 'vercel-labs': 'Vercel', emilkowalski: 'Emil Kowalski' }, moves: Record<string, string> = { 'animation-vocabulary': 'Animation', 'deploy-to-vercel': 'Hosting and data' }
for (const s of skills.values()) {
  const maker = makers[s.repo.split('/')[0]]
  if (s.maker || !maker) continue
  await payload.update({ collection: 'skills', id: s.id, context, data: { maker, ...(s.slug === 'react-best-practices' ? { install: 'vercel-react-best-practices' } : {}), ...(moves[s.slug] ? { topic: await topicFor('skills', moves[s.slug]) } : {}) } } as any); n++
}
console.log('first skills updated:', n)
// Confirmed free plans. A newer date in the CMS always wins, so edits made there are safe.
n = 0
const seen = new Map((await all('tools')).map((t) => [t.slug, t]))
for (const [slug, day, free, , verdict] of rows('free')) {
  const t = need(seen.get(slug), slug), checked = `${day}T12:00:00.000Z`
  if (t.checked && new Date(t.checked) >= new Date(checked)) continue
  await payload.update({ collection: 'tools', id: t.id, context, data: { free, checked, ...(verdict ? { verdict } : {}) } } as any); n++
}
console.log('free plans confirmed:', n)
// Tell the website once, at the end
for (const tag of ['topics', 'tools', 'categories', 'swaps', 'sets', 'mcp-servers', 'skills']) await fetch(`${process.env.FRONTEND_URL}/api/revalidate`, { method: 'POST', headers: { 'content-type': 'application/json', 'x-site-secret': process.env.SITE_SECRET || '' }, body: JSON.stringify({ tag }) }).catch(() => console.log('The website is not running, so it will update later.'))
process.exit(0)
