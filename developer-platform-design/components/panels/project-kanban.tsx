"use client"

import type React from "react"

import { useState } from "react"
import { Plus, MoreHorizontal, Calendar, Filter, Search } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { ScrollArea } from "@/components/ui/scroll-area"

// Sample task data
const initialTasks = [
  {
    id: "task-1",
    title: "Implement authentication flow",
    description: "Set up JWT authentication with refresh tokens",
    status: "todo",
    priority: "high",
    assignee: { name: "John Doe", avatar: "/placeholder.svg?height=32&width=32", initials: "JD" },
    dueDate: "2023-05-20",
    labels: ["backend", "auth"],
  },
  {
    id: "task-2",
    title: "Design user dashboard",
    description: "Create wireframes for the main dashboard",
    status: "todo",
    priority: "medium",
    assignee: { name: "Priya Sharma", avatar: "/placeholder.svg?height=32&width=32", initials: "PS" },
    dueDate: "2023-05-18",
    labels: ["design", "ui"],
  },
  {
    id: "task-3",
    title: "API documentation",
    description: "Document all API endpoints using Swagger",
    status: "in-progress",
    priority: "low",
    assignee: { name: "Alex Kim", avatar: "/placeholder.svg?height=32&width=32", initials: "AK" },
    dueDate: "2023-05-25",
    labels: ["documentation", "api"],
  },
  {
    id: "task-4",
    title: "Fix login redirect bug",
    description: "Users are not redirected properly after login",
    status: "in-progress",
    priority: "high",
    assignee: { name: "Sarah Chen", avatar: "/placeholder.svg?height=32&width=32", initials: "SC" },
    dueDate: "2023-05-16",
    labels: ["bug", "frontend"],
  },
  {
    id: "task-5",
    title: "Implement dark mode",
    description: "Add dark mode support to the application",
    status: "review",
    priority: "medium",
    assignee: { name: "Miguel Rodriguez", avatar: "/placeholder.svg?height=32&width=32", initials: "MR" },
    dueDate: "2023-05-22",
    labels: ["feature", "ui"],
  },
  {
    id: "task-6",
    title: "Database optimization",
    description: "Optimize database queries for better performance",
    status: "done",
    priority: "high",
    assignee: { name: "John Doe", avatar: "/placeholder.svg?height=32&width=32", initials: "JD" },
    dueDate: "2023-05-15",
    labels: ["database", "performance"],
  },
  {
    id: "task-7",
    title: "Set up CI/CD pipeline",
    description: "Configure GitHub Actions for automated testing and deployment",
    status: "done",
    priority: "medium",
    assignee: { name: "Alex Kim", avatar: "/placeholder.svg?height=32&width=32", initials: "AK" },
    dueDate: "2023-05-12",
    labels: ["devops", "automation"],
  },
]

// Column definitions
const columns = [
  { id: "todo", name: "To Do", color: "bg-blue-500" },
  { id: "in-progress", name: "In Progress", color: "bg-yellow-500" },
  { id: "review", name: "Review", color: "bg-purple-500" },
  { id: "done", name: "Done", color: "bg-green-500" },
]

// Label colors
const labelColors: Record<string, string> = {
  bug: "bg-red-500",
  feature: "bg-blue-500",
  documentation: "bg-purple-500",
  design: "bg-pink-500",
  frontend: "bg-yellow-500",
  backend: "bg-green-500",
  performance: "bg-orange-500",
  database: "bg-cyan-500",
  devops: "bg-indigo-500",
  automation: "bg-teal-500",
  ui: "bg-rose-500",
  api: "bg-emerald-500",
  auth: "bg-violet-500",
}

interface ProjectKanbanProps {
  projectId?: string
  githubRepo?: string
}

