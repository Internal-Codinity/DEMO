"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Calendar } from "@/components/ui/calendar"
import { TimetableDay } from "@/components/timetable-day"
import { TimetableWeek } from "@/components/timetable-week"

export default function TimetablePage() {
  const [date, setDate] = useState<Date | undefined>(new Date())

  return (
    <div className="container py-6 space-y-6">
      <div className="flex flex-col md:flex-row gap-6">
        <div className="w-full md:w-80 space-y-6">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle>Calendar</CardTitle>
            </CardHeader>
            <CardContent>
              <Calendar mode="single" selected={date} onSelect={setDate} className="rounded-md border" />
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle>Study Stats</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm">Today</span>
                  <span className="font-medium">2.5 hours</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">This Week</span>
                  <span className="font-medium">12.5 hours</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">This Month</span>
                  <span className="font-medium">45 hours</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">Streak</span>
                  <span className="font-medium">7 days</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle>Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button className="w-full" variant="outline">
                Add Study Session
              </Button>
              <Button className="w-full" variant="outline">
                Reschedule Tasks
              </Button>
              <Button className="w-full" variant="outline">
                Export Calendar
              </Button>
            </CardContent>
          </Card>
        </div>

        <div className="flex-1">
          <Tabs defaultValue="day">
            <div className="flex justify-between items-center mb-4">
              <TabsList>
                <TabsTrigger value="day">Day</TabsTrigger>
                <TabsTrigger value="week">Week</TabsTrigger>
                <TabsTrigger value="month">Month</TabsTrigger>
              </TabsList>

              <div className="flex gap-2">
                <Button variant="outline" size="sm">
                  Today
                </Button>
                <Button variant="outline" size="sm">
                  Sync Calendar
                </Button>
              </div>
            </div>

            <TabsContent value="day">
              <TimetableDay date={date} />
            </TabsContent>

            <TabsContent value="week">
              <TimetableWeek date={date} />
            </TabsContent>

            <TabsContent value="month">
              <Card>
                <CardContent className="p-6">
                  <div className="text-center py-12 text-muted-foreground">Month view coming soon</div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  )
}
