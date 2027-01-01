// Loads the starting content into an empty CMS. Run it once:  pnpm --filter backend seed
import { readFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { getPayload, type CollectionSlug } from 'payload'
import config from '../payload.config'
import { pages } from './pages'

/* eslint-disable @typescript-eslint/no-explicit-any */
const dir = path.dirname(fileURLToPath(import.meta.url))
const read = (n: string): any => JSON.parse(readFileSync(`${dir}/content/${n}.json`, 'utf8'))
const payload = await getPayload({ config })
if ((await payload.count({ collection: 'tools' })).totalDocs) {
  console.log('The CMS already has content, so nothing was changed.')
  process.exit(0)
}
const context = { quiet: true }
const noon = (d?: string | null) => (d ? `${d}T12:00:00.000Z` : undefined)
const add = async (collection: CollectionSlug, data: any): Promise<number> => (await payload.create({ collection, data: { _status: 'published', ...data }, context } as any)).id as number
const places: Record<string, string> = { set: 'collections', tool: 'tools', reel: 'reels', category: 'categories' }
const href = (h: string) => h.replace(/^#\//, '/').replace(/^\/([\w-]+)(?=\/)/, (_, a) => `/${places[a] || a}`)
// Adds a list in order and remembers the ids by web address
const load = async (collection: CollectionSlug, items: any[], map: (x: any) => any, key = 'slug') => {
  const ids = new Map<string, number>()
  for (const x of items) ids.set(x[key], await add(collection, map(x)))
  console.log(`${collection}: ${items.length}`)
  return (s: string) => { const id = ids.get(s); if (!id) throw new Error(`${collection} has no "${s}"`); return id }
}

const topicLines: Record<string, string> = { Writing: 'Draft, fix and translate text. Always read it once before you send it.', Study: 'Learn faster and check your sources.', Design: 'Posters, screens and drawings, even if you cannot draw.', Video: 'Cut, caption and create clips.', Slides: 'Presentations without the all-nighter.', Audio: 'Voices, music and cleaner sound.', Images: 'Make or fix pictures.', Business: 'Less admin, fewer notes to type.', Jobs: 'Resumes, applications and interviews.', 'Daily Life': 'Small helpers for ordinary days.', Coding: 'Learn, build and test code.', Productivity: 'Keep track of your life and work.', 'No-code': 'Build and automate without programming.', Marketing: 'Get your work seen.', Security: 'Keep your accounts and files safe.', Selling: 'Get paid for what you make.' }
const D = Object.fromEntries(['tools', 'alternatives', 'prompts', 'blog', 'mcp', 'skills', 'launches', 'repos', 'inspiration', 'platforms', 'categories', 'collections', 'comparisons', 'reels', 'resources', 'deals', 'ondevice', 'social', 'motion', 'menus'].map((n) => [n, read(n)]))
const topics = new Map<string, number>()
for (const [kind, list, key] of [['tools', D.tools, 'category'], ['swaps', D.alternatives, 'cat'], ['prompts', D.prompts, 'category'], ['articles', D.blog, 'cat'], ['mcp', D.mcp, 'cat'], ['skills', D.skills, 'cat'], ['videos', D.launches, 'cat'], ['github', D.repos, 'category'], ['ideas', D.inspiration, 'kind']] as const)
  for (const name of new Set<string>(list.map((x: any) => x[key]))) topics.set(`${kind}/${name}`, await add('topics', { kind, name, line: kind === 'tools' ? topicLines[name] : undefined }))
const topic = (kind: string, name: string) => topics.get(`${kind}/${name}`)
// Plain paragraphs and headings in the editor's own format
const node = (type: string, text: string, more = {}) => ({ type, version: 1, format: '', indent: 0, direction: 'ltr', children: [{ type: 'text', version: 1, text, format: 0, detail: 0, mode: 'normal', style: '' }], ...more })
const body = (parts: [string, string][]) => ({ root: { type: 'root', version: 1, format: '', indent: 0, direction: 'ltr', children: parts.flatMap(([h, t]) => [node('heading', h, { tag: 'h2' }), node('paragraph', t, { textFormat: 0, textStyle: '' })]) } })

await load('platforms', D.platforms, (x) => ({ slug: x.slug, name: x.tag, line: x.line }), 'tag').then(async (platform) => {
  const tool = await load('tools', D.tools, (x) => ({ slug: x.slug, name: x.name, url: x.url, topic: topic('tools', x.category), price: x.price, level: x.level, line: x.line, free: x.free, bestFor: x.for, verdict: x.verdict, keywords: x.keywords, worksWith: (x.tags || []).map(platform), pick: Boolean(x.pick), ai: Boolean(x.ai), added: noon(x.added), checked: noon(x.checked) }))
  const swap = await load('swaps', D.alternatives, (x) => ({ slug: x.slug, paid: x.paid, best: x.best, job: x.job, topic: topic('swaps', x.cat), options: x.options }))
  const prompt = await load('prompts', D.prompts, (x) => ({ slug: x.slug, title: x.title, topic: topic('prompts', x.category), level: x.level, text: x.text }))
  const mcp = await load('mcp-servers', D.mcp, (x) => ({ slug: x.slug, name: x.name, by: x.by, topic: topic('mcp', x.cat), runs: x.kind, auth: x.auth, line: x.line, at: x.at, ask: x.ask }))
  const skill = await load('skills', D.skills, (x) => ({ slug: x.slug, name: x.name, repo: x.repo, topic: topic('skills', x.cat), line: x.line, ask: x.ask }))
  const article = await load('articles', D.blog, (x) => ({ slug: x.slug, title: x.title, line: x.line, topic: topic('articles', x.cat), date: noon(x.date), mins: x.mins, cover: x.cover, body: body(x.body), tools: (x.tools || []).map(tool), links: x.links.map(([label, h]: string[]) => ({ label, to: href(h) })) }))
  await load('categories', D.categories, (x) => ({ ...x, groups: x.groups.map((g: any) => ({ name: g.name, tools: g.tools.map(tool) })) }))
  await load('sets', D.collections, (x) => ({ ...x, tools: x.tools.map(tool) }))
  await load('comparisons', D.comparisons, (x) => ({ slug: x.slug, title: x.title, tool: tool(x.tool), alternative: x.alternative ? tool(x.alternative) : undefined, paidName: x.paidName, price: x.price, priceNote: x.priceNote, verdict: x.verdict, short: x.short, rows: x.rows.map(([feature, free, paid]: string[]) => ({ feature, free, paid })), benefits: x.benefits.join('\n'), advice: x.advice, checked: noon(x.checked) }))
  await load('reels', D.reels, (x) => ({ slug: x.slug, title: x.title, instagram: x.instagram || undefined, cover: x.cover, steps: x.steps.join('\n'), tools: x.tools.map(tool), prompt: x.prompt ? prompt(x.prompt) : undefined, swap: x.swap ? swap(x.swap) : undefined }))
  await load('deals', D.deals, (x) => ({ name: x.name, who: x.who, line: x.line, url: x.url, code: x.code, partner: false }), 'name')
  await load('courses', D.resources, (x) => x, 'name')
  await load('github', D.repos, (x) => ({ title: x.name === 'ui' ? 'shadcn/ui' : x.name, owner: x.owner, repo: x.name, topic: topic('github', x.category), stars: x.stars, line: x.line, bestFor: x.for }), 'name')
  await load('device-ai', D.ondevice, (x) => x, 'name')
  await load('ideas', D.inspiration, (x) => ({ name: x.name, url: x.url, line: x.line, topic: topic('ideas', x.kind) }), 'name')
  await load('videos', D.launches, (x) => ({ title: x.title, by: x.by, topic: topic('videos', x.cat), youtube: x.id, look: x.look }), 'id')
  await load('motion', D.motion.map((m: string[]) => ({ name: m[0], line: m[1], className: m[2], letter: m[3], css: m[4] })), (x) => x, 'name')
  const firstSwaps = D.alternatives.slice(0, 6).map((s: any) => swap(s.slug))
  await load('pages', pages({ swap, article, mcp, skill, firstSwaps }), (x) => ({ mood: 'none', ...x }))

  const g = (slug: string, data: any) => payload.updateGlobal({ slug, data, context } as any)
  const s = (type: string, title: string, line = '', linkLabel = '', linkTo = '') => ({ type, show: true, title, line: line || undefined, linkLabel: linkLabel || undefined, linkTo: linkTo || undefined })
  await g('home', {
    heading: 'Look for free first.', searchHint: 'What do you want to do today?',
    play: [['ChatGPT', 'ask anything'], ['Canva', 'posters and posts'], ['Photopea', 'photo editing'], ['Figma', 'screens and apps'], ['CapCut', 'video editing'], ['Notion', 'notes and plans'], ['Bitwarden', 'passwords'], ['Gemini', 'ask anything'], ['OBS Studio', 'screen recording'], ['LibreOffice', 'documents'], ['Blender', '3D models'], ['Audacity', 'sound editing'], ['Trello', 'task boards'], ['Zotero', 'research sources'], ['Excalidraw', 'quick drawings'], ['Tally', 'forms'], ['DeepL', 'translation'], ['Inkscape', 'logos and drawings'], ['Joplin', 'private notes'], ['VirusTotal', 'file checks']].map(([name, job]) => ({ name, job })),
    sections: [
      s('swaps', 'What do you pay for?', '', 'See all swaps', '/free'), s('picks', 'First Picks', 'AI tools to try first. All have a free plan.', 'See all tools', '/tools'),
      s('categories', 'Browse by category', '', 'All categories', '/categories'), s('reels', 'Watch it, then try it', 'Short reels from our Instagram. Each one comes with the links and steps.', 'All reels', '/reels'),
      s('collections', 'What are you up to?', 'Small sets of tools that work well together.', 'All collections', '/collections'), s('surprise', "Can't decide?", 'Let the robot pick a tool for you. You might find something you never knew you needed.', 'Surprise me'),
      s('compare', 'Should you pay for it?', 'Usually not at first. Here is when paying makes sense.', 'See the comparisons', '/compare'), s('agents', 'Give your AI new abilities', 'Connect it to an app, or teach it a job.', 'What are these?', '/agents'),
      s('prompts', 'Copy this. Paste it in.', 'Ready-made prompts for ChatGPT, Gemini or Claude. Change the parts in [brackets].', 'All prompts', '/prompts'), s('articles', 'Good to read', '', 'All articles', '/blog'),
      s('motion', 'Make it move', 'Tap one to play it, then copy the CSS.', 'All curations', '/curations'), s('new', 'Just added', '', 'See everything new', '/new'),
      s('ask', 'Stuck on something?', 'Tell us what you are trying to do. Your problem could be our next guide.'),
    ],
    swapChoices: ['microsoft-word', 'microsoft-excel', 'photoshop', 'premiere-pro', 'acrobat-pro', '1password', 'zoom'].map(swap), agentServers: ['notion', 'microsoft-learn'].map(mcp), agentSkills: [skill('pptx')],
  })
  await g('navigation', {
    header: [['Free swaps', '/free'], ['Tools', '/tools'], ['Paid vs Free', '/compare'], ['Reels', '/reels'], ['AI agents', '/agents'], ['Articles', '/blog']].map(([label, to]) => ({ label, to })),
    phone: [['Home', '/'], ['Tools', '/tools'], ['Reels', '/reels'], ['Menu', '/menu']].map(([label, to]) => ({ label, to })),
    groups: D.menus.map(([name, links]: [string, string[][]], i: number) => ({ name, inMore: i < 4, links: links.map(([label, h, line]) => ({ label, to: `/${h}`, line })) })),
  })
  await g('start-here', {
    steps: [['Ask your first question', 'chatgpt', 'explain-like-new', 'Pick something you never understood and ask about it.'], ['Fix your resume', 'chatgpt', 'resume-summary', 'Use your real experience. Check every line.'], ['Make a poster', 'canva', '', 'Choose a template, change the words, download it.'], ['Study from your own notes', 'gemini-notebook', 'quiz-me', 'Upload one PDF and let it quiz you.'], ['Edit a short video', 'capcut', '', 'Three clips, one song, under 30 seconds.']].map(([title, t, pr, line]) => ({ title, tool: tool(t), prompt: pr ? prompt(pr) : undefined, line })),
    doneTitle: 'You did it!', doneLine: 'You now know more than you did five days ago. Go find your next tool.',
  })
  await g('settings', {
    name: 'FreeFirst', tagline: 'look for free first', description: 'Free AI tools and free swaps for the apps you pay for, in plain words.', footerLine: 'Look for free first. Pay only if you need to.',
    finePrint: 'Verdicts are drafts from public information, not hands-on reviews. Product names belong to their owners.', askUrl: 'https://tally.so/r/dblzLD', askLabel: 'Tell us your problem',
    social: Object.values<any>(D.social).map((x) => ({ network: x.label, url: x.url || undefined })),
  })
})
console.log('Done. Open http://localhost:3001/magic and make your login.')
process.exit(0)
