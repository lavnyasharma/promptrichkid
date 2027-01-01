import { fileURLToPath } from 'node:url'
const root = fileURLToPath(new URL('..', import.meta.url))
const cms = new URL(process.env.BACKEND_URL || 'http://localhost:3001')
const local = ['localhost', '127.0.0.1'].includes(cms.hostname)
export default {
  outputFileTracingRoot: root,
  turbopack: { root },
  poweredByHeader: false,
  images: {
    remotePatterns: [{ protocol: cms.protocol.replace(':', ''), hostname: cms.hostname, port: cms.port, pathname: '/api/media/file/**' }],
    dangerouslyAllowLocalIP: local,
  },
  async headers() {
    return [{ source: '/:path*', headers: [{ key: 'X-Content-Type-Options', value: 'nosniff' }, { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' }, { key: 'X-Frame-Options', value: 'SAMEORIGIN' }, { key: 'Strict-Transport-Security', value: 'max-age=31536000' }, { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' }] }]
  },
}
