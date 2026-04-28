"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { TrendingUp, Target, Clock, Zap, Trophy, Star, Brain, Activity } from "lucide-react"

interface ProgressScore {
  overall: number
  consistency: number
  efficiency: number
  quality: number
  engagement: number
  growth: number
}

interface ScoreBreakdown {
  category: string
  score: number
  maxScore: number
  factors: {
    name: string
    value: number
    weight: number
    description: string
  }[]
}

export function ProgressScoringSystem() {
  const [currentScore, setCurrentScore] = useState<ProgressScore>({
    overall: 78,
    consistency: 85,
    efficiency: 72,
    quality: 80,
    engagement: 75,
    growth: 82,
  })

  const [scoreHistory, setScoreHistory] = useState([
    { date: "Week 1", score: 65 },
    { date: "Week 2", score: 70 },
    { date: "Week 3", score: 75 },
    { date: "Week 4", score: 78 },
  ])

  const [scoreBreakdown] = useState<ScoreBreakdown[]>([
    {
      category: "Consistency",
      score: 85,
      maxScore: 100,
      factors: [
        { name: "Daily Activity", value: 90, weight: 0.4, description: "Active 6/7 days this week" },
        { name: "Goal Completion", value: 80, weight: 0.3, description: "Completed 4/5 weekly goals" },
        { name: "Study Streak", value: 85, weight: 0.3, description: "12-day learning streak" },
      ],
    },
    {
      category: "Efficiency",
      score: 72,
      maxScore: 100,
      factors: [
        { name: "Focus Time", value: 75, weight: 0.4, description: "Average 85% focus during sessions" },
        { name: "Time Management", value: 70, weight: 0.3, description: "Completed tasks within estimated time" },
        { name: "Distraction Control", value: 70, weight: 0.3, description: "3 distractions per hour average" },
      ],
    },
    {
      category: "Quality",
      score: 80,
      maxScore: 100,
      factors: [
        { name: "Project Quality", value: 85, weight: 0.4, description: "High-quality project submissions" },
        { name: "Code Reviews", value: 78, weight: 0.3, description: "Positive peer feedback" },
        { name: "Best Practices", value: 77, weight: 0.3, description: "Following coding standards" },
      ],
    },
  ])

  const getScoreColor = (score: number) => {
    if (score >= 90) return "text-green-600"
    if (score >= 80) return "text-blue-600"
    if (score >= 70) return "text-yellow-600"
    if (score >= 60) return "text-orange-600"
    return "text-red-600"
  }

  const getScoreGrade = (score: number) => {
    if (score >= 95) return "A+"
    if (score >= 90) return "A"
    if (score >= 85) return "A-"
    if (score >= 80) return "B+"
    if (score >= 75) return "B"
    if (score >= 70) return "B-"
    if (score >= 65) return "C+"
    if (score >= 60) return "C"
    return "D"
  }

  const calculateTrend = () => {
    if (scoreHistory.length < 2) return 0
    const recent = scoreHistory.slice(-2)
    return recent[1].score - recent[0].score
  }

  const trend = calculateTrend()

  return (
    <div className="space-y-6">
      {/* Overall Score */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <Trophy className="h-5 w-5" />
                Progress Score
              </CardTitle>
              <CardDescription>Your overall learning performance this week</CardDescription>
            </div>
            <div className="text-right">
              <div className={`text-4xl font-bold ${getScoreColor(currentScore.overall)}`}>{currentScore.overall}</div>
              <div className="text-sm text-muted-foreground">Grade: {getScoreGrade(currentScore.overall)}</div>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <Progress value={currentScore.overall} className="h-3" />

            <div className="flex items-center justify-between text-sm">
              <span>Weekly Progress</span>
              <div className="flex items-center gap-2">
                <TrendingUp className={`h-4 w-4 ${trend >= 0 ? "text-green-500" : "text-red-500"}`} />
                <span className={trend >= 0 ? "text-green-600" : "text-red-600"}>
                  {trend >= 0 ? "+" : ""}
                  {trend} points
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 pt-4 border-t">
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600">{currentScore.consistency}</div>
                <div className="text-xs text-muted-foreground">Consistency</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600">{currentScore.efficiency}</div>
                <div className="text-xs text-muted-foreground">Efficiency</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-purple-600">{currentScore.quality}</div>
                <div className="text-xs text-muted-foreground">Quality</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-orange-600">{currentScore.engagement}</div>
                <div className="text-xs text-muted-foreground">Engagement</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-pink-600">{currentScore.growth}</div>
                <div className="text-xs text-muted-foreground">Growth</div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Tabs defaultValue="breakdown">
        <TabsList>
          <TabsTrigger value="breakdown">Score Breakdown</TabsTrigger>
          <TabsTrigger value="history">History</TabsTrigger>
          <TabsTrigger value="insights">Insights</TabsTrigger>
        </TabsList>

        <TabsContent value="breakdown" className="space-y-4">
          {scoreBreakdown.map((category) => (
            <Card key={category.category}>
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg">{category.category}</CardTitle>
                  <div className="flex items-center gap-2">
                    <span className={`text-2xl font-bold ${getScoreColor(category.score)}`}>{category.score}</span>
                    <span className="text-muted-foreground">/ {category.maxScore}</span>
                  </div>
                </div>
                <Progress value={category.score} className="mt-2" />
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {category.factors.map((factor) => (
                    <div key={factor.name} className="flex items-center justify-between">
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <span className="font-medium">{factor.name}</span>
                          <span className="text-sm text-muted-foreground">
                            {factor.value} × {Math.round(factor.weight * 100)}%
                          </span>
                        </div>
                        <p className="text-sm text-muted-foreground">{factor.description}</p>
                        <Progress value={factor.value} className="mt-1 h-1" />
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </TabsContent>

        <TabsContent value="history" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Score History</CardTitle>
              <CardDescription>Your progress over time</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {scoreHistory.map((entry, index) => (
                  <div key={entry.date} className="flex items-center justify-between p-3 border rounded-lg">
                    <span className="font-medium">{entry.date}</span>
                    <div className="flex items-center gap-2">
                      <span className={`font-bold ${getScoreColor(entry.score)}`}>{entry.score}</span>
                      {index > 0 && (
                        <Badge variant="outline" className="text-xs">
                          {entry.score - scoreHistory[index - 1].score >= 0 ? "+" : ""}
                          {entry.score - scoreHistory[index - 1].score}
                        </Badge>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="insights" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Brain className="h-5 w-5" />
                  Strengths
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <Star className="h-4 w-4 text-yellow-500" />
                    <span className="text-sm">Excellent consistency - 12 day streak!</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Star className="h-4 w-4 text-yellow-500" />
                    <span className="text-sm">High-quality project submissions</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Star className="h-4 w-4 text-yellow-500" />
                    <span className="text-sm">Strong growth trajectory</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="h-5 w-5" />
                  Areas for Improvement
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <Activity className="h-4 w-4 text-orange-500" />
                    <span className="text-sm">Reduce distractions during focus sessions</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-orange-500" />
                    <span className="text-sm">Improve time estimation accuracy</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Zap className="h-4 w-4 text-orange-500" />
                    <span className="text-sm">Increase engagement with community features</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Recommendations</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
                  <h4 className="font-medium text-blue-900">Focus on Efficiency</h4>
                  <p className="text-sm text-blue-700">
                    Try the Pomodoro technique with 25-minute focused sessions to improve your efficiency score.
                  </p>
                </div>
                <div className="p-3 bg-green-50 border border-green-200 rounded-lg">
                  <h4 className="font-medium text-green-900">Maintain Your Streak</h4>
                  <p className="text-sm text-green-700">
                    You're doing great with consistency! Keep up your daily learning habit.
                  </p>
                </div>
                <div className="p-3 bg-purple-50 border border-purple-200 rounded-lg">
                  <h4 className="font-medium text-purple-900">Engage with Community</h4>
                  <p className="text-sm text-purple-700">
                    Participate in code reviews and discussions to boost your engagement score.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
