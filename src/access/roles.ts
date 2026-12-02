import type { Access, FieldAccess } from 'payload'

export type Role = 'admin' | 'editor' | 'lecturer'

type MaybeUser = { id?: number | string; role?: Role | null } | null | undefined

export const hasRole = (user: MaybeUser, ...roles: Role[]): boolean =>
  Boolean(user?.role && roles.includes(user.role))

export const anyone: Access = () => true

export const isAdmin: Access = ({ req }) => hasRole(req.user, 'admin')

/** Admin atau editor (staf KK). */
export const isStaff: Access = ({ req }) => hasRole(req.user, 'admin', 'editor')

export const isAdminOrSelf: Access = ({ req }) => {
  if (hasRole(req.user, 'admin')) return true
  if (req.user) return { id: { equals: req.user.id } }
  return false
}

export const isAdminField: FieldAccess = ({ req }) => hasRole(req.user, 'admin')
