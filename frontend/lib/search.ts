import type { SwapCard, ToolCard } from './types'
// Small word search. It runs in the browser, so results appear while you type.
const stop = ['make', 'want', 'the', 'for', 'my', 'to', 'an', 'need', 'with', 'help', 'free', 'alternative', 'instead', 'of', 'app', 'tool']
const words = (q: string) => q.toLowerCase().split(/\W+/).filter((x) => x.length > 1 && !stop.includes(x))
const has = (s: string, x: string) => s.toLowerCase().split(/\W+/).some((y) => y.startsWith(x))
function rank<T>(list: T[], q: string, score: (x: T, w: string[]) => number): T[] {
  const w = words(q)
  if (!w.length) return []
  return list.map((x) => [x, score(x, w)] as const).filter((x) => x[1]).sort((a, b) => b[1] - a[1]).filter((x, _, a) => x[1] * 2 >= a[0][1]).map((x) => x[0])
}
export const findTools = (tools: ToolCard[], q: string) => rank(tools, q, (t, w) => w.reduce((s, x) => s + (has(t.name, x) ? 5 : 0) + (t.keywords.some((k) => k.startsWith(x) || (x.length > 3 && x.startsWith(k))) ? 3 : 0) + (x.length > 3 && (t.line + t.category).toLowerCase().includes(x) ? 1 : 0), 0))
export const findIn = <T,>(list: T[], keys: (keyof T)[], q: string) => rank(list, q, (o, w) => w.reduce((s, x) => s + keys.reduce((n, k, i) => n + (has(String(o[k] ?? ''), x) ? keys.length - i : 0), 0), 0))
export const findSwaps = (swaps: SwapCard[], q: string) => findIn(swaps, ['paid', 'job', 'names'], q)
