"use client"

import { useState } from "react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Check, ChevronDown, Crown, Shield, User } from "lucide-react"
import { showNotification } from "@/lib/utils/notifications"

interface MockUser {
  id: string
  name: string
  email: string
  avatar: string
  role: "admin" | "moderator" | "user" | "guest"
  status: "online" | "away" | "busy" | "offline"
  permissions: string[]
  stats: {
    bits: number
    followers: number
    following: number
    reputation: number
  }
  preferences: {
    theme: "light" | "dark" | "system"
    notifications: boolean
    privacy: "public" | "private"
  }
}

const mockUsers: MockUser[] = [
  {
    id: "admin-1",
    name: "Sarah Chen",
    email: "sarah@devbits.com",
    avatar: "/placeholder.svg",
    role: "admin",
    status: "online",
    permissions: ["read", "write", "delete", "admin", "moderate"],
    stats: {
      bits: 1247,
      followers: 892,
      following: 234,
      reputation: 9850,
    },
    preferences: {
      theme: "dark",
      notifications: true,
      privacy: "public",
    },
  },
  {
    id: "mod-1",
    name: "Mike Wilson",
    email: "mike@devbits.com",
    avatar: "/placeholder.svg",
    role: "moderator",
    status: "online",
    permissions: ["read", "write", "moderate"],
    stats: {
      bits: 567,
      followers: 445,
      following: 123,
      reputation: 4200,
    },
    preferences: {
      theme: "light",
      notifications: true,
      privacy: "public",
    },
  },
  {
    id: "user-1",
    name: "Emma Davis",
    email: "emma@example.com",
    avatar: "/placeholder.svg",
    role: "user",
    status: "away",
    permissions: ["read", "write"],
    stats: {
      bits: 89,
      followers: 67,
      following: 145,
      reputation: 890,
    },
    preferences: {
      theme: "system",
      notifications: false,
      privacy: "private",
    },
  },
  {
    id: "user-2",
    name: "David Kim",
    email: "david@example.com",
    avatar: "/placeholder.svg",
    role: "user",
    status: "busy",
    permissions: ["read", "write"],
    stats: {
      bits: 234,
      followers: 123,
      following: 89,
      reputation: 1560,
    },
    preferences: {
      theme: "dark",
      notifications: true,
      privacy: "public",
    },
  },
  {
    id: "guest-1",
    name: "Guest User",
    email: "guest@example.com",
    avatar: "/placeholder.svg",
    role: "guest",
    status: "offline",
    permissions: ["read"],
    stats: {
      bits: 0,
      followers: 0,
      following: 0,
      reputation: 0,
    },
    preferences: {
      theme: "light",
      notifications: false,
      privacy: "private",
    },
  },
]

const roleIcons = {
  admin: Crown,
  moderator: Shield,
  user: User,
  guest: User,
}

const roleColors = {
  admin: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300",
  moderator: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300",
  user: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300",
  guest: "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300",
}

const statusColors = {
  online: "bg-green-500",
  away: "bg-yellow-500",
  busy: "bg-red-500",
  offline: "bg-gray-400",
}

