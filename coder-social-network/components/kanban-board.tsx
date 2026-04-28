"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Plus, MoreHorizontal, Calendar, MessageSquare, Paperclip } from "lucide-react"

interface KanbanTask {
  id: string
  title: string
  description?: string
  priority: "low" | "medium" | "high"
  assignee?: {
    name: string
    avatar: string
    initials: string
  }
  dueDate?: Date
  tags: string[]
  comments: number
  attachments: number
}

interface KanbanColumn {
  id: string
  title: string
  color: string
  tasks: KanbanTask[]
  limit?: number
}

const mockData: KanbanColumn[] = [
  {
    id: "backlog",
    title: "Backlog",
    color: "#6b7280",
    tasks: [
      {
        id: "1",
        title: "User Authentication System",
        description: "Implement login, register, and password reset functionality",
        priority: "high",
        assignee: {
          name: "Sarah Chen",
          avatar: "/placeholder.svg",
          initials: "SC",
        },
        dueDate: new Date(2024, 1, 15),
        tags: ["backend", "security"],
        comments: 3,
        attachments: 2,
      },
      {
        id: "2",
        title: "Database Schema Design",
        description: "Design and implement the database schema for user data",
        priority: "medium",
        assignee: {
          name: "Mike Wilson",
          avatar: "/placeholder.svg",
          initials: "MW",
        },
        tags: ["database", "design"],
        comments: 1,
        attachments: 0,
      },
      {
        id: "3",
        title: "API Documentation",
        description: "Create comprehensive API documentation",
        priority: "low",
        tags: ["documentation"],
        comments: 0,
        attachments: 1,
      },
    ],
  },
  {
    id: "todo",
    title: "To Do",
    color: "#3b82f6",
    limit: 5,
    tasks: [
      {
        id: "4",
        title: "Dashboard UI Components",
        description: "Build reusable dashboard components",
        priority: "high",
        assignee: {
          name: "Emma Davis",
          avatar: "/placeholder.svg",
          initials: "ED",
        },
        dueDate: new Date(2024, 1, 10),
        tags: ["frontend", "ui"],
        comments: 5,
        attachments: 3,
      },
      {
        id: "5",
        title: "Mobile Responsive Design",
        description: "Ensure all pages work on mobile devices",
        priority: "medium",
        assignee: {
          name: "David Kim",
          avatar: "/placeholder.svg",
          initials: "DK",
        },
        tags: ["frontend", "mobile"],
        comments: 2,
        attachments: 0,
      },
    ],
  },
  {
    id: "in-progress",
    title: "In Progress",
    color: "#f59e0b",
    limit: 3,
    tasks: [
      {
        id: "6",
        title: "Payment Integration",
        description: "Integrate Stripe payment processing",
        priority: "high",
        assignee: {
          name: "Sarah Chen",
          avatar: "/placeholder.svg",
          initials: "SC",
        },
        dueDate: new Date(2024, 1, 8),
        tags: ["backend", "payments"],
        comments: 8,
        attachments: 1,
      },
      {
        id: "7",
        title: "Email Notifications",
        description: "Set up automated email notifications",
        priority: "medium",
        assignee: {
          name: "Mike Wilson",
          avatar: "/placeholder.svg",
          initials: "MW",
        },
        tags: ["backend", "notifications"],
        comments: 4,
        attachments: 2,
      },
    ],
  },
  {
    id: "review",
    title: "Review",
    color: "#8b5cf6",
    tasks: [
      {
        id: "8",
        title: "User Profile Page",
        description: "Complete user profile management page",
        priority: "medium",
        assignee: {
          name: "Emma Davis",
          avatar: "/placeholder.svg",
          initials: "ED",
        },
        tags: ["frontend", "profile"],
        comments: 2,
        attachments: 0,
      },
    ],
  },
  {
    id: "done",
    title: "Done",
    color: "#10b981",
    tasks: [
      {
        id: "9",
        title: "Project Setup",
        description: "Initial project configuration and setup",
        priority: "high",
        assignee: {
          name: "David Kim",
          avatar: "/placeholder.svg",
          initials: "DK",
        },
        tags: ["setup", "config"],
        comments: 1,
        attachments: 0,
      },
      {
        id: "10",
        title: "Landing Page",
        description: "Create marketing landing page",
        priority: "medium",
        assignee: {
          name: "Emma Davis",
          avatar: "/placeholder.svg",
          initials: "ED",
        },
        tags: ["frontend", "marketing"],
        comments: 6,
        attachments: 4,
      },
    ],
  },
]

