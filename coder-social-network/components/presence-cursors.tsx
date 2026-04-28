"use client"

import { useState, useEffect } from "react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

interface User {
  id: string
  name: string
  avatar: string
  color: string
  initials: string
}

interface Cursor {
  id: string
  user: User
  x: number
  y: number
  lastSeen: number
}

const mockUsers: User[] = [
  {
    id: "1",
    name: "Sarah Chen",
    avatar: "/placeholder.svg",
    color: "#3b82f6",
    initials: "SC",
  },
  {
    id: "2",
    name: "Mike Wilson",
    avatar: "/placeholder.svg",
    color: "#ef4444",
    initials: "MW",
  },
  {
    id: "3",
    name: "Emma Davis",
    avatar: "/placeholder.svg",
    color: "#10b981",
    initials: "ED",
  },
  {
    id: "4",
    name: "David Kim",
    avatar: "/placeholder.svg",
    color: "#f59e0b",
    initials: "DK",
  },
]

export function PresenceCursors() {
  const [cursors, setCursors] = useState<Cursor[]>([])
  const [activeUsers, setActiveUsers] = useState<User[]>([])

  useEffect(() => {
    // Simulate users joining and leaving
    const interval = setInterval(() => {
      const now = Date.now()

      // Randomly add/remove users
      const shouldAddUser = Math.random() > 0.7 && activeUsers.length < 3
      const shouldRemoveUser = Math.random() > 0.8 && activeUsers.length > 0

      if (shouldAddUser) {
        const availableUsers = mockUsers.filter((user) => !activeUsers.find((active) => active.id === user.id))
        if (availableUsers.length > 0) {
          const newUser = availableUsers[Math.floor(Math.random() * availableUsers.length)]
          setActiveUsers((prev) => [...prev, newUser])

          // Add cursor for new user
          setCursors((prev) => [
            ...prev,
            {
              id: newUser.id,
              user: newUser,
              x: Math.random() * 800,
              y: Math.random() * 400,
              lastSeen: now,
            },
          ])
        }
      }

      if (shouldRemoveUser) {
        const userToRemove = activeUsers[Math.floor(Math.random() * activeUsers.length)]
        setActiveUsers((prev) => prev.filter((user) => user.id !== userToRemove.id))
        setCursors((prev) => prev.filter((cursor) => cursor.id !== userToRemove.id))
      }
    }, 3000)

    return () => clearInterval(interval)
  }, [activeUsers])

  useEffect(() => {
    // Animate cursors
    const interval = setInterval(() => {
      setCursors((prev) =>
        prev.map((cursor) => ({
          ...cursor,
          x: Math.max(0, Math.min(800, cursor.x + (Math.random() - 0.5) * 100)),
          y: Math.max(0, Math.min(400, cursor.y + (Math.random() - 0.5) * 60)),
          lastSeen: Date.now(),
        })),
      )
    }, 1000)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="p-6">
      <div className="mb-6">
        <h2 className="text-2xl font-bold mb-2">Live Collaboration</h2>
        <p className="text-muted-foreground">See who's currently viewing and editing this document</p>
      </div>

      {/* Active Users Bar */}
      <Card className="mb-6">
        <CardHeader className="pb-3">
          <CardTitle className="text-lg flex items-center gap-2">
            <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
            Active Users ({activeUsers.length})
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-3">
            {activeUsers.map((user) => (
              <div key={user.id} className="flex items-center gap-2">
                <Avatar className="h-8 w-8 ring-2 ring-offset-2" style={{ ringColor: user.color }}>
                  <AvatarImage src={user.avatar || "/placeholder.svg"} />
                  <AvatarFallback style={{ backgroundColor: user.color, color: "white" }}>
                    {user.initials}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <div className="text-sm font-medium">{user.name}</div>
                  <div className="text-xs text-muted-foreground">Editing</div>
                </div>
              </div>
            ))}
            {activeUsers.length === 0 && <div className="text-sm text-muted-foreground">No active users</div>}
          </div>
        </CardContent>
      </Card>

      {/* Collaboration Canvas */}
      <Card>
        <CardHeader>
          <CardTitle>Shared Canvas</CardTitle>
          <CardDescription>Watch as other users move around the canvas in real-time</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="relative h-[400px] bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 rounded-lg border overflow-hidden">
            {/* Grid Pattern */}
            <div className="absolute inset-0 opacity-20">
              <svg width="100%" height="100%">
                <defs>
                  <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
                    <path d="M 20 0 L 0 0 0 20" fill="none" stroke="currentColor" strokeWidth="0.5" />
                  </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#grid)" />
              </svg>
            </div>

            {/* Sample Content */}
            <div className="absolute top-8 left-8">
              <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-sm border">
                <h3 className="font-semibold mb-2">Project Overview</h3>
                <p className="text-sm text-muted-foreground">
                  This is a collaborative document that multiple users can edit simultaneously.
                </p>
              </div>
            </div>

            <div className="absolute top-32 right-8">
              <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-sm border">
                <h3 className="font-semibold mb-2">Task List</h3>
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-sm">
                    <div className="w-2 h-2 rounded-full bg-green-500" />
                    <span>Design review</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <div className="w-2 h-2 rounded-full bg-yellow-500" />
                    <span>Code implementation</span>
                  </div>
                </div>
              </div>
            </div>

            {/* User Cursors */}
            {cursors.map((cursor) => (
              <div
                key={cursor.id}
                className="absolute pointer-events-none transition-all duration-1000 ease-out"
                style={{
                  left: cursor.x,
                  top: cursor.y,
                  transform: "translate(-50%, -50%)",
                }}
              >
                {/* Cursor */}
                <div className="relative">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="drop-shadow-lg">
                    <path
                      d="M5.65376 12.3673H5.46026L5.31717 12.4976L0.500002 16.8829L0.500002 1.19841L11.7841 12.3673H5.65376Z"
                      fill={cursor.user.color}
                      stroke="white"
                      strokeWidth="1"
                    />
                  </svg>

                  {/* User Badge */}
                  <div
                    className="absolute top-6 left-2 px-2 py-1 rounded text-xs font-medium text-white shadow-lg whitespace-nowrap"
                    style={{ backgroundColor: cursor.user.color }}
                  >
                    {cursor.user.name}
                  </div>
                </div>

                {/* Ripple Effect */}
                <div
                  className="absolute inset-0 rounded-full animate-ping opacity-30"
                  style={{ backgroundColor: cursor.user.color }}
                />
              </div>
            ))}

            {/* Instructions */}
            {cursors.length === 0 && (
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center text-muted-foreground">
                  <div className="text-lg mb-2">👥</div>
                  <div className="text-sm">Waiting for collaborators to join...</div>
                </div>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
