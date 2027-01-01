import type { MetadataRoute } from 'next'
import { siteUrl } from '@/lib/seo'

// AI search, assistants and training crawlers, named so it is clear they are welcome.
// A named crawler ignores the "*" rules, so both groups use the same ones.
const ai = [
  'GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'ClaudeBot', 'Claude-SearchBot', 'Claude-User', 'PerplexityBot', 'Perplexity-User',
  'Google-Extended', 'Applebot', 'Applebot-Extended', 'Amazonbot', 'DuckAssistBot', 'MistralAI-User', 'Meta-ExternalAgent', 'Meta-ExternalFetcher',
  'cohere-ai', 'CCBot', 'Bytespider', 'YouBot',
]
const rules = { allow: '/', disallow: ['/api/', '/search', '/backpack'] }
export default function robots(): MetadataRoute.Robots {
  return { rules: [{ userAgent: '*', ...rules }, { userAgent: ai, ...rules }], sitemap: `${siteUrl}/sitemap.xml` }
}
