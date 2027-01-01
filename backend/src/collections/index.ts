import { Users } from '../lib/owner'
import type { CollectionConfig, Field } from 'payload'
import { area, check, day, many, one, pick, row, slug, text, topic, url } from '../fields'
import { blocks } from '../fields/blocks'
import { anyone, loggedIn, published } from '../lib/access'
import { afterChange, afterDelete } from '../lib/updateSite'

type Spec = {
  slug: string; one: string; many: string; group: string; title: string; fields: Field[]
  columns?: string[]; path?: string; help?: string; drafts?: boolean; ordered?: boolean
}
const site = () => process.env.FRONTEND_URL || 'http://localhost:3000'

// Every list on the website is made the same way: same access rules, same drafts, same live update.
const list = (s: Spec): CollectionConfig => {
  const drafts = s.drafts !== false
  return {
    slug: s.slug,
    labels: { singular: s.one, plural: s.many },
    orderable: s.ordered !== false,
    defaultSort: s.ordered !== false ? '_order' : 'id',
    admin: {
      useAsTitle: s.title, group: s.group, description: s.help, defaultColumns: [...(s.columns || [s.title]), ...(drafts ? ['_status'] : [])],
      ...(s.path ? { preview: (doc) => (doc?.slug ? `${site()}${s.path}/${doc.slug}` : null) } : {}),
    },
    access: { read: drafts ? published : anyone, readVersions: loggedIn, create: loggedIn, update: loggedIn, delete: loggedIn },
    versions: drafts ? { drafts: true, maxPerDoc: 10 } : false,
    hooks: { afterChange: [afterChange], afterDelete: [afterDelete] },
    fields: s.fields,
  }
}
const lines = (name: string, label: string, help = 'One per line.') => area(name, { label, help })

export const kinds = [
  ['tools', 'Tools'], ['swaps', 'Free swaps'], ['prompts', 'Prompts'], ['articles', 'Articles'], ['mcp', 'MCP servers'], ['skills', 'Skills'],
  ['videos', 'Launch videos'], ['github', 'GitHub finds'], ['ideas', 'Pictures and fonts'],
].map(([value, label]) => ({ value, label }))

