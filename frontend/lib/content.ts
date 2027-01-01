import 'server-only'
import { cache } from 'react'
import type { Block, Category, Comparison, Deal, DeviceAi, GoogleIds, LinkItem, Mcp, MenuLink, Move, PageEntry, Picture, Platform, Post, PostCard, Prompt, Reel, RichNode, SearchIndex, Skill, Social, Swap, SwapCard, Tool, ToolCard, ToolSet, Video } from './types'

/* eslint-disable @typescript-eslint/no-explicit-any */
type Doc = Record<string, any>
const CMS = process.env.BACKEND_URL || 'http://localhost:3001'

// Each list is saved under its own tag. When the CMS says a list changed, only that tag is thrown away.
// As a safety net, everything is also checked again every six hours.
async function ask(path: string, tag: string): Promise<any> {
  let last: unknown
  for (const wait of [0, 800, 2500]) {
    if (wait) await new Promise((r) => setTimeout(r, wait))
    try {
      const r = await fetch(`${CMS}/api/${path}`, { cache: 'force-cache', next: { tags: [tag], revalidate: 21600 } })
      if (r.ok) return await r.json()
      last = new Error(`The CMS answered ${r.status} for ${tag}`)
    } catch (e) { last = e }
  }
  throw last
}
const list = async (slug: string, sort = '_order'): Promise<Doc[]> => (await ask(`${slug}?depth=0&limit=0&pagination=false&sort=${sort}`, slug)).docs
const single = (slug: string): Promise<Doc> => ask(`globals/${slug}?depth=0`, slug)
const day = (d?: string | null) => (d ? d.slice(0, 10) : null)
const perLine = (s?: string | null) => (s || '').split('\n').map((x) => x.trim()).filter(Boolean)

