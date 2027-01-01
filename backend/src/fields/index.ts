import type { Field, TextField } from 'payload'

type Opts = { label?: string; help?: string; optional?: boolean; width?: string }
const base = (name: string, { label, help, optional, width }: Opts = {}) => ({
  name, ...(label ? { label } : {}), required: !optional, admin: { ...(help ? { description: help } : {}), ...(width ? { width } : {}) },
})
export const text = (name: string, o?: Opts) => ({ type: 'text', ...base(name, o) }) as Field
export const area = (name: string, o?: Opts) => ({ type: 'textarea', ...base(name, o) }) as Field
export const check = (name: string, label: string, help?: string) => ({ type: 'checkbox', name, label, defaultValue: false, admin: { description: help } }) as Field
export const day = (name: string, o?: Opts) => {
  const b = base(name, o)
  return { type: 'date', ...b, admin: { ...b.admin, date: { pickerAppearance: 'dayOnly', displayFormat: 'd MMM yyyy' } } } as Field
}
export const pick = (name: string, options: string[], o?: Opts) => ({ type: 'select', ...base(name, o), options, defaultValue: o?.optional ? undefined : options[0] }) as Field
export const many = (name: string, to: string, o?: Opts) => ({ type: 'relationship', relationTo: to, hasMany: true, ...base(name, o) }) as Field
export const one = (name: string, to: string, o?: Opts) => ({ type: 'relationship', relationTo: to, ...base(name, o) }) as Field
export const row = (...fields: Field[]) => ({ type: 'row', fields }) as Field
export const url = (name = 'url', o: Opts = {}) => ({
  ...text(name, { label: 'Link', ...o }),
  validate: (v: unknown) => (!v ? (o.optional ? true : 'Add a link') : /^https?:\/\/[^\s]+$/.test(String(v)) ? true : 'Start with https://'),
}) as Field
// A link inside the site (/tools) or outside it (https://...)
export const to = (name = 'to', o: Opts = {}) => ({
  ...text(name, { label: 'Goes to', help: 'A page on this site, like /tools, or a full https:// link', ...o }),
  validate: (v: unknown) => (!v ? (o.optional ? true : 'Add a link') : /^(\/(?!\/)|https:\/\/|mailto:)[^\s]*$/.test(String(v)) ? true : 'Start with / or https://'),
}) as Field
// Topics are the groups used by filters. Each list has its own.
export const topic = (kind: string) => ({
  ...one('topic', 'topics', { help: 'Used by the filters. You can add a new one here.' }),
  filterOptions: { kind: { equals: kind } },
}) as Field
// The web address. It fills itself in from the name.
export const slug = (from: string): TextField => ({
  type: 'text', name: 'slug', label: 'Web address', unique: true, index: true,
  admin: { position: 'sidebar', description: 'Fills itself in. Changing it later breaks old links.' },
  hooks: {
    beforeValidate: [({ value, data }) => String(value || data?.[from] || '').toLowerCase().normalize('NFKD').replace(/[^\w\s-]/g, '').trim().replace(/[\s_]+/g, '-').replace(/-+/g, '-') || undefined],
  },
})