export const collections: CollectionConfig[] = [
  // Tools
  list({
    slug: 'tools', one: 'Tool', many: 'Tools', group: 'Tools', title: 'name', path: '/tools', columns: ['name', 'topic', 'price', 'pick', 'checked'], ordered: false,
    help: 'Add a tool once. It then shows up in search, filters, collections and articles.',
    fields: [
      slug('name'), row(text('name', { width: '50%' }), url('url', { label: 'Official website', width: '50%' })),
      row(topic('tools'), pick('price', ['Free', 'Freemium'], { help: 'Freemium means it has a free plan and a paid one.' }), pick('level', ['Easy', 'Medium', 'Hard'])),
      text('line', { label: 'One line about it' }), area('free', { label: 'What you get for free' }), area('bestFor', { label: 'Who it is for' }), area('verdict', { label: 'FreeFirst verdict' }),
      { name: 'keywords', type: 'text', hasMany: true, admin: { description: 'Words people may search for. Press Enter after each one.' } },
      many('worksWith', 'platforms', { label: 'Works with', optional: true }),
      { ...check('pick', 'First Pick', 'Shows it at the top of the home page.'), admin: { position: 'sidebar' } } as Field,
      { ...check('ai', 'Uses AI'), admin: { position: 'sidebar' } } as Field,
      { ...day('added', { label: 'Added on' }), defaultValue: () => new Date().toISOString(), admin: { position: 'sidebar', date: { pickerAppearance: 'dayOnly' } } } as Field,
      { ...day('checked', { label: 'Free plan checked on', optional: true }), admin: { position: 'sidebar', description: 'Leave empty until you have really checked it.', date: { pickerAppearance: 'dayOnly' } } } as Field,
    ],
  }),
  list({
    slug: 'swaps', one: 'Free swap', many: 'Free swaps', group: 'Tools', title: 'paid', path: '/free', columns: ['paid', 'best', 'topic'],
    help: 'A paid app, and free ones that do the same job.',
    fields: [
      slug('paid'), row(text('paid', { label: 'Paid app' }), text('best', { label: 'Try this first', help: 'Write the name exactly as in the list below.' })),
      row(text('job', { label: 'The job it does' }), topic('swaps')),
      {
        name: 'options', label: 'Free options', type: 'array', minRows: 1, labels: { singular: 'Free option', plural: 'Free options' },
        fields: [row(text('name'), url()), row(text('type', { label: 'Cost' }), text('where', { label: 'Works on' })), area('line', { label: 'What it is' }), area('catch', { label: 'The catch' })],
      },
      { ...day('checked', { label: 'Free plans checked on', optional: true }), admin: { position: 'sidebar', description: 'Change this only when you have looked at every free option on its own website. Empty means no date is shown.', date: { pickerAppearance: 'dayOnly' } } } as Field,
    ],
  }),
  list({
    slug: 'comparisons', one: 'Paid vs Free', many: 'Paid vs Free', group: 'Tools', title: 'title', path: '/compare', columns: ['title', 'verdict', 'price'],
    fields: [
      slug('title'), text('title'), row(one('tool', 'tools'), one('alternative', 'tools', { label: 'Free option to suggest', optional: true })),
      row(text('paidName', { label: 'Name of the paid plan' }), text('price'), pick('verdict', ['Stay Free', 'Pay If…', 'Worth It'])),
      text('priceNote', { label: 'Note about the price' }), text('short', { label: 'One line answer' }),
      { name: 'rows', type: 'array', labels: { singular: 'Row', plural: 'Rows' }, fields: [row(text('feature'), text('free'), text('paid'))] },
      lines('benefits', 'What paying gets you'), area('advice', { label: 'Advice for beginners' }),
      day('checked', { label: 'Price checked on', optional: true }),
    ],
  }),
  list({
    slug: 'categories', one: 'Category', many: 'Categories', group: 'Tools', title: 'name', path: '/categories', columns: ['name', 'line'],
    fields: [
      slug('name'), text('name'), text('line', { label: 'One line about it' }),
      { name: 'groups', type: 'array', labels: { singular: 'Group', plural: 'Groups' }, fields: [text('name'), many('tools', 'tools')] },
    ],
  }),
  list({
    slug: 'sets', one: 'Collection', many: 'Collections', group: 'Tools', title: 'title', path: '/collections', columns: ['title', 'line'], help: 'Small sets of tools for one goal.',
    fields: [slug('title'), text('title'), text('line', { label: 'One line about it' }), many('tools', 'tools'), area('tip')],
  }),
  list({
    slug: 'platforms', one: 'Works with', many: 'Works with', group: 'Tools', title: 'name', path: '/apps', columns: ['name', 'line'], drafts: false, help: 'Apps and devices people already use.',
    fields: [slug('name'), text('name'), text('line', { label: 'One line about it' })],
  }),
  list({
    slug: 'deals', one: 'Deal', many: 'Deals', group: 'Tools', title: 'name', columns: ['name', 'who'],
    fields: [row(text('name'), text('who', { label: 'Who can get it' })), area('line', { label: 'What you get' }), url('url', { optional: true }), text('code', { label: 'Discount code', optional: true }), check('partner', 'We earn from this link', 'Turn this on and the site labels it "Partner".')],
  }),
  // Learn
  list({
    slug: 'prompts', one: 'Prompt', many: 'Prompts', group: 'Learn', title: 'title', columns: ['title', 'topic', 'level'],
    fields: [slug('title'), text('title'), row(topic('prompts'), pick('level', ['Easy', 'Medium', 'Hard'])), area('text', { help: 'Put the parts people should change in [brackets].' })],
  }),
  list({
    slug: 'articles', one: 'Article', many: 'Articles', group: 'Learn', title: 'title', path: '/blog', columns: ['title', 'topic', 'date'], ordered: false,
    fields: [
      slug('title'), text('title'), text('line', { label: 'One line about it' }),
      row(topic('articles'), day('date'), { name: 'mins', label: 'Minutes to read', type: 'number', required: true, min: 1, defaultValue: 3 }),
      { name: 'body', type: 'richText', required: true },
      many('tools', 'tools', { label: 'Compare these tools', help: 'Adds a side by side table at the end.', optional: true }),
      { name: 'links', label: 'Buttons at the end', type: 'array', fields: [row(text('label'), text('to', { help: 'Like /tools or https://' }))] },
      { ...text('cover', { label: 'Cover letter', help: 'One letter or sign for the drawn cover.' }), maxLength: 2, admin: { position: 'sidebar', description: 'One letter or sign for the drawn cover.' } } as Field,
      { name: 'picture', label: 'Cover picture', type: 'upload', relationTo: 'media', admin: { position: 'sidebar', description: 'Optional. Used instead of the letter.' } },
    ],
  }),
  list({
    slug: 'reels', one: 'Reel', many: 'Reels', group: 'Learn', title: 'title', path: '/reels', columns: ['title', 'instagram'],
    fields: [
      slug('title'), text('title'),
      { ...url('instagram', { label: 'Instagram link', optional: true }), admin: { description: 'Paste the link of the reel. Without one, the site calls it a demo.' }, validate: (v: unknown) => !v || /^https:\/\/www\.instagram\.com\/(reel|p)\/[\w-]+/.test(String(v)) || 'Use a link like https://www.instagram.com/reel/...' } as Field,
      pick('cover', ['wow', 'wink', 'think'], { label: 'Mascot face' }), lines('steps', 'Steps'), many('tools', 'tools', { label: 'Tools in this reel' }),
      row(one('prompt', 'prompts', { optional: true }), one('swap', 'swaps', { label: 'Free swap', optional: true })),
    ],
  }),
  list({
    slug: 'courses', one: 'Free course', many: 'Free courses', group: 'Learn', title: 'name', columns: ['name', 'type', 'by'],
    fields: [row(text('name'), pick('type', ['Course', 'Guide', 'Play'])), row(text('by', { label: 'Made by' }), url()), area('line', { label: 'What it is' })],
  }),
  // AI agents
  list({
    slug: 'mcp-servers', one: 'MCP server', many: 'MCP servers', group: 'AI agents', title: 'name', path: '/mcp', columns: ['name', 'topic', 'runs', 'auth'],
    fields: [
      slug('name'), row(text('name'), text('by', { label: 'Made by' })), row(topic('mcp'), pick('runs', ['Online', 'On your computer']), pick('auth', ['Sign in', 'Optional', 'None'], { label: 'Sign-in' })),
      text('line', { label: 'One line about it' }), text('at', { label: 'Address or command', optional: true, help: 'Leave empty if people should follow the official guide instead.' }), url('guide', { label: 'Official setup guide', optional: true, help: 'The page on the maker\'s own website.' }), area('ask', { label: 'Example question' }),
    ],
  }),
  list({
    slug: 'skills', one: 'Skill', many: 'Skills', group: 'AI agents', title: 'name', path: '/skills', columns: ['name', 'topic', 'repo'],
    fields: [
      { ...slug('name'), label: 'Original name', admin: { position: 'sidebar', description: 'The folder name of the skill. It is also the web address.' } } as Field,
      row(text('name'), topic('skills')), row(text('maker', { label: 'Made by', optional: true, help: 'Like Anthropic' }), text('repo', { label: 'GitHub owner/project', help: 'Like anthropics/skills' })), text('folder', { label: 'Folder on GitHub', optional: true, help: 'Like skills/docx. Leave empty for skills/ plus the original name.' }), text('install', { label: 'Install name', optional: true, help: 'Only if it is different from the original name.' }), text('line', { label: 'One line about it' }), area('ask', { label: 'Example question' }),
    ],
  }),
  list({
    slug: 'github', one: 'GitHub find', many: 'GitHub finds', group: 'AI agents', title: 'title', columns: ['title', 'owner', 'topic', 'stars'],
    fields: [text('title'), row(text('owner'), text('repo', { label: 'Project name on GitHub' })), row(topic('github'), { name: 'stars', type: 'number', required: true }), area('line', { label: 'What it is' }), area('bestFor', { label: 'Who it is for' })],
  }),
  list({
    slug: 'device-ai', one: 'AI on your device', many: 'AI on your device', group: 'AI agents', title: 'name', columns: ['name', 'cost'],
    fields: [row(text('name'), url()), text('device', { label: 'You need' }), row(text('cost'), text('internet')), check('beginner', 'Good for beginners')],
  }),
  // Ideas
  list({
    slug: 'motion', one: 'Motion', many: 'Motion', group: 'Ideas', title: 'name', columns: ['name', 'line'],
    fields: [row(text('name'), text('line', { label: 'When to use it' })), row(text('className', { label: 'CSS class', help: 'Must match the class in the CSS.' }), text('letter', { label: 'Letter or text to move' })), { name: 'css', label: 'CSS', type: 'code', required: true, admin: { language: 'css' } }],
  }),
  list({
    slug: 'videos', one: 'Launch video', many: 'Launch videos', group: 'Ideas', title: 'title', columns: ['title', 'by', 'topic'],
    fields: [
      text('title'), row(text('by', { label: 'Company' }), topic('videos')),
      { ...text('youtube', { label: 'YouTube video ID', help: 'The part after watch?v= in the address.' }), validate: (v: unknown) => /^[\w-]{11}$/.test(String(v || '')) || 'This should be 11 letters and numbers' } as Field,
      area('look', { label: 'What to look for' }),
    ],
  }),
  list({
    slug: 'ideas', one: 'Picture or font site', many: 'Pictures and fonts', group: 'Ideas', title: 'name', columns: ['name', 'topic'],
    fields: [row(text('name'), url()), topic('ideas'), area('line', { label: 'What it is' })],
  }),
  // Site
  list({
    slug: 'pages', one: 'Page', many: 'Pages', group: 'Site', title: 'title', path: '', columns: ['title', 'slug'],
    help: 'The title and text of every page. Make a new one here and it gets its own address.',
    fields: [
      slug('title'), text('title'), area('line', { label: 'Line under the title', optional: true }), pick('mood', ['none', 'wow', 'wink', 'think'], { label: 'Mascot face by the title' }),
      { name: 'layout', label: 'Content', type: 'blocks', blocks, admin: { description: 'Add blocks and drag them into order.' } },
      { ...check('hide', 'Hide from Google', 'For pages that are not finished. People can still open them.'), admin: { position: 'sidebar', description: 'For pages that are not finished. People can still open them.' } } as Field,
    ],
  }),
  list({
    slug: 'topics', one: 'Topic', many: 'Topics', group: 'Site', title: 'name', columns: ['name', 'kind', 'line'], drafts: false, help: 'The groups people filter by. Each one belongs to one list.',
    fields: [text('name'), { name: 'kind', label: 'Used in', type: 'select', required: true, options: kinds }, text('line', { label: 'One line about it', optional: true })],
  }),
  {
    slug: 'media', labels: { singular: 'Picture', plural: 'Pictures' }, admin: { group: 'Site' },
    access: { read: anyone, create: loggedIn, update: loggedIn, delete: loggedIn }, hooks: { afterChange: [afterChange], afterDelete: [afterDelete] },
    upload: { staticDir: 'media', mimeTypes: ['image/png', 'image/jpeg', 'image/webp', 'image/gif', 'image/avif'], resizeOptions: { width: 1600, withoutEnlargement: true }, formatOptions: { format: 'webp', options: { quality: 82 } } },
    fields: [text('alt', { label: 'Describe the picture', help: 'For people who cannot see it.' })],
  },
  {
    slug: 'messages', labels: { singular: 'Message', plural: 'Messages' },
    admin: { group: 'Inbox', useAsTitle: 'subject', defaultColumns: ['subject', 'kind', 'done', 'createdAt'], description: 'What people send through the forms on the website.' }, defaultSort: '-createdAt',
    access: {
      read: loggedIn, update: loggedIn, delete: loggedIn,
      // Only the website itself may add messages
      create: ({ req }) => Boolean(req.user) || Boolean(process.env.SITE_SECRET && req.headers.get('x-site-secret') === process.env.SITE_SECRET),
    },
    fields: [
      row(text('subject'), pick('kind', ['Submit a tool', 'Feedback', 'Report a mistake'])), area('message', { optional: true }),
      row(text('link', { optional: true }), { name: 'email', type: 'email' }), check('mine', 'They made this tool'), { ...check('done', 'Done'), admin: { position: 'sidebar' } } as Field,
    ],
  },
  Users,
]
