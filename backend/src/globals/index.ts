import type { Field, GlobalConfig } from 'payload'
import { area, check, many, one, row, text, to } from '../fields'
import { homeSections } from '../fields/blocks'
import { anyone, loggedIn } from '../lib/access'
import { afterGlobalChange } from '../lib/updateSite'

const single = (slug: string, label: string, description: string, fields: Field[]): GlobalConfig => ({
  slug, label, admin: { group: 'Site', description }, access: { read: anyone, update: loggedIn }, hooks: { afterChange: [afterGlobalChange] }, fields,
})
const menu: Field[] = [row(text('label'), to()), text('line', { label: 'One line about it', optional: true })]

export const globals: GlobalConfig[] = [
  single('home', 'Home page', 'The top of the home page, and the order of its sections.', [
    {
      type: 'collapsible', label: 'Top of the page', fields: [
        text('heading'), text('searchHint', { label: 'Words in the search box' }),
        { name: 'play', label: 'Tools to play with', type: 'array', maxRows: 20, admin: { description: 'The 3D shapes people can throw. Phones show the first nine.' }, fields: [row(text('name'), text('job', { label: 'What it does' }))] },
      ],
    },
    {
      name: 'sections', type: 'array', labels: { singular: 'Section', plural: 'Sections' }, admin: { description: 'Drag to change the order. Untick to hide one.' },
      fields: [
        row({ name: 'type', type: 'select', required: true, options: homeSections }, check('show', 'Show on the site')),
        text('title'), area('line', { label: 'Text', optional: true }), row(text('linkLabel', { label: 'Link text', optional: true }), to('linkTo', { optional: true })),
      ],
    },
    many('swapChoices', 'swaps', { label: 'Apps in "What do you pay for?"' }), many('agentServers', 'mcp-servers', { label: 'MCP servers to show' }), many('agentSkills', 'skills', { label: 'Skills to show' }),
  ]),
  single('navigation', 'Menus', 'The links at the top, the bottom and on phones.', [
    { name: 'header', label: 'Top menu', type: 'array', maxRows: 7, fields: [row(text('label'), to())] },
    { name: 'phone', label: 'Phone menu', type: 'array', maxRows: 4, fields: [row(text('label'), to())] },
    { name: 'groups', label: 'Groups', type: 'array', admin: { description: 'Used in More, the footer and the Menu page.' }, fields: [text('name'), check('inMore', 'Also show under More'), { name: 'links', type: 'array', fields: menu }] },
  ]),
  single('start-here', 'Start here steps', 'The small daily steps for beginners.', [
    { name: 'steps', type: 'array', fields: [text('title'), area('line', { label: 'What to do' }), row(one('tool', 'tools'), one('prompt', 'prompts', { optional: true }))] },
    text('doneTitle', { label: 'Title when finished' }), area('doneLine', { label: 'Text when finished' }),
  ]),
  single('settings', 'Site settings', 'Name, links and small print.', [
    row(text('name'), text('tagline')), area('description', { label: 'Description for Google and shared links' }), text('footerLine', { label: 'Line under the logo in the footer' }), area('finePrint', { label: 'Small print' }),
    row(text('askUrl', { label: 'Problem form link' }), text('askLabel', { label: 'Problem form button' })),
    row(
      { ...text('analyticsId', { label: 'Google Analytics ID', optional: true, help: 'Looks like G-ABC1234567. Empty means off.' }), validate: (v: unknown) => !v || /^G-[A-Z0-9]{6,14}$/.test(String(v)) || 'It should look like G-ABC1234567' } as Field,
      { ...text('adsId', { label: 'AdSense publisher ID', optional: true, help: 'Looks like pub-1234567890123456. Empty means off.' }), validate: (v: unknown) => !v || /^pub-\d{16}$/.test(String(v)) || 'It should look like pub-1234567890123456' } as Field,
      { ...text('adSlot', { label: 'AdSense ad unit number', optional: true, help: 'Make one display ad in AdSense and paste its number. Ads show only when this is filled in.' }), validate: (v: unknown) => !v || /^\d{8,12}$/.test(String(v)) || 'Numbers only' } as Field,
    ),
    { ...text('counterToken', { label: 'Cloudflare visit counter token', optional: true, help: 'Counts visits without cookies, also for people who say no to Google. Empty means off.' }), validate: (v: unknown) => !v || /^[a-f0-9]{32}$/.test(String(v)) || 'It should be 32 letters and numbers' } as Field,
    check('showInstagram', 'Show reels and Instagram', 'Off hides the Reels pages, menu links and Instagram buttons. Nothing is deleted. The small footer icon stays.'),
    { name: 'social', type: 'array', fields: [row({ name: 'network', type: 'select', required: true, options: ['Instagram', 'YouTube', 'TikTok', 'X', 'LinkedIn'] }, text('url', { label: 'Link', optional: true, help: 'Leave empty to hide the icon.' }))] },
  ]),
]
