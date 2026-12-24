/**
 * Who may do what. This only decides which buttons show; the database enforces the same rules
 * (supabase/schema.sql), so change both together. See docs/MEMBER_LOGIN.md.
 */
export type Role = 'editor' | 'admin'
export type Permission = 'content:write' | 'content:delete'

const GRANTS: Record<Role, Permission[]> = {
  editor: ['content:write'],
  admin: ['content:write', 'content:delete'],
}

export const can = (role: Role, permission: Permission) => GRANTS[role].includes(permission)
export const isRole = (value: unknown): value is Role => typeof value === 'string' && value in GRANTS
