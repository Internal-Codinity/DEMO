"use client"

import { useState } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { mockTasksData } from "@/mock-data/tasks"
import { Badge } from "@/components/ui/badge"

export function TaskCalendar() {
  const [currentMonth, setCurrentMonth] = useState(new Date())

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

  const prevMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1))
  }

  const nextMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1))
  }

  const daysInMonth = new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 0).getDate()
  const firstDayOfMonth = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), 1).getDay()

  // Map tasks to dates (simplified for demo)
  const tasksByDate: Record<string, typeof mockTasksData> = {
    "2023-05-10": mockTasksData.slice(0, 2),
    "2023-05-15": mockTasksData.slice(2, 4),
    "2023-05-20": mockTasksData.slice(4, 6),
    "2023-05-25": mockTasksData.slice(6, 8),
  }

  // Generate calendar days
  const days = []
  for (let i = 0; i < firstDayOfMonth; i++) {
    days.push(<div key={`empty-${i}`} className="p-2 border h-32"></div>)
  }

  for (let day = 1; day <= daysInMonth; day++) {
    const date = `2023-05-${day.toString().padStart(2, "0")}`
    const tasksForDay = tasksByDate[date] || []

    days.push(
      <div key={day} className="p-2 border h-32 overflow-y-auto hover:bg-muted/20 transition-colors">
        <div className="font-medium mb-1">{day}</div>
        {tasksForDay.map((task) => (
          <div key={task.id} className="mb-1 text-xs p-1 rounded bg-muted/50 cursor-pointer hover:bg-muted">
            <div className="flex items-center justify-between">
              <span className="truncate">{task.title}</span>
              <Badge className={`${getPriorityColor(task.priority)} text-[10px] px-1 py-0`}>{task.priority}</Badge>
            </div>
          </div>
        ))}
      </div>,
    )
  }

  return (
    <Card className="animate-fade-in">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle>
          {currentMonth.toLocaleString("default", { month: "long" })} {currentMonth.getFullYear()}
        </CardTitle>
        <div className="flex items-center space-x-2">
          <Button variant="outline" size="icon" onClick={prevMonth}>
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <Button variant="outline" size="icon" onClick={nextMonth}>
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-7 gap-0">
          {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
            <div key={day} className="p-2 text-center font-medium border-b">
              {day}
            </div>
          ))}
          {days}
        </div>
      </CardContent>
    </Card>
  )
}
