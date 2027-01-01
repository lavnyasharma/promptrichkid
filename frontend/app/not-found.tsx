import Link from 'next/link'
import { HomeSearch } from '@/components/lists'
import { Face } from '@/components/ui'
export const metadata = { title: 'Page not found' }
export default function NotFound() {
  return <div className="wrap inner empty"><Face mood="think" /><h1>Page not found</h1><p className="muted">It may have moved. Try a search instead.</p><HomeSearch hint="What do you want to do today?" /><Link className="btn" href="/">Go home</Link></div>
}