export const getSite = cache(async () => {
  const [topics, platformsRaw, toolsRaw, swapsRaw, comparisonsRaw, categoriesRaw, setsRaw, dealsRaw, promptsRaw, articlesRaw, reelsRaw, coursesRaw, mcpRaw, skillsRaw, githubRaw, deviceRaw, motionRaw, videosRaw, ideasRaw, pagesRaw, mediaRaw, home, navigation, startHere, settings] = await Promise.all([
    list('topics'), list('platforms'), list('tools', 'id'), list('swaps'), list('comparisons'), list('categories'), list('sets'), list('deals'), list('prompts'), list('articles', '-date'), list('reels'), list('courses'), list('mcp-servers'), list('skills'), list('github'), list('device-ai'), list('motion'), list('videos'), list('ideas'), list('pages'), list('media', 'id'),
    single('home'), single('navigation'), single('start-here'), single('settings'),
  ])
  const topicName = new Map(topics.map((t) => [t.id, t.name as string])), topic = (id: number) => topicName.get(id) || 'Other'
  const byId = <T,>(raw: Doc[], made: T[]) => { const m = new Map(raw.map((d, i) => [d.id as number, made[i]])); return { one: (id?: number | null) => (id ? m.get(id) || null : null), all: (ids?: number[] | null) => (ids || []).map((i) => m.get(i)).filter((x): x is T => Boolean(x)) } }

  const tools: Tool[] = toolsRaw.map((t, i) => ({ slug: t.slug, name: t.name, url: t.url, category: topic(t.topic), price: t.price, level: t.level, line: t.line, free: t.free, bestFor: t.bestFor, verdict: t.verdict, keywords: t.keywords || [], worksWith: t.worksWith || [], checked: day(t.checked), added: day(t.added)!, pick: Boolean(t.pick), ai: Boolean(t.ai), art: i }))
  const T = byId(toolsRaw, tools), artOf = new Map(tools.map((t) => [t.name, t.art]))
  // The same name always gets the same shape and colour
  const art = (name: string) => artOf.get(name) ?? [...name].reduce((a, c) => a + c.charCodeAt(0), 0)
  const swaps: Swap[] = swapsRaw.map((s) => ({ slug: s.slug, paid: s.paid, best: s.best, job: s.job, cat: topic(s.topic), checked: day(s.checked), art: art(s.best), names: s.options.map((o: Doc) => o.name).join(', '), options: s.options.map((o: Doc) => ({ name: o.name, url: o.url, type: o.type, where: o.where, line: o.line, catch: o.catch, art: art(o.name) })) }))
  const prompts: Prompt[] = promptsRaw.map((p) => ({ slug: p.slug, title: p.title, category: topic(p.topic), level: p.level, text: p.text }))
  const pictures = new Map<number, Picture>(mediaRaw.map((m) => [m.id, { url: String(m.url).startsWith('/') ? CMS + m.url : m.url, alt: m.alt, width: m.width, height: m.height }]))
  // Covers keep their colour when a newer article arrives
  const age = new Map([...articlesRaw].sort((a, b) => a.id - b.id).map((a, i) => [a.id, i]))
  const posts: Post[] = articlesRaw.map((a) => ({ slug: a.slug, title: a.title, line: a.line, cat: topic(a.topic), mins: a.mins, cover: a.cover, date: day(a.date)!, updated: a.updatedAt, n: age.get(a.id)!, picture: pictures.get(a.picture) || null, body: (a.body?.root?.children || []) as RichNode[], tools: T.all(a.tools), links: (a.links || []).map((l: Doc) => ({ label: l.label, to: l.to })) }))
  const mcp: Mcp[] = mcpRaw.map((m) => ({ slug: m.slug, name: m.name, by: m.by, cat: topic(m.topic), kind: m.runs, auth: m.auth, line: m.line, at: m.at || '', guide: m.guide || '', ask: m.ask, art: art(m.name) }))
  const skills: Skill[] = skillsRaw.map((s, i) => ({ slug: s.slug, name: s.name, maker: s.maker || s.repo.split('/')[0], repo: s.repo, folder: s.folder || `skills/${s.slug}`, install: s.install || s.slug, cat: topic(s.topic), line: s.line, ask: s.ask, n: i + 1 }))
  const S = byId(swapsRaw, swaps), P = byId(promptsRaw, prompts), A = byId(articlesRaw, posts), M = byId(mcpRaw, mcp), K = byId(skillsRaw, skills)
  // One switch in the CMS (Site settings) hides everything about reels and Instagram
  const insta = Boolean(settings.showInstagram), keep = (to?: string | null) => insta || !/^\/reels(\/|$)|^https?:\/\/(www\.)?instagram\.com/.test(to || '')
  const reels: Reel[] = !insta ? [] : reelsRaw.map((r, n) => ({ slug: r.slug, title: r.title, instagram: r.instagram || '', cover: r.cover, steps: perLine(r.steps), tools: T.all(r.tools), prompt: P.one(r.prompt), swap: S.one(r.swap), n }))
  const comparisons: Comparison[] = comparisonsRaw.flatMap((c) => { const tool = T.one(c.tool); return tool ? [{ slug: c.slug, title: c.title, tool, alternative: T.one(c.alternative), paidName: c.paidName, price: c.price, priceNote: c.priceNote, verdict: c.verdict, short: c.short, rows: c.rows || [], benefits: perLine(c.benefits), advice: c.advice }] : [] })
  const categories: Category[] = categoriesRaw.map((c) => { const groups = (c.groups || []).map((g: Doc) => ({ name: g.name as string, tools: T.all(g.tools) })); return { slug: c.slug, name: c.name, line: c.line, groups, tools: [...new Set<Tool>(groups.flatMap((g: { tools: Tool[] }) => g.tools))] } })
  const sets: ToolSet[] = setsRaw.map((s) => ({ slug: s.slug, title: s.title, line: s.line, tip: s.tip, tools: T.all(s.tools) }))
  const platforms: (Platform & { id: number })[] = platformsRaw.map((p) => ({ id: p.id, slug: p.slug, name: p.name, line: p.line, tools: tools.filter((t) => t.worksWith.includes(p.id)) }))
  const deals: Deal[] = dealsRaw.map((d) => ({ name: d.name, who: d.who, line: d.line, url: d.url || '', code: d.code || '', partner: Boolean(d.partner), art: art(d.name) }))
  const courses: LinkItem[] = coursesRaw.map((c) => ({ name: c.name, url: c.url, by: c.by, line: c.line, group: c.type, art: art(c.name) }))
  const ideas: LinkItem[] = ideasRaw.map((c) => ({ name: c.name, url: c.url, line: c.line, group: topic(c.topic), art: art(c.name) }))
  const github = githubRaw.map((g) => ({ name: g.title as string, by: g.owner as string, url: `https://github.com/${g.owner}/${g.repo}`, line: g.line as string, bestFor: g.bestFor as string, stars: g.stars as number, group: topic(g.topic), art: art(g.title) }))
  const deviceAi: DeviceAi[] = deviceRaw.map((d) => ({ name: d.name, url: d.url, device: d.device, cost: d.cost, internet: d.internet, beginner: Boolean(d.beginner), art: art(d.name) }))
  const videos: Video[] = videosRaw.map((v, n) => ({ id: v.youtube, title: v.title, by: v.by, cat: topic(v.topic), look: v.look, n }))
  const moves: Move[] = motionRaw.map((m, n) => ({ name: m.name, line: m.line, className: m.className, letter: m.letter, css: m.css, n }))
  const pages: PageEntry[] = pagesRaw.filter((p) => insta || p.slug !== 'reels').map((p) => ({ slug: p.slug, title: p.title, line: p.line || '', mood: p.mood === 'none' ? '' : p.mood, layout: (p.layout || []).map((b: Doc) => (b.buttons ? { ...b, buttons: b.buttons.filter((x: Doc) => keep(x.to)) } : b)) as Block[], hide: Boolean(p.hide) }))
  const links = (l?: Doc[]): MenuLink[] => (l || []).filter((x) => keep(x.to)).map((x) => ({ label: x.label, to: x.to, line: x.line || '' }))

  // When each page's own entry was last saved, for the sitemap
  const changed: Record<string, string> = Object.fromEntries(([['/free', swapsRaw], ['/tools', toolsRaw], ['/compare', comparisonsRaw], ['/categories', categoriesRaw], ['/collections', setsRaw], ['/apps', platformsRaw], ['/blog', articlesRaw], ['/reels', reelsRaw], ['/mcp', mcpRaw], ['/skills', skillsRaw], ['', pagesRaw]] as [string, Doc[]][]).flatMap(([path, docs]) => docs.filter((d) => d.updatedAt).map((d) => [`${path}/${d.slug}`, d.updatedAt as string])))

  return {
    changed, tools, swaps, prompts, posts, mcp, skills, reels, comparisons, categories, sets, platforms, deals, courses, ideas, github, deviceAi, videos, moves, pages,
    topicLines: Object.fromEntries(topics.filter((t) => t.kind === 'tools').map((t) => [t.name, t.line || ''])) as Record<string, string>,
    newest: [...tools].filter((t) => !t.pick).sort((a, b) => b.added.localeCompare(a.added)),
    home: {
      heading: home.heading as string, searchHint: home.searchHint as string, play: (home.play || []).map((x: Doc) => [x.name, x.job] as [string, string]),
      sections: (home.sections || []).filter((s: Doc) => s.show && (insta || s.type !== 'reels')).map((s: Doc) => ({ type: s.type as string, title: s.title as string, line: (s.line || '') as string, link: (s.linkLabel || '') as string, to: (s.linkTo || '') as string })) as { type: string; title: string; line: string; link: string; to: string }[],
      swaps: S.all(home.swapChoices), mcp: M.all(home.agentServers), skills: K.all(home.agentSkills),
    },
    nav: { header: links(navigation.header), phone: links(navigation.phone), groups: (navigation.groups || []).map((g: Doc) => ({ name: g.name as string, inMore: Boolean(g.inMore), links: links(g.links) })) as { name: string; inMore: boolean; links: MenuLink[] }[] },
    start: { doneTitle: startHere.doneTitle as string, doneLine: startHere.doneLine as string, steps: (startHere.steps || []).flatMap((s: Doc) => { const tool = T.one(s.tool); return tool ? [{ title: s.title as string, line: s.line as string, tool: { slug: tool.slug, name: tool.name }, prompt: P.one(s.prompt)?.text || '' }] : [] }) as { title: string; line: string; tool: { slug: string; name: string }; prompt: string }[] },
    settings: { name: settings.name as string, tagline: settings.tagline as string, description: settings.description as string, footerLine: settings.footerLine as string, finePrint: settings.finePrint as string, google: { analytics: settings.analyticsId || '', ads: settings.adsId || '', slot: settings.adSlot || '' } as GoogleIds, counter: (settings.counterToken || '') as string, ask: { url: settings.askUrl as string, label: settings.askLabel as string }, social: (settings.social || []).map((s: Doc) => ({ network: s.network, url: s.url || '' })) as Social[] },
    page: (slug: string): PageEntry => pages.find((p) => p.slug === slug) || { slug, title: slug, line: '', mood: '', layout: [], hide: false },
    picture: (id?: number | null) => (id ? pictures.get(id) || null : null),
    pickIds: { swaps: S.all, posts: A.all, mcp: M.all, skills: K.all },
  }
})
export type Site = Awaited<ReturnType<typeof getSite>>

// Small versions for the browser, so pages stay light
export const toolCard = ({ slug, name, category, price, line, ai, keywords, art }: Tool): ToolCard => ({ slug, name, category, price, line, ai, keywords, art })
export const swapCard = ({ slug, paid, best, job, cat, names, art }: Swap): SwapCard => ({ slug, paid, best, job, cat, names, art })
export const postCard = ({ slug, title, line, cat, mins, cover, date, n, picture }: Post): PostCard => ({ slug, title, line, cat, mins, cover, date, n, picture })
export async function getSearchIndex(): Promise<SearchIndex> {
  const s = await getSite()
  return { tools: s.tools.map(toolCard), swaps: s.swaps.map(swapCard), prompts: s.prompts.map(({ slug, title, category }) => ({ slug, title, category })), posts: s.posts.map(postCard), github: s.github.map(({ name, by, url, line, group, art }) => ({ name, by, url, line, group, art })), mcp: s.mcp, skills: s.skills, ask: s.settings.ask }
}
