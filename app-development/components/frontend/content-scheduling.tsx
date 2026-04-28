"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Calendar, Clock, Play, Edit, Trash2, Plus } from "lucide-react"

interface ScheduledContent {
  id: string
  title: string
  type: "course" | "lesson" | "article" | "livestream"
  scheduledDate: Date
  status: "scheduled" | "published" | "failed" | "cancelled"
  author: string
  platform: string[]
  timezone: string
  recurring?: {
    frequency: "daily" | "weekly" | "monthly"
    endDate?: Date
  }
}

export default function ContentScheduling() {
  const [scheduledItems, setScheduledItems] = useState<ScheduledContent[]>([
    {
      id: "1",
      title: "React Hooks Deep Dive",
      type: "course",
      scheduledDate: new Date("2024-01-20T09:00:00"),
      status: "scheduled",
      author: "John Doe",
      platform: ["website", "youtube"],
      timezone: "UTC-5",
    },
    {
      id: "2",
      title: "Weekly JavaScript Tips",
      type: "article",
      scheduledDate: new Date("2024-01-22T14:00:00"),
      status: "scheduled",
      author: "Jane Smith",
      platform: ["website", "twitter"],
      timezone: "UTC-5",
      recurring: { frequency: "weekly" },
    },
  ])

  const [newSchedule, setNewSchedule] = useState({
    title: "",
    type: "article" as ScheduledContent["type"],
    date: "",
    time: "",
    platform: [] as string[],
    recurring: false,
    frequency: "weekly" as "daily" | "weekly" | "monthly",
  })

  const getStatusColor = (status: ScheduledContent["status"]) => {
    switch (status) {
      case "scheduled":
        return "bg-blue-100 text-blue-800"
      case "published":
        return "bg-green-100 text-green-800"
      case "failed":
        return "bg-red-100 text-red-800"
      case "cancelled":
        return "bg-gray-100 text-gray-800"
    }
  }

  const addScheduledContent = () => {
    if (!newSchedule.title || !newSchedule.date || !newSchedule.time) return

    const scheduledDate = new Date(`${newSchedule.date}T${newSchedule.time}`)
    const newItem: ScheduledContent = {
      id: Date.now().toString(),
      title: newSchedule.title,
      type: newSchedule.type,
      scheduledDate,
      status: "scheduled",
      author: "Current User",
      platform: newSchedule.platform,
      timezone: "UTC-5",
      recurring: newSchedule.recurring ? { frequency: newSchedule.frequency } : undefined,
    }

    setScheduledItems([...scheduledItems, newItem])
    setNewSchedule({
      title: "",
      type: "article",
      date: "",
      time: "",
      platform: [],
      recurring: false,
      frequency: "weekly",
    })
  }

  return (
    <div className="max-w-6xl mx-auto p-6 space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="h-5 w-5" />
            Content Scheduling
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="schedule" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="schedule">Schedule</TabsTrigger>
              <TabsTrigger value="calendar">Calendar View</TabsTrigger>
              <TabsTrigger value="analytics">Analytics</TabsTrigger>
            </TabsList>

            <TabsContent value="schedule" className="space-y-4">
              {/* Add New Schedule */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Schedule New Content</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <Input
                      placeholder="Content title"
                      value={newSchedule.title}
                      onChange={(e) => setNewSchedule({ ...newSchedule, title: e.target.value })}
                    />
                    <select
                      value={newSchedule.type}
                      onChange={(e) => setNewSchedule({ ...newSchedule, type: e.target.value as any })}
                      className="p-2 border rounded"
                    >
                      <option value="article">Article</option>
                      <option value="course">Course</option>
                      <option value="lesson">Lesson</option>
                      <option value="livestream">Livestream</option>
                    </select>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <Input
                      type="date"
                      value={newSchedule.date}
                      onChange={(e) => setNewSchedule({ ...newSchedule, date: e.target.value })}
                    />
                    <Input
                      type="time"
                      value={newSchedule.time}
                      onChange={(e) => setNewSchedule({ ...newSchedule, time: e.target.value })}
                    />
                  </div>

                  <div className="flex items-center gap-4">
                    <label className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        checked={newSchedule.recurring}
                        onChange={(e) => setNewSchedule({ ...newSchedule, recurring: e.target.checked })}
                      />
                      Recurring
                    </label>
                    {newSchedule.recurring && (
                      <select
                        value={newSchedule.frequency}
                        onChange={(e) => setNewSchedule({ ...newSchedule, frequency: e.target.value as any })}
                        className="p-2 border rounded"
                      >
                        <option value="daily">Daily</option>
                        <option value="weekly">Weekly</option>
                        <option value="monthly">Monthly</option>
                      </select>
                    )}
                  </div>

                  <Button onClick={addScheduledContent}>
                    <Plus className="h-4 w-4 mr-2" />
                    Schedule Content
                  </Button>
                </CardContent>
              </Card>

              {/* Scheduled Items */}
              <div className="space-y-3">
                {scheduledItems.map((item) => (
                  <Card key={item.id}>
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <h3 className="font-medium">{item.title}</h3>
                          <div className="flex items-center gap-4 text-sm text-gray-600 mt-1">
                            <span className="flex items-center gap-1">
                              <Calendar className="h-3 w-3" />
                              {item.scheduledDate.toLocaleDateString()}
                            </span>
                            <span className="flex items-center gap-1">
                              <Clock className="h-3 w-3" />
                              {item.scheduledDate.toLocaleTimeString()}
                            </span>
                            <Badge variant="outline">{item.type}</Badge>
                            <Badge className={getStatusColor(item.status)}>{item.status}</Badge>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <Button size="sm" variant="ghost">
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button size="sm" variant="ghost">
                            <Play className="h-4 w-4" />
                          </Button>
                          <Button size="sm" variant="ghost">
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="calendar">
              <div className="grid grid-cols-7 gap-2 mb-4">
                {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
                  <div key={day} className="p-2 text-center font-medium bg-gray-100 rounded">
                    {day}
                  </div>
                ))}
              </div>
              <div className="grid grid-cols-7 gap-2">
                {Array.from({ length: 35 }, (_, i) => (
                  <div key={i} className="h-24 p-2 border rounded hover:bg-gray-50">
                    <div className="text-sm text-gray-600">{(i % 31) + 1}</div>
                  </div>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="analytics">
              <div className="grid grid-cols-3 gap-4">
                <Card>
                  <CardContent className="p-4 text-center">
                    <div className="text-2xl font-bold">12</div>
                    <div className="text-sm text-gray-600">Scheduled</div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-4 text-center">
                    <div className="text-2xl font-bold">8</div>
                    <div className="text-sm text-gray-600">Published</div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-4 text-center">
                    <div className="text-2xl font-bold">95%</div>
                    <div className="text-sm text-gray-600">Success Rate</div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  )
}
