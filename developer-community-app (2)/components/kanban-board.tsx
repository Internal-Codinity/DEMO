"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Plus,
  MoreHorizontal,
  Calendar,
  Flag,
  MessageSquare,
  Paperclip,
  CheckCircle,
  AlertCircle,
  Circle,
} from "lucide-react"

interface Task {
  id: string
  title: string
  description: string
  priority: "low" | "medium" | "high" | "urgent"
  assignee?: {
    name: string
    avatar: string
  }
  dueDate?: string
  tags: string[]
  comments: number
  attachments: number
  status: string
}

interface Column {
  id: string
  title: string
  tasks: Task[]
  color: string
}

const mockColumns: Column[] = [
  {
    id: "todo",
    title: "To Do",
    color: "bg-gray-100",
    tasks: [
      {
        id: "1",
        title: "Design new landing page",
        description: "Create wireframes and mockups for the new landing page",
        priority: "high",
        assignee: { name: "Sarah Chen", avatar: "/placeholder.svg" },
        dueDate: "2024-02-15",
        tags: ["Design", "UI/UX"],
        comments: 3,
        attachments: 2,
        status: "todo",
      },
      {
        id: "2",
        title: "Set up CI/CD pipeline",
        description: "Configure automated testing and deployment",
        priority: "medium",
        assignee: { name: "Alex Rivera", avatar: "/placeholder.svg" },
        dueDate: "2024-02-20",
        tags: ["DevOps", "Backend"],
        comments: 1,
        attachments: 0,
        status: "todo",
      },
    ],
  },
  {
    id: "in-progress",
    title: "In Progress",
    color: "bg-blue-100",
    tasks: [
      {
        id: "3",
        title: "Implement user authentication",
        description: "Add login, signup, and password reset functionality",
        priority: "high",
        assignee: { name: "Mike Johnson", avatar: "/placeholder.svg" },
        dueDate: "2024-02-18",
        tags: ["Frontend", "Security"],
        comments: 5,
        attachments: 1,
        status: "in-progress",
      },
    ],
  },
  {
    id: "review",
    title: "Review",
    color: "bg-yellow-100",
    tasks: [
      {
        id: "4",
        title: "Code review for API endpoints",
        description: "Review and test new REST API endpoints",
        priority: "medium",
        assignee: { name: "Emma Davis", avatar: "/placeholder.svg" },
        dueDate: "2024-02-16",
        tags: ["Backend", "API"],
        comments: 2,
        attachments: 0,
        status: "review",
      },
    ],
  },
  {
    id: "done",
    title: "Done",
    color: "bg-green-100",
    tasks: [
      {
        id: "5",
        title: "Database schema design",
        description: "Design and implement database schema",
        priority: "high",
        assignee: { name: "David Wilson", avatar: "/placeholder.svg" },
        dueDate: "2024-02-10",
        tags: ["Database", "Backend"],
        comments: 4,
        attachments: 3,
        status: "done",
      },
    ],
  },
]

