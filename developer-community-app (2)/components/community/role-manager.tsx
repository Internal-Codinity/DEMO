"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Plus, Edit, Trash2, Users, Shield, Crown, UserCheck } from "lucide-react"
import { type Permission, type Role, type RoleAssignment, permissions, defaultRoles } from "@/lib/permissions"

interface RoleManagerProps {
  communityId: string
}

export function RoleManager({ communityId }: RoleManagerProps) {
  const [roles, setRoles] = useState<Role[]>(defaultRoles)
  const [assignments, setAssignments] = useState<RoleAssignment[]>([
    { userId: "1", roleId: "admin", assignedBy: "system", assignedAt: new Date() },
    { userId: "2", roleId: "moderator", assignedBy: "1", assignedAt: new Date() },
    { userId: "3", roleId: "member", assignedBy: "system", assignedAt: new Date() },
  ])
  const [selectedRole, setSelectedRole] = useState<Role | null>(null)
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false)
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false)
  const [newRole, setNewRole] = useState<Partial<Role>>({
    name: "",
    description: "",
    color: "#3b82f6",
    permissions: [],
    isDefault: false,
    priority: 0,
  })

  const handleCreateRole = () => {
    if (newRole.name) {
      const role: Role = {
        id: Date.now().toString(),
        name: newRole.name,
        description: newRole.description || "",
        color: newRole.color || "#3b82f6",
        permissions: newRole.permissions || [],
        isDefault: newRole.isDefault || false,
        priority: newRole.priority || 0,
        createdAt: new Date(),
        updatedAt: new Date(),
      }
      setRoles([...roles, role])
      setNewRole({ name: "", description: "", color: "#3b82f6", permissions: [], isDefault: false, priority: 0 })
      setIsCreateDialogOpen(false)
    }
  }

  const handleUpdateRole = () => {
    if (selectedRole) {
      setRoles(roles.map((role) => (role.id === selectedRole.id ? { ...selectedRole, updatedAt: new Date() } : role)))
      setIsEditDialogOpen(false)
      setSelectedRole(null)
    }
  }

  const handleDeleteRole = (roleId: string) => {
    setRoles(roles.filter((role) => role.id !== roleId))
    setAssignments(assignments.filter((assignment) => assignment.roleId !== roleId))
  }

  const togglePermission = (role: Role, permission: Permission) => {
    const updatedPermissions = role.permissions.includes(permission)
      ? role.permissions.filter((p) => p !== permission)
      : [...role.permissions, permission]

    if (selectedRole?.id === role.id) {
      setSelectedRole({ ...role, permissions: updatedPermissions })
    } else {
      setRoles(
        roles.map((r) => (r.id === role.id ? { ...r, permissions: updatedPermissions, updatedAt: new Date() } : r)),
      )
    }
  }

  const getRoleIcon = (roleName: string) => {
    switch (roleName.toLowerCase()) {
      case "admin":
        return <Crown className="h-4 w-4" />
      case "moderator":
        return <Shield className="h-4 w-4" />
      case "member":
        return <Users className="h-4 w-4" />
      default:
        return <UserCheck className="h-4 w-4" />
    }
  }

  const mockUsers = [
    { id: "1", name: "John Doe", avatar: "/placeholder.svg?height=32&width=32", email: "john@example.com" },
    { id: "2", name: "Jane Smith", avatar: "/placeholder.svg?height=32&width=32", email: "jane@example.com" },
    { id: "3", name: "Bob Johnson", avatar: "/placeholder.svg?height=32&width=32", email: "bob@example.com" },
  ]

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Role Management</h2>
          <p className="text-muted-foreground">Manage roles and permissions for your community</p>
        </div>
        <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Create Role
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Create New Role</DialogTitle>
              <DialogDescription>Define a new role with specific permissions for your community.</DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="role-name">Role Name</Label>
                  <Input
                    id="role-name"
                    value={newRole.name}
                    onChange={(e) => setNewRole({ ...newRole, name: e.target.value })}
                    placeholder="Enter role name"
                  />
                </div>
                <div>
                  <Label htmlFor="role-color">Color</Label>
                  <Input
                    id="role-color"
                    type="color"
                    value={newRole.color}
                    onChange={(e) => setNewRole({ ...newRole, color: e.target.value })}
                  />
                </div>
              </div>
              <div>
                <Label htmlFor="role-description">Description</Label>
                <Textarea
                  id="role-description"
                  value={newRole.description}
                  onChange={(e) => setNewRole({ ...newRole, description: e.target.value })}
                  placeholder="Describe this role's purpose"
                />
              </div>
              <div>
                <Label>Permissions</Label>
                <div className="grid grid-cols-2 gap-2 mt-2">
                  {permissions.map((permission) => (
                    <div key={permission} className="flex items-center space-x-2">
                      <Switch
                        checked={newRole.permissions?.includes(permission)}
                        onCheckedChange={(checked) => {
                          const updatedPermissions = checked
                            ? [...(newRole.permissions || []), permission]
                            : (newRole.permissions || []).filter((p) => p !== permission)
                          setNewRole({ ...newRole, permissions: updatedPermissions })
                        }}
                      />
                      <Label className="text-sm">{permission.replace("_", " ")}</Label>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsCreateDialogOpen(false)}>
                Cancel
              </Button>
              <Button onClick={handleCreateRole}>Create Role</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      <Tabs defaultValue="roles" className="space-y-4">
        <TabsList>
          <TabsTrigger value="roles">Roles</TabsTrigger>
          <TabsTrigger value="assignments">User Assignments</TabsTrigger>
          <TabsTrigger value="permissions">Permission Matrix</TabsTrigger>
        </TabsList>

        <TabsContent value="roles" className="space-y-4">
          <div className="grid gap-4">
            {roles.map((role) => (
              <Card key={role.id}>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <div className="flex items-center space-x-2">
                    {getRoleIcon(role.name)}
                    <div>
                      <CardTitle className="flex items-center space-x-2">
                        <span>{role.name}</span>
                        <Badge style={{ backgroundColor: role.color }} className="text-white">
                          {role.permissions.length} permissions
                        </Badge>
                      </CardTitle>
                      <CardDescription>{role.description}</CardDescription>
                    </div>
                  </div>
                  <div className="flex space-x-2">
                    <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
                      <DialogTrigger asChild>
                        <Button variant="outline" size="sm" onClick={() => setSelectedRole(role)}>
                          <Edit className="h-4 w-4" />
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="max-w-2xl">
                        <DialogHeader>
                          <DialogTitle>Edit Role</DialogTitle>
                          <DialogDescription>Modify role settings and permissions.</DialogDescription>
                        </DialogHeader>
                        {selectedRole && (
                          <div className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                              <div>
                                <Label htmlFor="edit-role-name">Role Name</Label>
                                <Input
                                  id="edit-role-name"
                                  value={selectedRole.name}
                                  onChange={(e) => setSelectedRole({ ...selectedRole, name: e.target.value })}
                                />
                              </div>
                              <div>
                                <Label htmlFor="edit-role-color">Color</Label>
                                <Input
                                  id="edit-role-color"
                                  type="color"
                                  value={selectedRole.color}
                                  onChange={(e) => setSelectedRole({ ...selectedRole, color: e.target.value })}
                                />
                              </div>
                            </div>
                            <div>
                              <Label htmlFor="edit-role-description">Description</Label>
                              <Textarea
                                id="edit-role-description"
                                value={selectedRole.description}
                                onChange={(e) => setSelectedRole({ ...selectedRole, description: e.target.value })}
                              />
                            </div>
                            <div>
                              <Label>Permissions</Label>
                              <div className="grid grid-cols-2 gap-2 mt-2">
                                {permissions.map((permission) => (
                                  <div key={permission} className="flex items-center space-x-2">
                                    <Switch
                                      checked={selectedRole.permissions.includes(permission)}
                                      onCheckedChange={() => togglePermission(selectedRole, permission)}
                                    />
                                    <Label className="text-sm">{permission.replace("_", " ")}</Label>
                                  </div>
                                ))}
                              </div>
                            </div>
                          </div>
                        )}
                        <DialogFooter>
                          <Button variant="outline" onClick={() => setIsEditDialogOpen(false)}>
                            Cancel
                          </Button>
                          <Button onClick={handleUpdateRole}>Save Changes</Button>
                        </DialogFooter>
                      </DialogContent>
                    </Dialog>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleDeleteRole(role.id)}
                      disabled={role.name === "Admin"}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-1">
                    {role.permissions.map((permission) => (
                      <Badge key={permission} variant="secondary" className="text-xs">
                        {permission.replace("_", " ")}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="assignments" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>User Role Assignments</CardTitle>
              <CardDescription>Manage which users have which roles in your community</CardDescription>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-[400px]">
                <div className="space-y-4">
                  {mockUsers.map((user) => {
                    const assignment = assignments.find((a) => a.userId === user.id)
                    const userRole = roles.find((r) => r.id === assignment?.roleId)

                    return (
                      <div key={user.id} className="flex items-center justify-between p-4 border rounded-lg">
                        <div className="flex items-center space-x-3">
                          <Avatar>
                            <AvatarImage src={user.avatar || "/placeholder.svg"} alt={user.name} />
                            <AvatarFallback>
                              {user.name
                                .split(" ")
                                .map((n) => n[0])
                                .join("")}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <p className="font-medium">{user.name}</p>
                            <p className="text-sm text-muted-foreground">{user.email}</p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          {userRole && (
                            <Badge style={{ backgroundColor: userRole.color }} className="text-white">
                              {userRole.name}
                            </Badge>
                          )}
                          <Select
                            value={assignment?.roleId || ""}
                            onValueChange={(roleId) => {
                              const newAssignment: RoleAssignment = {
                                userId: user.id,
                                roleId,
                                assignedBy: "current-user",
                                assignedAt: new Date(),
                              }
                              setAssignments([...assignments.filter((a) => a.userId !== user.id), newAssignment])
                            }}
                          >
                            <SelectTrigger className="w-[150px]">
                              <SelectValue placeholder="Select role" />
                            </SelectTrigger>
                            <SelectContent>
                              {roles.map((role) => (
                                <SelectItem key={role.id} value={role.id}>
                                  {role.name}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </ScrollArea>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="permissions" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Permission Matrix</CardTitle>
              <CardDescription>Overview of which roles have which permissions</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full border-collapse">
                  <thead>
                    <tr>
                      <th className="text-left p-2 border-b">Permission</th>
                      {roles.map((role) => (
                        <th key={role.id} className="text-center p-2 border-b">
                          <Badge style={{ backgroundColor: role.color }} className="text-white">
                            {role.name}
                          </Badge>
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {permissions.map((permission) => (
                      <tr key={permission}>
                        <td className="p-2 border-b font-medium">{permission.replace("_", " ")}</td>
                        {roles.map((role) => (
                          <td key={role.id} className="text-center p-2 border-b">
                            {role.permissions.includes(permission) ? (
                              <UserCheck className="h-4 w-4 text-green-500 mx-auto" />
                            ) : (
                              <div className="h-4 w-4 mx-auto" />
                            )}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
