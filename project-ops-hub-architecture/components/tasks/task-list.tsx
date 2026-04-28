"use client"

import { useState } from "react"
import { Check, Clock, Edit, MoreHorizontal, Trash } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { mockTasksData } from "@/mock-data/tasks"
import { Badge } from "@/components/ui/badge"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Checkbox } from "@/components/ui/checkbox"

export function TaskList() {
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

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case "done":
        return "bg-green-100 text-green-500 dark:bg-green-900 dark:text-green-300"
      case "in progress":
        return "bg-blue-100 text-blue-500 dark:bg-blue-900 dark:text-blue-300"
      case "to do":
        return "bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-300"
      default:
        return "bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-300"
    }
  }

  return (
    <Card className="animate-fade-in">
      <CardContent className="p-0">
        <div className="rounded-md border">
          <div className="grid grid-cols-12 gap-4 p-4 font-medium border-b">
            <div className="col-span-1"></div>
            <div className="col-span-4">Task</div>
            <div className="col-span-2">Status</div>
            <div className="col-span-1">Priority</div>
            <div className="col-span-2">Due Date</div>
            <div className="col-span-1">Assignee</div>
            <div className="col-span-1">Actions</div>
          </div>
          <div className="divide-y">
            {tasks.map((task, index) => (
              <div
                key={task.id}
                className="grid grid-cols-12 gap-4 p-4 items-center animate-fade-in hover:bg-muted/20 transition-colors"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <div className="col-span-1">
                  <Checkbox id={`task-${task.id}`} />
                </div>
                <div className="col-span-4">
                  <div className="font-medium">{task.title}</div>
                  <div className="text-xs text-muted-foreground mt-1">{task.description}</div>
                </div>
                <div className="col-span-2">
                  <Badge className={getStatusColor(task.status)}>{task.status}</Badge>
                </div>
                <div className="col-span-1">
                  <Badge className={getPriorityColor(task.priority)}>{task.priority}</Badge>
                </div>
                <div className="col-span-2 flex items-center text-sm">
                  <Clock className="mr-1 h-3 w-3 text-muted-foreground" />
                  {task.dueDate}
                </div>
                <div className="col-span-1 text-sm">{task.assignee}</div>
                <div className="col-span-1">
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon" className="h-8 w-8">
                        <MoreHorizontal className="h-4 w-4" />
                        <span className="sr-only">Open menu</span>
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuLabel>Actions</DropdownMenuLabel>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem>
                        <Edit className="mr-2 h-4 w-4" />
                        Edit
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        <Check className="mr-2 h-4 w-4" />
                        Mark as Complete
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem className="text-destructive">
                        <Trash className="mr-2 h-4 w-4" />
                        Delete
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
