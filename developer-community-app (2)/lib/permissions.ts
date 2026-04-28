export type Permission =
  | "read_posts"
  | "create_posts"
  | "edit_posts"
  | "delete_posts"
  | "moderate_posts"
  | "read_comments"
  | "create_comments"
  | "edit_comments"
  | "delete_comments"
  | "moderate_comments"
  | "manage_users"
  | "ban_users"
  | "manage_roles"
  | "manage_community"
  | "view_analytics"
  | "manage_integrations"
  | "manage_settings"
  | "create_events"
  | "manage_events"
  | "upload_files"
  | "manage_files"
  | "create_polls"
  | "manage_polls"
  | "access_api"
  | "export_data"

export interface Role {
  id: string
  name: string
  description: string
  color: string
  permissions: Permission[]
  isDefault: boolean
  priority: number
  createdAt: Date
  updatedAt: Date
}

export interface RoleAssignment {
  userId: string
  roleId: string
  assignedBy: string
  assignedAt: Date
}

export const permissions: Permission[] = [
  "read_posts",
  "create_posts",
  "edit_posts",
  "delete_posts",
  "moderate_posts",
  "read_comments",
  "create_comments",
  "edit_comments",
  "delete_comments",
  "moderate_comments",
  "manage_users",
  "ban_users",
  "manage_roles",
  "manage_community",
  "view_analytics",
  "manage_integrations",
  "manage_settings",
  "create_events",
  "manage_events",
  "upload_files",
  "manage_files",
  "create_polls",
  "manage_polls",
  "access_api",
  "export_data",
]

export const defaultRoles: Role[] = [
  {
    id: "admin",
    name: "Admin",
    description: "Full access to all community features and settings",
    color: "#dc2626",
    permissions: permissions,
    isDefault: false,
    priority: 100,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: "moderator",
    name: "Moderator",
    description: "Can moderate content and manage users",
    color: "#ea580c",
    permissions: [
      "read_posts",
      "create_posts",
      "edit_posts",
      "moderate_posts",
      "read_comments",
      "create_comments",
      "edit_comments",
      "moderate_comments",
      "ban_users",
      "create_events",
      "upload_files",
      "create_polls",
    ],
    isDefault: false,
    priority: 50,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: "member",
    name: "Member",
    description: "Standard community member with basic permissions",
    color: "#3b82f6",
    permissions: ["read_posts", "create_posts", "read_comments", "create_comments", "upload_files"],
    isDefault: true,
    priority: 10,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
]

export function hasPermission(userRoles: Role[], permission: Permission): boolean {
  return userRoles.some((role) => role.permissions.includes(permission))
}

export function getUserHighestRole(userRoles: Role[]): Role | null {
  if (userRoles.length === 0) return null
  return userRoles.reduce((highest, current) => (current.priority > highest.priority ? current : highest))
}

export function canPerformAction(userRoles: Role[], requiredPermissions: Permission[]): boolean {
  return requiredPermissions.every((permission) => hasPermission(userRoles, permission))
}
