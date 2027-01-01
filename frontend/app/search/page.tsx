import { Suspense } from 'react'
import { SearchPage } from '@/components/finder'
export const metadata = { title: 'Search', robots: { index: false } }
export default function Page() { return <Suspense><SearchPage /></Suspense> }
