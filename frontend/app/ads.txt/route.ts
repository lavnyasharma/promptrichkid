// Tells ad buyers that Google may sell ads on this site. It fills itself in from the CMS.
import { getSite } from '@/lib/content'
export async function GET() {
  const { ads } = (await getSite()).settings.google
  return ads ? new Response(`google.com, ${ads}, DIRECT, f08c47fec0942fa0\n`, { headers: { 'content-type': 'text/plain; charset=utf-8' } }) : new Response('Not found', { status: 404 })
}
