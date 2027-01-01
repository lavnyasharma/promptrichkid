export const longDate = (d: string) => new Date(`${d.slice(0, 10)}T12:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })
export const plural = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`
export const groupBy = <T,>(list: T[], key: (x: T) => string) => { const m = new Map<string, T[]>(); list.forEach((x) => { const k = key(x); m.set(k, [...(m.get(k) || []), x]) }); return [...m] }
export const outside = (to: string) => /^https?:\/\//.test(to)