const priorityColors = {
  low: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300",
  medium: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300",
  high: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300",
}

export function KanbanBoard() {
  const [columns, setColumns] = useState(mockData)

  const formatDate = (date: Date) => {
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
    })
  }

  const isOverdue = (date: Date) => {
    return date < new Date()
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Project Board</h1>
          <p className="text-muted-foreground">Manage your project tasks and workflow</p>
        </div>
        <Button>
          <Plus className="h-4 w-4 mr-2" />
          Add Task
        </Button>
      </div>

      {/* Board Stats */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        {columns.map((column) => (
          <Card key={column.id}>
            <CardContent className="p-4">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: column.color }} />
                <span className="font-medium text-sm">{column.title}</span>
              </div>
              <div className="text-2xl font-bold">{column.tasks.length}</div>
              {column.limit && <div className="text-xs text-muted-foreground">Limit: {column.limit}</div>}
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Kanban Board */}
      <div className="flex gap-6 overflow-x-auto pb-6">
        {columns.map((column) => (
          <div key={column.id} className="flex-shrink-0 w-80">
            <Card>
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: column.color }} />
                    <CardTitle className="text-sm">{column.title}</CardTitle>
                    <Badge variant="secondary">{column.tasks.length}</Badge>
                  </div>
                  <Button variant="ghost" size="sm">
                    <MoreHorizontal className="h-4 w-4" />
                  </Button>
                </div>
                {column.limit && column.tasks.length >= column.limit && (
                  <div className="text-xs text-orange-600 dark:text-orange-400">
                    ⚠️ At capacity ({column.tasks.length}/{column.limit})
                  </div>
                )}
              </CardHeader>
              <CardContent className="space-y-3">
                {column.tasks.map((task) => (
                  <Card key={task.id} className="cursor-pointer hover:shadow-md transition-shadow">
                    <CardContent className="p-4">
                      <div className="space-y-3">
                        {/* Task Header */}
                        <div className="flex items-start justify-between">
                          <h3 className="font-medium text-sm leading-tight">{task.title}</h3>
                          <Badge className={priorityColors[task.priority]} variant="secondary">
                            {task.priority}
                          </Badge>
                        </div>

                        {/* Task Description */}
                        {task.description && (
                          <p className="text-xs text-muted-foreground line-clamp-2">{task.description}</p>
                        )}

                        {/* Tags */}
                        {task.tags.length > 0 && (
                          <div className="flex flex-wrap gap-1">
                            {task.tags.map((tag) => (
                              <Badge key={tag} variant="outline" className="text-xs">
                                {tag}
                              </Badge>
                            ))}
                          </div>
                        )}

                        {/* Task Footer */}
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            {task.assignee && (
                              <Avatar className="h-6 w-6">
                                <AvatarImage src={task.assignee.avatar || "/placeholder.svg"} />
                                <AvatarFallback className="text-xs">{task.assignee.initials}</AvatarFallback>
                              </Avatar>
                            )}
                            {task.dueDate && (
                              <div
                                className={`flex items-center gap-1 text-xs ${
                                  isOverdue(task.dueDate) ? "text-red-600 dark:text-red-400" : "text-muted-foreground"
                                }`}
                              >
                                <Calendar className="h-3 w-3" />
                                {formatDate(task.dueDate)}
                              </div>
                            )}
                          </div>
                          <div className="flex items-center gap-2 text-xs text-muted-foreground">
                            {task.comments > 0 && (
                              <div className="flex items-center gap-1">
                                <MessageSquare className="h-3 w-3" />
                                {task.comments}
                              </div>
                            )}
                            {task.attachments > 0 && (
                              <div className="flex items-center gap-1">
                                <Paperclip className="h-3 w-3" />
                                {task.attachments}
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}

                {/* Add Task Button */}
                <Button variant="ghost" className="w-full justify-start text-muted-foreground" size="sm">
                  <Plus className="h-4 w-4 mr-2" />
                  Add a task
                </Button>
              </CardContent>
            </Card>
          </div>
        ))}
      </div>
    </div>
  )
}
