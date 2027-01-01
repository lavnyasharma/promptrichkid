import { postgresAdapter } from '@payloadcms/db-postgres'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { s3Storage } from '@payloadcms/storage-s3'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { buildConfig } from 'payload'
import sharp from 'sharp'
import { collections } from './collections'
import { globals } from './globals'

const dir = path.dirname(fileURLToPath(import.meta.url))
const env = process.env
if (!env.DATABASE_URL || !env.PAYLOAD_SECRET) throw new Error('DATABASE_URL and PAYLOAD_SECRET are missing. Run "pnpm run setup" in the main folder.')

export default buildConfig({
  serverURL: env.BACKEND_URL || '',
  secret: env.PAYLOAD_SECRET,
  routes: { admin: '/magic' },
  db: postgresAdapter({ pool: { connectionString: env.DATABASE_URL, max: 5 }, migrationDir: path.resolve(dir, 'migrations') }),
  editor: lexicalEditor(),
  sharp,
  collections,
  globals,
  csrf: [env.BACKEND_URL || ''].filter(Boolean),
  graphQL: { disable: true },
  telemetry: false,
  typescript: { outputFile: path.resolve(dir, 'payload-types.ts') },
  admin: {
    user: 'users',
    importMap: { baseDir: dir },
    meta: { titleSuffix: ' | FreeFirst', icons: [{ url: '/brand/favicon.svg', type: 'image/svg+xml' }] },
    components: { graphics: { Logo: '/components/Brand#Logo', Icon: '/components/Brand#Icon' }, beforeDashboard: ['/components/Brand#Hello'] },
  },
  plugins: [
    // Online, pictures go to S3-style storage. On your own computer they go to backend/media.
    s3Storage({
      enabled: Boolean(env.S3_BUCKET),
      collections: { media: true },
      bucket: env.S3_BUCKET || '',
      config: { endpoint: env.S3_ENDPOINT, region: env.S3_REGION || 'auto', forcePathStyle: true, credentials: { accessKeyId: env.S3_KEY || '', secretAccessKey: env.S3_SECRET || '' } },
    }),
  ],
})
