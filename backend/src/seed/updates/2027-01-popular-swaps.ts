// Puts the apps most people pay for first in the home page picker. Only changes the list if nobody has edited it in the CMS.
//   pnpm --filter backend exec payload run src/seed/updates/2027-01-popular-swaps.ts
import { getPayload } from 'payload'
import config from '../../payload.config'

/* eslint-disable @typescript-eslint/no-explicit-any */
const before = ['microsoft-word', 'microsoft-excel', 'photoshop', 'premiere-pro', 'acrobat-pro', '1password', 'zoom']
const after = ['canva', 'spotify-premium', 'chatgpt', 'photoshop', 'netflix', 'microsoft-word', 'capcut']
const payload = await getPayload({ config })
const home: any = await payload.findGlobal({ slug: 'home', depth: 1 }), now = home.swapChoices.map((x: any) => x.slug)
if (now.join() === before.join()) {
  const found = (await payload.find({ collection: 'swaps', where: { slug: { in: after } }, depth: 0, limit: 20 })).docs as any[]
  const ids = after.map((slug) => found.find((x) => x.slug === slug)?.id)
  if (ids.some((id) => !id)) throw new Error('One of the swap pages is missing')
  await payload.updateGlobal({ slug: 'home', context: { quiet: true }, data: { swapChoices: ids } } as any)
  console.log('picker list changed')
} else console.log('picker list left alone:', now.join(', '))
// Wait for the save to finish, or the website keeps the old list
await new Promise((done) => setTimeout(done, 3000))
await fetch(`${process.env.FRONTEND_URL}/api/revalidate`, { method: 'POST', headers: { 'content-type': 'application/json', 'x-site-secret': process.env.SITE_SECRET || '' }, body: JSON.stringify({ tag: 'home' }) }).then((r) => console.log('site refresh', r.status)).catch(() => console.log('The website is not running, so it will update later.'))
process.exit(0)
