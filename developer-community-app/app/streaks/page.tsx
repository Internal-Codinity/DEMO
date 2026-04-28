"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Calendar } from "@/components/ui/calendar"
import { Flame, Plus, Zap, Trophy, Users } from "lucide-react"
import { streakData } from "@/mock-data/streaks"

export default function StreaksPage() {
  const [date, setDate] = useState<Date | undefined>(new Date())
  const userData = streakData[0] // Sarah's data

  // Create activity map for calendar
  const activityMap = new Map()
  userData.calendar.forEach((day) => {
    activityMap.set(day.date, day.status === "active" ? day.logCount : 0)
  })

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold mb-2">Build Streaks</h1>
        <p className="text-muted">Track your consistency and build momentum with daily coding streaks.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader className="p-4 pb-0">
            <h3 className="font-semibold">Current Streak</h3>
          </CardHeader>
          <CardContent className="p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="h-12 w-12 rounded-full bg-card flex items-center justify-center">
                <Flame className="h-6 w-6 text-accent-orange" />
              </div>
              <div>
                <p className="text-3xl font-bold">{userData.currentStreak}</p>
                <p className="text-sm text-muted">days</p>
              </div>
            </div>
            <Button variant="outline" size="sm">
              Log Today
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="p-4 pb-0">
            <h3 className="font-semibold">Longest Streak</h3>
          </CardHeader>
          <CardContent className="p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="h-12 w-12 rounded-full bg-card flex items-center justify-center">
                <Trophy className="h-6 w-6 text-accent-purple" />
              </div>
              <div>
                <p className="text-3xl font-bold">{userData.longestStreak}</p>
                <p className="text-sm text-muted">days</p>
              </div>
            </div>
            <div>
              <Badge>Personal Best</Badge>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="p-4 pb-0">
            <h3 className="font-semibold">Total Build Days</h3>
          </CardHeader>
          <CardContent className="p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="h-12 w-12 rounded-full bg-card flex items-center justify-center">
                <Zap className="h-6 w-6 text-accent-blue" />
              </div>
              <div>
                <p className="text-3xl font-bold">{userData.totalDays}</p>
                <p className="text-sm text-muted">days</p>
              </div>
            </div>
            <div>
              <Badge variant="outline">Lifetime</Badge>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <Card>
          <CardHeader className="p-4 pb-0">
            <h3 className="font-semibold">Activity Calendar</h3>
          </CardHeader>
          <CardContent className="p-4">
            <Calendar
              mode="default"
              selected={date}
              onSelect={setDate}
              className="rounded-md border"
              modifiers={{
                active: (date) => {
                  const dateStr = date.toISOString().split("T")[0]
                  return activityMap.has(dateStr) && activityMap.get(dateStr) > 0
                },
              }}
              modifiersClassNames={{
                active: "bg-accent-orange text-white",
              }}
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="p-4 pb-0">
            <div className="flex justify-between items-center">
              <h3 className="font-semibold">Challenges</h3>
              <Button variant="ghost" size="sm">
                <Plus className="h-4 w-4" />
              </Button>
            </div>
          </CardHeader>
          <CardContent className="p-4 space-y-6">
            {userData.challenges.map((challenge) => (
              <div key={challenge.id} className="space-y-2">
                <div className="flex justify-between items-center">
                  <h4 className="font-medium">{challenge.name}</h4>
                  <Badge variant={challenge.progress >= challenge.target ? "default" : "outline"}>
                    {challenge.progress} / {challenge.target} days
                  </Badge>
                </div>
                <Progress value={(challenge.progress / challenge.target) * 100} className="h-2" />
                <p className="text-sm text-muted">
                  Started on {formatDate(challenge.startDate)} • Ends on {formatDate(challenge.endDate)}
                </p>
              </div>
            ))}

            <Card className="border border-dashed border-border p-6 flex flex-col items-center justify-center text-center space-y-4">
              <p className="text-muted">Join or create a challenge to keep yourself motivated.</p>
              <Button className="button-primary text-white">Find Challenges</Button>
            </Card>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader className="p-4 pb-0">
          <div className="flex justify-between items-center">
            <h3 className="font-semibold flex items-center gap-2">
              <Users className="h-5 w-5" />
              <span>Accountability Partners</span>
            </h3>
            <Button variant="outline" size="sm">
              Add Partner
            </Button>
          </div>
        </CardHeader>
        <CardContent className="p-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {userData.partners.map((partner) => (
              <Card key={partner.userId} className="p-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Avatar>
                    <AvatarImage src={partner.avatar || "/placeholder.svg"} alt={partner.username} />
                    <AvatarFallback>{partner.username[0]}</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-medium">@{partner.username}</p>
                    <div className="flex items-center gap-1 text-sm text-muted">
                      <Flame className="h-3 w-3 text-accent-orange" />
                      <span>{partner.currentStreak} day streak</span>
                    </div>
                  </div>
                </div>
                <Button variant="ghost" size="sm">
                  Message
                </Button>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

function formatDate(dateString: string) {
  const date = new Date(dateString)
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(date)
}
