import type { Block, Field } from 'payload'
import { area, check, many, one, pick, text, to } from './index'

const rich = 'You can write **bold** and [a link](/tools).'
const list = (name: string, label: string) => area(name, { label, help: `One point per line. ${rich}`, optional: true })
const buttons: Field = { name: 'buttons', type: 'array', labels: { singular: 'Button', plural: 'Buttons' }, fields: [text('label'), to(), check('light', 'Light style')] }

// Pages are built from these blocks. Drag them into any order.
export const blocks: Block[] = [
  { slug: 'text', labels: { singular: 'Text', plural: 'Text' }, fields: [text('heading', { optional: true }), area('body', { help: rich })] },
  {
    slug: 'columns', labels: { singular: 'Two columns', plural: 'Two columns' },
    fields: [{ name: 'columns', type: 'array', minRows: 1, maxRows: 4, fields: [text('heading'), area('body', { label: 'Text', optional: true, help: rich }), list('points', 'Points')] }],
  },
  { slug: 'note', labels: { singular: 'Note box', plural: 'Note boxes' }, fields: [area('body', { help: rich })] },
  { slug: 'badge', labels: { singular: 'Badge', plural: 'Badges' }, fields: [text('label')] },
  { slug: 'buttons', labels: { singular: 'Buttons', plural: 'Buttons' }, fields: [buttons] },
  {
    slug: 'mascot', labels: { singular: 'Mascot with text', plural: 'Mascot with text' },
    fields: [text('heading'), area('body', { help: rich }), { ...buttons }],
  },
  { slug: 'countdown', labels: { singular: 'Countdown', plural: 'Countdowns' }, fields: [{ name: 'date', type: 'date', required: true }, text('before', { help: 'Shown until that day. Write {days} where the number goes.' }), text('after', { help: 'Shown from that day on.' })] },
  { slug: 'swaps', labels: { singular: 'Free swaps', plural: 'Free swaps' }, fields: [text('heading', { optional: true }), many('items', 'swaps')] },
  { slug: 'articles', labels: { singular: 'Articles', plural: 'Articles' }, fields: [text('heading', { optional: true }), text('line', { optional: true }), many('items', 'articles')] },
  {
    slug: 'agents', labels: { singular: 'MCP servers and skills', plural: 'MCP servers and skills' },
    fields: [area('serversText'), many('servers', 'mcp-servers'), area('skillsText'), many('skills', 'skills')],
  },
  { slug: 'form', labels: { singular: 'Form', plural: 'Forms' }, fields: [pick('kind', ['Submit a tool', 'Feedback', 'Report a mistake'])] },
  { slug: 'sampleListing', labels: { singular: 'Example sponsored listing', plural: 'Example sponsored listings' }, fields: [text('name'), area('body')] },
  { slug: 'list', labels: { singular: "This page's own list", plural: "This page's own list" }, fields: [{ name: 'info', type: 'ui', admin: { components: { Field: '/components/ListInfo#ListInfo' } } }] },
]
export const homeSections = [
  ['swaps', 'What do you pay for?'], ['picks', 'First Picks'], ['categories', 'Categories'], ['reels', 'Reels'], ['collections', 'Collections'],
  ['surprise', 'Surprise me'], ['compare', 'Should you pay?'], ['agents', 'MCP servers and skills'], ['prompts', 'Prompts'], ['articles', 'Articles'],
  ['motion', 'Motion'], ['new', 'Just added'], ['ask', 'Tell us your problem'],
].map(([value, label]) => ({ value, label }))
export { one }
