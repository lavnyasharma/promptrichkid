import 'server-only'
import { createHash, timingSafeEqual } from 'node:crypto'
const hash = (s: string) => createHash('sha256').update(s).digest()
export const fromCms = (given: string | null) => Boolean(process.env.SITE_SECRET && given && timingSafeEqual(hash(given), hash(process.env.SITE_SECRET)))
