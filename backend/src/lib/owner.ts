import { APIError, type CollectionConfig, type PayloadRequest } from 'payload'

// The CMS has one owner. The email is set in .env, never in the code.
const owner = (process.env.ADMIN_EMAIL || '').trim().toLowerCase()
const isOwnerEmail = (email: unknown) => Boolean(owner) && typeof email === 'string' && email.trim().toLowerCase() === owner
export const isOwner = (req: PayloadRequest) => req.user?.collection === 'users' && isOwnerEmail(req.user.email)
// True only when the CMS runs on your own computer
const atHome = ['localhost', '127.0.0.1'].includes(new URL(process.env.BACKEND_URL || 'https://online').hostname)
const no = (text: string) => new APIError(text, 403, null, true)

export const Users: CollectionConfig = {
  slug: 'users',
  labels: { singular: 'Login', plural: 'Login' },
  auth: { maxLoginAttempts: 5, lockTime: 15 * 60 * 1000, tokenExpiration: 8 * 60 * 60, cookies: { sameSite: 'Strict', secure: !atHome } },
  admin: { group: 'Site', useAsTitle: 'email', description: 'Only the owner can have a login.' },
  access: { admin: ({ req }) => isOwner(req), read: ({ req }) => isOwner(req), update: ({ req }) => isOwner(req), unlock: ({ req }) => isOwner(req), create: () => false, delete: () => false },
  hooks: {
    beforeOperation: [({ args, operation }) => {
      const password = (args as { data?: { password?: unknown } }).data?.password
      // Online, nobody can make the first login or ask for a reset. Both are done from your own computer.
      if (!atHome && ['create', 'forgotPassword', 'resetPassword'].includes(operation)) throw no('Not allowed.')
      if (operation !== 'login' && typeof password === 'string' && password.length < 10) throw new APIError('Use at least 10 characters for the password.', 400, null, true)
      return args
    }],
    beforeValidate: [({ data, operation }) => {
      if ((operation === 'create' || data?.email !== undefined) && !isOwnerEmail(data?.email)) throw no('This email cannot have a login here.')
      return data
    }],
    beforeLogin: [({ user }) => {
      if (!isOwnerEmail(user.email)) throw no('Not allowed.')
      return user
    }],
  },
  fields: [{ name: 'name', type: 'text' }],
}