export function ProjectKanban({ projectId, githubRepo }: ProjectKanbanProps) {
  const [tasks, setTasks] = useState(initialTasks)
  const [searchQuery, setSearchQuery] = useState("")
  const [draggedTask, setDraggedTask] = useState<string | null>(null)

  const filteredTasks = tasks.filter(
    (task) =>
      task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      task.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      task.labels.some((label) => label.toLowerCase().includes(searchQuery.toLowerCase())),
  )

  const handleDragStart = (taskId: string) => {
    setDraggedTask(taskId)
  }

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
  }

  const handleDrop = (e: React.DragEvent, columnId: string) => {
    e.preventDefault()
    if (draggedTask) {
      setTasks(
        tasks.map((task) => {
          if (task.id === draggedTask) {
            return { ...task, status: columnId }
          }
          return task
        }),
      )
      setDraggedTask(null)
    }
  }

  return (
    <Card className="h-full">
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <CardTitle className="text-base">Project Tasks</CardTitle>
          <div className="flex gap-1">
            <Button variant="outline" size="sm" className="h-8">
              <Filter className="mr-2 h-3.5 w-3.5" />
              Filter
            </Button>
            <Button size="sm" className="h-8">
              <Plus className="mr-2 h-3.5 w-3.5" />
              Add Task
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent className="p-0">
        <div className="border-b border-border p-3">
          <div className="relative">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Search tasks..."
              className="pl-8"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        <div className="flex h-[calc(100%-7rem)] gap-4 overflow-x-auto p-4">
          {columns.map((column) => (
            <div
              key={column.id}
              className="flex h-full w-72 flex-shrink-0 flex-col rounded-md bg-secondary"
              onDragOver={handleDragOver}
              onDrop={(e) => handleDrop(e, column.id)}
            >
              <div className="flex items-center justify-between p-2">
                <div className="flex items-center">
                  <div className={`mr-2 h-3 w-3 rounded-full ${column.color}`}></div>
                  <h3 className="font-medium">{column.name}</h3>
                  <Badge variant="outline" className="ml-2">
                    {filteredTasks.filter((task) => task.status === column.id).length}
                  </Badge>
                </div>
                <Button variant="ghost" size="icon" className="h-7 w-7">
                  <Plus className="h-4 w-4" />
                </Button>
              </div>

              <ScrollArea className="flex-1 p-2">
                <div className="space-y-2">
                  {filteredTasks
                    .filter((task) => task.status === column.id)
                    .map((task) => (
                      <div
                        key={task.id}
                        className="cursor-grab rounded-md border border-border bg-card p-3 shadow-sm"
                        draggable
                        onDragStart={() => handleDragStart(task.id)}
                      >
                        <div className="mb-2 flex items-center justify-between">
                          <Badge
                            variant={
                              task.priority === "high"
                                ? "destructive"
                                : task.priority === "medium"
                                  ? "default"
                                  : "secondary"
                            }
                            className="px-1.5 py-0 text-[10px]"
                          >
                            {task.priority}
                          </Badge>
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="icon" className="h-6 w-6">
                                <MoreHorizontal className="h-3.5 w-3.5" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuItem>Edit</DropdownMenuItem>
                              <DropdownMenuItem>Assign</DropdownMenuItem>
                              <DropdownMenuItem>Move</DropdownMenuItem>
                              <DropdownMenuItem className="text-destructive">Delete</DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </div>

                        <h4 className="mb-1 font-medium">{task.title}</h4>
                        <p className="mb-3 text-xs text-muted-foreground">{task.description}</p>

                        <div className="mb-2 flex flex-wrap gap-1">
                          {task.labels.map((label) => (
                            <Badge
                              key={label}
                              variant="outline"
                              className={`${labelColors[label] || "bg-gray-500"} bg-opacity-10 text-[10px]`}
                            >
                              {label}
                            </Badge>
                          ))}
                        </div>

                        <div className="flex items-center justify-between text-xs text-muted-foreground">
                          <div className="flex items-center gap-1">
                            <Calendar className="h-3.5 w-3.5" />
                            <span>{task.dueDate}</span>
                          </div>
                          <Avatar className="h-6 w-6">
                            <AvatarImage src={task.assignee.avatar || "/placeholder.svg"} />
                            <AvatarFallback>{task.assignee.initials}</AvatarFallback>
                          </Avatar>
                        </div>
                      </div>
                    ))}
                </div>
              </ScrollArea>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
