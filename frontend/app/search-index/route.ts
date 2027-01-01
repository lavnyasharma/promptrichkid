// Everything search needs, in one small file that is saved until the CMS changes
import { getSearchIndex } from '@/lib/content'
export const dynamic = 'force-static'
export const GET = async () => Response.json(await getSearchIndex())
