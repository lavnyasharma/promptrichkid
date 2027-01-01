// Copies what the two apps need out of brand/. Change a logo in brand/, and both apps pick it up.
import { cpSync, mkdirSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
const root = fileURLToPath(new URL('..', import.meta.url))
const files = {
  '1-full-logo/freefirst-full-light-theme.svg': 'logo.svg',
  '1-full-logo/freefirst-full-dark-theme.svg': 'logo-dark.svg',
  '2-short-logo/freefirst-short-light-theme.svg': 'icon.svg',
  '2-short-logo/freefirst-short-dark-theme.svg': 'icon-dark.svg',
  '6-favicon/favicon.svg': 'favicon.svg',
  '6-favicon/favicon.ico': 'favicon.ico',
  '6-favicon/apple-touch-icon.png': 'apple-touch-icon.png',
  '6-favicon/app-icon-192.png': 'app-icon-192.png',
  '6-favicon/app-icon-512.png': 'app-icon-512.png',
  '7-social/link-preview-1200x630.png': 'share.png',
  '8-mascot': 'mascot',
}
// Each app copies only its own, so they never write the same file at once
const apps = ['frontend', 'backend'].filter((a) => !process.argv[2] || a === process.argv[2])
for (const app of apps) {
  const to = `${root}/${app}/public/brand`
  mkdirSync(to, { recursive: true })
  for (const [from, name] of Object.entries(files)) cpSync(`${root}/brand/${from}`, `${to}/${name}`, { recursive: true })
}
console.log(`Brand files copied to ${apps.join(' and ')}`)
