import type { Metadata } from 'next'
import { getSite } from './content'
export const meta = (title: string, description: string, path: string): Metadata => ({ title, description, alternates: { canonical: path }, openGraph: { title, description, url: path, images: ['/brand/share.png'] } })
export const pageMeta = async (slug: string) => { const s = await getSite(), p = s.page(slug); return { ...meta(p.title, p.line || `${p.title} on ${s.settings.name}. ${s.settings.description}`, `/${slug}`), ...(p.hide ? { robots: { index: false } } : {}) } }
