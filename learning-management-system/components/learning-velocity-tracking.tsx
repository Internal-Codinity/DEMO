"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"
import { TrendingUp } from "lucide-react"

interface VelocityData {
  date: string
  lessonsCompleted: number
  timeSpent: number
  quizzesCompleted: number
  averageScore: number
}

interface LearningMetrics {
  currentVelocity: number
  averageVelocity: number
  predictedCompletion: Date
  efficiency: number
  consistency: number
  streak: number
}

export function LearningVelocityTracking() {
  const [velocityData, setVelocityData] = useState<VelocityData[]>([])
  const [metrics, setMetrics] = useState<LearningMetrics | null>(null)

  useEffect(() => {
    // Mock data
    setVelocityData([
      { date: "2024-01-01", lessonsCompleted: 3, timeSpent: 120, quizzesCompleted: 2, averageScore: 85 },
      { date: "2024-01-02", lessonsCompleted: 2, timeSpent: 90, quizzesCompleted: 1, averageScore: 88 },
      { date: "2024-01-03", lessonsCompleted: 4, timeSpent: 150, quizzesCompleted: 3, averageScore: 82 },
      { date: "2024-01-04", lessonsCompleted: 1, timeSpent: 60, quizzesCompleted: 1, averageScore: 90 },
      { date: "2024-01-05", lessonsCompleted: 5, timeSpent: 180, quizzesCompleted: 4, averageScore: 87 },
      { date: "2024-01-06", lessonsCompleted: 3, timeSpent: 110, quizzesCompleted: 2, averageScore: 89 },
      { date: "2024-01-07", lessonsCompleted: 2, timeSpent: 80, quizzesCompleted: 1, averageScore: 91 },
    ])

    setMetrics({
      currentVelocity: 2.8,
      averageVelocity: 2.5,
      predictedCompletion: new Date("2024-03-15"),
      efficiency: 87,
      consistency: 78,
      streak: 7,
    })
  }, [])

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5" />
            Learning Velocity Tracking
          </CardTitle>
          <CardDescription>Monitor pace and predict completion times</CardDescription>
        </CardHeader>
        <CardContent>
          {metrics && (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
              <Card className="p-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-600">{metrics.currentVelocity}</div>
                  <div className="text-sm text-muted-foreground">Lessons/Day</div>
                </div>
              </Card>
              <Card className="p-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-600">{metrics.efficiency}%</div>
                  <div className="text-sm text-muted-foreground">Efficiency</div>
                </div>
              </Card>
              <Card className="p-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-purple-600">{metrics.streak}</div>
                  <div className="text-sm text-muted-foreground">Day Streak</div>
                </div>
              </Card>
              <Card className="p-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-orange-600">{metrics.consistency}%</div>
                  <div className="text-sm text-muted-foreground">Consistency</div>
                </div>
              </Card>
            </div>
          )}

          <div className="grid gap-6">
            <Card className="p-4">
              <h3 className="text-lg font-semibold mb-4">Daily Learning Activity</h3>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={velocityData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="date" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="lessonsCompleted" fill="#3B82F6" name="Lessons" />
                  <Bar dataKey="quizzesCompleted" fill="#10B981" name="Quizzes" />
                </BarChart>
              </ResponsiveContainer>
            </Card>

            <Card className="p-4">
              <h3 className="text-lg font-semibold mb-4">Time Spent & Performance</h3>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={velocityData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="date" />
                  <YAxis />
                  <Tooltip />
                  <Line type="monotone" dataKey="timeSpent" stroke="#F59E0B" name="Time (min)" />
                  <Line type="monotone" dataKey="averageScore" stroke="#EF4444" name="Score %" />
                </LineChart>
              </ResponsiveContainer>
            </Card>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