export function UserSwitcher() {
  const [currentUser, setCurrentUser] = useState<MockUser>(mockUsers[0])

  const switchUser = (user: MockUser) => {
    setCurrentUser(user)
    showNotification({
      title: "User Switched",
      description: `Now viewing as ${user.name} (${user.role})`,
      type: "info",
    })

    // Simulate applying user preferences
    if (user.preferences.theme !== "system") {
      document.documentElement.classList.toggle("dark", user.preferences.theme === "dark")
    }
  }

  const formatNumber = (num: number) => {
    if (num >= 1000) {
      return (num / 1000).toFixed(1) + "k"
    }
    return num.toString()
  }

  return (
    <div className="space-y-6">
      {/* Current User Display */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <User className="h-5 w-5" />
            Current User Session
          </CardTitle>
          <CardDescription>Switch between different user accounts for testing</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-4">
            <div className="relative">
              <Avatar className="h-16 w-16">
                <AvatarImage src={currentUser.avatar || "/placeholder.svg"} />
                <AvatarFallback>
                  {currentUser.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </AvatarFallback>
              </Avatar>
              <div
                className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-background ${
                  statusColors[currentUser.status]
                }`}
              />
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <h3 className="text-lg font-semibold">{currentUser.name}</h3>
                <Badge className={roleColors[currentUser.role]} variant="secondary">
                  {currentUser.role}
                </Badge>
              </div>
              <p className="text-sm text-muted-foreground mb-2">{currentUser.email}</p>
              <div className="flex items-center gap-4 text-sm">
                <span>{formatNumber(currentUser.stats.bits)} bits</span>
                <span>{formatNumber(currentUser.stats.followers)} followers</span>
                <span>{formatNumber(currentUser.stats.reputation)} reputation</span>
              </div>
            </div>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline">
                  Switch User
                  <ChevronDown className="h-4 w-4 ml-2" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-80">
                <DropdownMenuLabel>Available Test Users</DropdownMenuLabel>
                <DropdownMenuSeparator />
                {mockUsers.map((user) => {
                  const RoleIcon = roleIcons[user.role]
                  const isCurrentUser = user.id === currentUser.id

                  return (
                    <DropdownMenuItem key={user.id} onClick={() => switchUser(user)} className="p-3 cursor-pointer">
                      <div className="flex items-center gap-3 w-full">
                        <div className="relative">
                          <Avatar className="h-8 w-8">
                            <AvatarImage src={user.avatar || "/placeholder.svg"} />
                            <AvatarFallback className="text-xs">
                              {user.name
                                .split(" ")
                                .map((n) => n[0])
                                .join("")}
                            </AvatarFallback>
                          </Avatar>
                          <div
                            className={`absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border border-background ${
                              statusColors[user.status]
                            }`}
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2">
                            <span className="font-medium truncate">{user.name}</span>
                            <RoleIcon className="h-3 w-3 text-muted-foreground" />
                            {isCurrentUser && <Check className="h-3 w-3 text-green-600" />}
                          </div>
                          <div className="text-xs text-muted-foreground truncate">{user.email}</div>
                        </div>
                      </div>
                    </DropdownMenuItem>
                  )
                })}
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </CardContent>
      </Card>

      {/* User Details */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Permissions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {["read", "write", "delete", "moderate", "admin"].map((permission) => (
                <div key={permission} className="flex items-center justify-between">
                  <span className="text-sm capitalize">{permission}</span>
                  <div className="flex items-center gap-2">
                    {currentUser.permissions.includes(permission) ? (
                      <Check className="h-4 w-4 text-green-600" />
                    ) : (
                      <div className="h-4 w-4" />
                    )}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Preferences</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm">Theme</span>
                <Badge variant="outline">{currentUser.preferences.theme}</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Notifications</span>
                <Badge variant={currentUser.preferences.notifications ? "default" : "secondary"}>
                  {currentUser.preferences.notifications ? "Enabled" : "Disabled"}
                </Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Privacy</span>
                <Badge variant="outline">{currentUser.preferences.privacy}</Badge>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Quick Test Actions</CardTitle>
          <CardDescription>Common actions to test with different user roles</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            <Button variant="outline" size="sm" disabled={!currentUser.permissions.includes("write")}>
              Create Post
            </Button>
            <Button variant="outline" size="sm" disabled={!currentUser.permissions.includes("moderate")}>
              Moderate Content
            </Button>
            <Button variant="outline" size="sm" disabled={!currentUser.permissions.includes("admin")}>
              Admin Panel
            </Button>
            <Button variant="outline" size="sm" disabled={!currentUser.permissions.includes("delete")}>
              Delete Content
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