export function KanbanBoard() {
  const [columns, setColumns] = useState<Column[]>(mockColumns)
  const [isAddingTask, setIsAddingTask] = useState(false)
  const [selectedColumn, setSelectedColumn] = useState<string>("")
  const [draggedTask, setDraggedTask] = useState<Task | null>(null)

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "urgent":
        return "bg-red-500"
      case "high":
        return "bg-orange-500"
      case "medium":
        return "bg-yellow-500"
      case "low":
        return "bg-green-500"
      default:
        return "bg-gray-500"
    }
  }

  const getPriorityIcon = (priority: string) => {
    switch (priority) {
      case "urgent":
        return <AlertCircle className="h-3 w-3" />
      case "high":
        return <Flag className="h-3 w-3" />
      case "medium":
        return <Circle className="h-3 w-3" />
      case "low":
        return <CheckCircle className="h-3 w-3" />
      default:
        return <Circle className="h-3 w-3" />
    }
  }

  const handleDragStart = (task: Task) => {
    setDraggedTask(task)
  }

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
  }

  const handleDrop = (e: React.DragEvent, targetColumnId: string) => {
    e.preventDefault()
    if (!draggedTask) return

    setColumns((prev) => {
      const newColumns = prev.map((column) => ({
        ...column,
        tasks: column.tasks.filter((task) => task.id !== draggedTask.id),
      }))

      const targetColumn = newColumns.find((col) => col.id === targetColumnId)
      if (targetColumn) {
        targetColumn.tasks.push({ ...draggedTask, status: targetColumnId })
      }

      return newColumns
    })

    setDraggedTask(null)
  }

  const addTask = (columnId: string, taskData: Partial<Task>) => {
    const newTask: Task = {
      id: Date.now().toString(),
      title: taskData.title || "",
      description: taskData.description || "",
      priority: taskData.priority || "medium",
      tags: taskData.tags || [],
      comments: 0,
      attachments: 0,
      status: columnId,
      ...taskData,
    }

    setColumns((prev) =>
      prev.map((column) => (column.id === columnId ? { ...column, tasks: [...column.tasks, newTask] } : column)),
    )
  }

  const isOverdue = (dueDate?: string) => {
    if (!dueDate) return false
    return new Date(dueDate) < new Date()
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Kanban Board</h2>
          <p className="text-muted-foreground">Collaborative project management</p>
        </div>
        <Dialog open={isAddingTask} onOpenChange={setIsAddingTask}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Add Task
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>Create New Task</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <Input placeholder="Task title" />
              <Textarea placeholder="Description" />
              <Select value={selectedColumn} onValueChange={setSelectedColumn}>
                <SelectTrigger>
                  <SelectValue placeholder="Select column" />
                </SelectTrigger>
                <SelectContent>
                  {columns.map((column) => (
                    <SelectItem key={column.id} value={column.id}>
                      {column.title}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Priority" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="low">Low</SelectItem>
                  <SelectItem value="medium">Medium</SelectItem>
                  <SelectItem value="high">High</SelectItem>
                  <SelectItem value="urgent">Urgent</SelectItem>
                </SelectContent>
              </Select>
              <Input type="date" placeholder="Due date" />
              <Button
                className="w-full"
                onClick={() => {
                  // Add task logic here
                  setIsAddingTask(false)
                }}
              >
                Create Task
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="flex gap-6 overflow-x-auto pb-4">
        {columns.map((column) => (
          <div
            key={column.id}
            className="flex-shrink-0 w-80"
            onDragOver={handleDragOver}
            onDrop={(e) => handleDrop(e, column.id)}
          >
            <Card className="h-full">
              <CardHeader className={`${column.color} rounded-t-lg`}>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg">{column.title}</CardTitle>
                  <Badge variant="secondary">{column.tasks.length}</Badge>
                </div>
              </CardHeader>
              <CardContent className="p-4 space-y-4 min-h-[500px]">
                {column.tasks.map((task) => (
                  <Card
                    key={task.id}
                    className="cursor-move hover:shadow-md transition-shadow"
                    draggable
                    onDragStart={() => handleDragStart(task)}
                  >
                    <CardContent className="p-4 space-y-3">
                      <div className="flex items-start justify-between">
                        <h4 className="font-medium text-sm leading-tight">{task.title}</h4>
                        <Button variant="ghost" size="sm">
                          <MoreHorizontal className="h-3 w-3" />
                        </Button>
                      </div>

                      <p className="text-xs text-muted-foreground line-clamp-2">{task.description}</p>

                      <div className="flex items-center gap-2">
                        <div
                          className={`flex items-center gap-1 px-2 py-1 rounded-full text-xs text-white ${getPriorityColor(task.priority)}`}
                        >
                          {getPriorityIcon(task.priority)}
                          {task.priority}
                        </div>
                        {task.dueDate && (
                          <div
                            className={`flex items-center gap-1 text-xs ${isOverdue(task.dueDate) ? "text-red-500" : "text-muted-foreground"}`}
                          >
                            <Calendar className="h-3 w-3" />
                            {new Date(task.dueDate).toLocaleDateString()}
                          </div>
                        )}
                      </div>

                      <div className="flex flex-wrap gap-1">
                        {task.tags.map((tag) => (
                          <Badge key={tag} variant="outline" className="text-xs">
                            {tag}
                          </Badge>
                        ))}
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3 text-xs text-muted-foreground">
                          {task.comments > 0 && (
                            <span className="flex items-center gap-1">
                              <MessageSquare className="h-3 w-3" />
                              {task.comments}
                            </span>
                          )}
                          {task.attachments > 0 && (
                            <span className="flex items-center gap-1">
                              <Paperclip className="h-3 w-3" />
                              {task.attachments}
                            </span>
                          )}
                        </div>

                        {task.assignee && (
                          <Avatar className="h-6 w-6">
                            <AvatarImage src={task.assignee.avatar || "/placeholder.svg"} />
                            <AvatarFallback className="text-xs">{task.assignee.name.charAt(0)}</AvatarFallback>
                          </Avatar>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                ))}

                <Button
                  variant="ghost"
                  className="w-full border-2 border-dashed border-muted-foreground/25 h-12"
                  onClick={() => {
                    setSelectedColumn(column.id)
                    setIsAddingTask(true)
                  }}
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Add Task
                </Button>
              </CardContent>
            </Card>
          </div>
        ))}
      </div>
    </div>
  )
}
