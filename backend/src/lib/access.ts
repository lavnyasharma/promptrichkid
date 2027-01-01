import type { Access } from 'payload'
import { isOwner } from './owner'
export const loggedIn: Access = ({ req }) => isOwner(req)
export const anyone: Access = () => true
// Visitors see published entries only. Drafts need a login.
export const published: Access = ({ req }) => (isOwner(req) ? true : { _status: { equals: 'published' } })
