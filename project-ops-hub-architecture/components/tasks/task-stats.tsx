"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { mockTasksData } from "@/mock-data/tasks"
import {
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts"

export function TaskStats() {
  // Status distribution data
  const statusData = [
    { name: "To Do", value: mockTasksData.filter((t) => t.status === "To Do").length, color: "#94a3b8" },
    { name: "In Progress", value: mockTasksData.filter((t) => t.status === "In Progress").length, color: "#3b82f6" },
    { name: "Done", value: mockTasksData.filter((t) => t.status === "Done").length, color: "#22c55e" },
  ]

  // Priority distribution data
  const priorityData = [
    { name: "Low", value: mockTasksData.filter((t) => t.priority === "Low").length, color: "#94a3b8" },
    { name: "Medium", value: mockTasksData.filter((t) => t.priority === "Medium").length, color: "#3b82f6" },
    { name: "High", value: mockTasksData.filter((t) => t.priority === "High").length, color: "#f59e0b" },
    { name: "Critical", value: mockTasksData.filter((t) => t.priority === "Critical").length, color: "#ef4444" },
  ]

  // Weekly completion data
  const weeklyData = [
    { name: "Mon", completed: 4, created: 2 },
    { name: "Tue", completed: 3, created: 5 },
    { name: "Wed", completed: 5, created: 3 },
    { name: "Thu", completed: 2, created: 4 },
    { name: "Fri", completed: 6, created: 2 },
    { name: "Sat", completed: 1, created: 0 },
    { name: "Sun", completed: 0, created: 1 },
  ]

  return (
    <div className="space-y-4 animate-fade-in">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card className="card-hover-effect">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Completion Rate</CardTitle>
            <CardDescription>Tasks completed vs. total</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {Math.round((mockTasksData.filter((t) => t.status === "Done").length / mockTasksData.length) * 100)}%
            </div>
            <Progress
              value={(mockTasksData.filter((t) => t.status === "Done").length / mockTasksData.length) * 100}
              className="h-2 mt-2"
            />
          </CardContent>
        </Card>

        <Card className="card-hover-effect">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Average Completion Time</CardTitle>
            <CardDescription>Time to complete tasks</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">3.2 days</div>
            <p className="text-xs text-muted-foreground">-0.5 days from last month</p>
          </CardContent>
        </Card>

        <Card className="card-hover-effect">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Overdue Tasks</CardTitle>
            <CardDescription>Tasks past their due date</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">4</div>
            <Progress value={(4 / mockTasksData.length) * 100} className="h-2 mt-2" />
          </CardContent>
        </Card>

        <Card className="card-hover-effect">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Task Velocity</CardTitle>
            <CardDescription>Tasks completed per week</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">12</div>
            <p className="text-xs text-muted-foreground">+2 from last week</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Card className="card-hover-effect">
          <CardHeader>
            <CardTitle>Task Distribution</CardTitle>
            <CardDescription>Breakdown by status and priority</CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="status">
              <TabsList className="mb-4">
                <TabsTrigger value="status">By Status</TabsTrigger>
                <TabsTrigger value="priority">By Priority</TabsTrigger>
              </TabsList>
              <TabsContent value="status" className="h-[300px] flex items-center justify-center">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={statusData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={90}
                      paddingAngle={5}
                      dataKey="value"
                      label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                    >
                      {statusData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              </TabsContent>
              <TabsContent value="priority" className="h-[300px] flex items-center justify-center">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={priorityData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={90}
                      paddingAngle={5}
                      dataKey="value"
                      label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                    >
                      {priorityData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>

        <Card className="card-hover-effect">
          <CardHeader>
            <CardTitle>Weekly Activity</CardTitle>
            <CardDescription>Tasks completed vs. created</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={weeklyData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="completed" name="Completed" fill="#22c55e" />
                  <Bar dataKey="created" name="Created" fill="#3b82f6" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
