"use client"

import { useState } from "react"
import { Clock, Plus, Check } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { mockTasksData } from "@/mock-data/tasks"
import { Badge } from "@/components/ui/badge"

export function TaskBoard() {
  const [tasks, setTasks] = useState(mockTasksData)

  const getPriorityColor = (priority: string) => {
    switch (priority.toLowerCase()) {
      case "critical":
        return "bg-red-100 text-red-500 dark:bg-red-900 dark:text-red-300"
      case "high":
        return "bg-amber-100 text-amber-500 dark:bg-amber-900 dark:text-amber-300"
      case "medium":
        return "bg-blue-100 text-blue-500 dark:bg-blue-900 dark:text-blue-300"
      case "low":
        return "bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-300"
      default:
        return "bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-300"
    }
  }

  return (
    <div className="grid gap-4 md:grid-cols-3 animate-fade-in">
      <Card className="card-hover-effect">
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle className="text-sm font-medium">To Do</CardTitle>
            <Badge variant="outline" className="text-xs">
              {tasks.filter((task) => task.status === "To Do").length}
            </Badge>
          </div>
          <CardDescription>Tasks that need to be started</CardDescription>
        </CardHeader>
        <CardContent className="space-y-2 max-h-[600px] overflow-y-auto">
          {tasks
            .filter((task) => task.status === "To Do")
            .map((task, index) => (
              <div
                key={task.id}
                className="rounded-md border p-3 animate-slide-in-up cursor-pointer hover:border-primary/20 transition-all"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-medium">{task.title}</h3>
                    <p className="text-xs text-muted-foreground mt-1">{task.description}</p>
                  </div>
                  <div className={`px-2 py-1 text-xs rounded-full ${getPriorityColor(task.priority)}`}>
                    {task.priority}
                  </div>
                </div>
                <div className="flex items-center justify-between mt-3 text-xs text-muted-foreground">
                  <div className="flex items-center">
                    <Clock className="mr-1 h-3 w-3" />
                    {task.dueDate}
                  </div>
                  <div>{task.assignee}</div>
                </div>
              </div>
            ))}
        </CardContent>
        <CardFooter>
          <Button variant="ghost" className="w-full">
            <Plus className="mr-2 h-4 w-4" />
            Add Task
          </Button>
        </CardFooter>
      </Card>

      <Card className="card-hover-effect">
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle className="text-sm font-medium">In Progress</CardTitle>
            <Badge variant="outline" className="text-xs">
              {tasks.filter((task) => task.status === "In Progress").length}
            </Badge>
          </div>
          <CardDescription>Tasks currently being worked on</CardDescription>
        </CardHeader>
        <CardContent className="space-y-2 max-h-[600px] overflow-y-auto">
          {tasks
            .filter((task) => task.status === "In Progress")
            .map((task, index) => (
              <div
                key={task.id}
                className="rounded-md border p-3 animate-slide-in-up cursor-pointer hover:border-primary/20 transition-all"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-medium">{task.title}</h3>
                    <p className="text-xs text-muted-foreground mt-1">{task.description}</p>
                  </div>
                  <div className={`px-2 py-1 text-xs rounded-full ${getPriorityColor(task.priority)}`}>
                    {task.priority}
                  </div>
                </div>
                <div className="flex items-center justify-between mt-3 text-xs text-muted-foreground">
                  <div className="flex items-center">
                    <Clock className="mr-1 h-3 w-3" />
                    {task.dueDate}
                  </div>
                  <div>{task.assignee}</div>
                </div>
              </div>
            ))}
        </CardContent>
        <CardFooter>
          <Button variant="ghost" className="w-full">
            <Plus className="mr-2 h-4 w-4" />
            Add Task
          </Button>
        </CardFooter>
      </Card>

      <Card className="card-hover-effect">
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle className="text-sm font-medium">Done</CardTitle>
            <Badge variant="outline" className="text-xs">
              {tasks.filter((task) => task.status === "Done").length}
            </Badge>
          </div>
          <CardDescription>Completed tasks</CardDescription>
        </CardHeader>
        <CardContent className="space-y-2 max-h-[600px] overflow-y-auto">
          {tasks
            .filter((task) => task.status === "Done")
            .map((task, index) => (
              <div
                key={task.id}
                className="rounded-md border p-3 animate-slide-in-up cursor-pointer hover:border-primary/20 transition-all"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-medium">{task.title}</h3>
                    <p className="text-xs text-muted-foreground mt-1">{task.description}</p>
                  </div>
                  <div className={`px-2 py-1 text-xs rounded-full ${getPriorityColor(task.priority)}`}>
                    {task.priority}
                  </div>
                </div>
                <div className="flex items-center justify-between mt-3 text-xs text-muted-foreground">
                  <div className="flex items-center">
                    <Check className="mr-1 h-3 w-3" />
                    Completed
                  </div>
                  <div>{task.assignee}</div>
                </div>
              </div>
            ))}
        </CardContent>
        <CardFooter>
          <Button variant="ghost" className="w-full">
            <Plus className="mr-2 h-4 w-4" />
            Add Task
          </Button>
        </CardFooter>
      </Card>
    </div>
  )
}
