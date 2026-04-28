"use client"

import { useState } from "react"
import { Check, Clock, Plus } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { mockTasksData } from "@/mock-data/tasks"

export function ProjectTasks({ project }: { project: any }) {
  const [tasks, setTasks] = useState(mockTasksData)
  const [filter, setFilter] = useState("all")

  const filteredTasks = filter === "all" ? tasks : tasks.filter((task) => task.status.toLowerCase() === filter)

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Input placeholder="Search tasks..." className="w-[250px]" />
          <Select defaultValue="all" onValueChange={setFilter}>
            <SelectTrigger className="w-[150px]">
              <SelectValue placeholder="Filter" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Tasks</SelectItem>
              <SelectItem value="todo">To Do</SelectItem>
              <SelectItem value="in progress">In Progress</SelectItem>
              <SelectItem value="done">Done</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          Add Task
        </Button>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">To Do</CardTitle>
            <CardDescription>Tasks that need to be started</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2">
            {filteredTasks
              .filter((task) => task.status === "To Do")
              .map((task) => (
                <div key={task.id} className="rounded-md border p-3">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="font-medium">{task.title}</h3>
                      <p className="text-xs text-muted-foreground mt-1">{task.description}</p>
                    </div>
                    <div className="px-2 py-1 text-xs rounded-full bg-slate-100 text-slate-500 dark:bg-slate-800">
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

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">In Progress</CardTitle>
            <CardDescription>Tasks currently being worked on</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2">
            {filteredTasks
              .filter((task) => task.status === "In Progress")
              .map((task) => (
                <div key={task.id} className="rounded-md border p-3">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="font-medium">{task.title}</h3>
                      <p className="text-xs text-muted-foreground mt-1">{task.description}</p>
                    </div>
                    <div className="px-2 py-1 text-xs rounded-full bg-blue-100 text-blue-500 dark:bg-blue-900 dark:text-blue-300">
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

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">Done</CardTitle>
            <CardDescription>Completed tasks</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2">
            {filteredTasks
              .filter((task) => task.status === "Done")
              .map((task) => (
                <div key={task.id} className="rounded-md border p-3">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="font-medium">{task.title}</h3>
                      <p className="text-xs text-muted-foreground mt-1">{task.description}</p>
                    </div>
                    <div className="px-2 py-1 text-xs rounded-full bg-green-100 text-green-500 dark:bg-green-900 dark:text-green-300">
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
    </div>
  )
}
