import type { Metadata } from "next"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { TaskBoard } from "@/components/tasks/task-board"
import { TaskList } from "@/components/tasks/task-list"
import { TaskCalendar } from "@/components/tasks/task-calendar"
import { TaskStats } from "@/components/tasks/task-stats"

export const metadata: Metadata = {
  title: "Tasks",
  description: "Manage your tasks and track progress",
}

export default function TasksPage() {
  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <div className="flex items-center justify-between space-y-2">
        <h2 className="text-3xl font-bold tracking-tight">Tasks</h2>
      </div>

      <TaskStats />

      <Tabs defaultValue="board" className="space-y-4">
        <TabsList>
          <TabsTrigger value="board">Board</TabsTrigger>
          <TabsTrigger value="list">List</TabsTrigger>
          <TabsTrigger value="calendar">Calendar</TabsTrigger>
        </TabsList>

        <TabsContent value="board" className="space-y-4">
          <TaskBoard />
        </TabsContent>

        <TabsContent value="list" className="space-y-4">
          <TaskList />
        </TabsContent>

        <TabsContent value="calendar" className="space-y-4">
          <TaskCalendar />
        </TabsContent>
      </Tabs>
    </div>
  )
}
