"use client"

import { useState } from "react"
import { Calendar, Star, Clock, CheckCircle } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

export default function DailyCodingChallenges() {
  const [todayChallenge] = useState({
    title: "Two Sum Problem",
    difficulty: "Easy",
    timeLimit: "30 min",
    points: 100,
    description: "Find two numbers in an array that add up to a target sum",
    completed: false,
  })

  const [streak] = useState(7)

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Calendar className="h-6 w-6 text-blue-600" />
          Daily Coding Challenge
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-2xl">🔥</span>
              <div>
                <p className="font-semibold">{streak} Day Streak</p>
                <p className="text-sm text-gray-600">Keep it going!</p>
              </div>
            </div>
            <Badge variant="outline">+{todayChallenge.points} XP</Badge>
          </div>

          <Card className="border-2 border-blue-200">
            <CardContent className="p-4">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-semibold">{todayChallenge.title}</h3>
                <Badge variant={todayChallenge.difficulty === "Easy" ? "secondary" : "default"}>
                  {todayChallenge.difficulty}
                </Badge>
              </div>

              <p className="text-sm text-gray-600 mb-3">{todayChallenge.description}</p>

              <div className="flex items-center gap-4 mb-4 text-sm">
                <div className="flex items-center gap-1">
                  <Clock className="h-4 w-4" />
                  <span>{todayChallenge.timeLimit}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Star className="h-4 w-4" />
                  <span>{todayChallenge.points} points</span>
                </div>
              </div>

              <Button className="w-full" disabled={todayChallenge.completed}>
                {todayChallenge.completed ? (
                  <>
                    <CheckCircle className="h-4 w-4 mr-2" />
                    Completed
                  </>
                ) : (
                  "Start Challenge"
                )}
              </Button>
            </CardContent>
          </Card>
        </div>
      </CardContent>
    </Card>
  )
}
