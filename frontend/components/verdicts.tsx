import Link from 'next/link'
import type { Comparison } from '@/lib/types'
export const Verdicts = ({ items }: { items: Comparison[] }) => <ul>{items.map((c) => <li key={c.slug}><h3><Link href={`/compare/${c.slug}`}>{c.title}</Link></h3><span className="stamp">{c.verdict}</span><p>{c.short}<br />{c.price} in the US. Check before you buy.</p></li>)}</ul>
