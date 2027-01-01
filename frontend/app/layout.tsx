import type { Metadata, Viewport } from 'next'
import { Figtree, Gabarito } from 'next/font/google'
import type { ReactNode } from 'react'
import { Toast } from '@/components/actions'
import { Header, PhoneMenu } from '@/components/chrome'
import { CookieButton, CookieChoice } from '@/components/google'
import { Socials, To } from '@/components/ui'
import { getSite } from '@/lib/content'
import './globals.css'

const gabarito = Gabarito({ subsets: ['latin'], weight: ['500', '700', '900'], variable: '--gabarito' })
const figtree = Figtree({ subsets: ['latin'], weight: ['400', '500', '600', '700'], variable: '--figtree' })
export async function generateMetadata(): Promise<Metadata> {
  const { settings: s } = await getSite()
  return {
    metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
    title: { default: `${s.name}: ${s.tagline}`, template: `%s | ${s.name}` }, description: s.description,
    ...(process.env.HIDE_FROM_SEARCH ? { robots: { index: false, follow: false } } : {}), // Set while the site is on a test address
    icons: { icon: [{ url: '/brand/favicon.svg', type: 'image/svg+xml' }, { url: '/brand/favicon.ico' }], apple: '/brand/apple-touch-icon.png' },
    openGraph: { siteName: s.name, type: 'website', images: ['/brand/share.png'] }, twitter: { card: 'summary_large_image' },
    ...(s.google.ads ? { other: { 'google-adsense-account': `ca-${s.google.ads}` } } : {}), // How AdSense checks that the site is ours
  }
}
export const viewport: Viewport = { themeColor: '#FAF9F6', viewportFit: 'cover' }

export default async function Layout({ children }: { children: ReactNode }) {
  const { nav, settings, moves } = await getSite()
  return <html lang="en" data-scroll-behavior="smooth" className={`${gabarito.variable} ${figtree.variable}`}><body>
    {/* Motion samples are written in the CMS. "<" is removed so they can only ever be CSS. */}
    <style dangerouslySetInnerHTML={{ __html: moves.map((m) => m.css).join('\n').replaceAll('<', '') }} />
    <a className="skip" href="#view">Skip to content</a>
    <Header links={nav.header} more={nav.groups.filter((g) => g.inMore)} />
    <main id="view" tabIndex={-1}>{children}</main>
    <footer className="foot"><div className="wrap"><div className="foot-top">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <div className="foot-brand"><img src="/brand/logo-dark.svg" alt={settings.name} height={48} /><p>{settings.footerLine}</p><div className="social"><Socials items={settings.social} /></div></div>
      <div className="foot-links">{nav.groups.map((g) => <div key={g.name}><b>{g.name}</b>{g.links.map((l) => <To key={l.to} to={l.to}>{l.label}</To>)}</div>)}</div>
    </div><p className="fine">{settings.finePrint}{(settings.google.analytics || settings.google.ads) && <> <CookieButton /></>}</p></div></footer>
    <PhoneMenu links={nav.phone} /><Toast /><CookieChoice ids={settings.google} />
    {/* Counts visits without cookies. Off until its token is in the CMS. */}
    {settings.counter && <script type="module" src="https://static.cloudflareinsights.com/beacon.min.js" data-cf-beacon={JSON.stringify({ token: settings.counter })} />}
  </body></html>
}
