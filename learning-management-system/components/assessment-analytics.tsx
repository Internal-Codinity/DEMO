"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts"
import { Target, AlertTriangle, CheckCircle, BarChart3 } from "lucide-react"

interface AssessmentData {
  id: string
  name: string
  type: "quiz" | "assignment" | "project" | "exam"
  scores: number[]
  averageScore: number
  completionRate: number
  difficulty: number
  timeSpent: number[]
  commonMistakes: string[]
  learningGaps: string[]
  date: Date
}

interface LearningAnalytics {
  overallPerformance: number
  improvementTrend: number
  strongAreas: string[]
  weakAreas: string[]
  recommendedActions: string[]
}

export function AssessmentAnalytics() {
  const [assessments, setAssessments] = useState<AssessmentData[]>([])
  const [analytics, setAnalytics] = useState<LearningAnalytics | null>(null)
  const [selectedPeriod, setSelectedPeriod] = useState<"week" | "month" | "quarter">("month")

  useEffect(() => {
    // Mock data
    setAssessments([
      {
        id: "1",
        name: "React Fundamentals Quiz",
        type: "quiz",
        scores: [85, 78, 92, 88, 76, 90, 82],
        averageScore: 84.4,
        completionRate: 95,
        difficulty: 3,
        timeSpent: [15, 18, 12, 16, 20, 14, 17],
        commonMistakes: ["useState hook usage", "Component lifecycle"],
        learningGaps: ["Advanced hooks", "Performance optimization"],
        date: new Date("2024-01-15"),
      },
      {
        id: "2",
        name: "JavaScript ES6 Assignment",
        type: "assignment",
        scores: [92, 88, 85, 90, 87, 94, 89],
        averageScore: 89.3,
        completionRate: 88,
        difficulty: 4,
        timeSpent: [45, 52, 38, 48, 55, 42, 50],
        commonMistakes: ["Arrow functions", "Destructuring"],
        learningGaps: ["Async/await patterns", "Module systems"],
        date: new Date("2024-01-20"),
      },
      {
        id: "3",
        name: "Final Project",
        type: "project",
        scores: [88, 92, 85, 90, 87, 93, 89],
        averageScore: 89.1,
        completionRate: 92,
        difficulty: 5,
        timeSpent: [120, 135, 110, 125, 140, 115, 130],
        commonMistakes: ["Code organization", "Error handling"],
        learningGaps: ["Testing strategies", "Deployment"],
        date: new Date("2024-01-25"),
      },
    ])

    setAnalytics({
      overallPerformance: 87.6,
      improvementTrend: 12.5,
      strongAreas: ["JavaScript Fundamentals", "Component Design", "Problem Solving"],
      weakAreas: ["Testing", "Performance Optimization", "Advanced Patterns"],
      recommendedActions: [
        "Focus on testing methodologies",
        "Practice performance optimization techniques",
        "Study advanced React patterns",
        "Work on more complex projects",
      ],
    })
  }, [])

  const performanceData = assessments.map((assessment, index) => ({
    name: assessment.name.split(" ")[0],
    score: assessment.averageScore,
    completion: assessment.completionRate,
    difficulty: assessment.difficulty * 20,
  }))

  const trendData = [
    { week: "Week 1", score: 78 },
    { week: "Week 2", score: 82 },
    { week: "Week 3", score: 85 },
    { week: "Week 4", score: 87 },
    { week: "Week 5", score: 89 },
    { week: "Week 6", score: 91 },
  ]

  const difficultyDistribution = [
    { name: "Easy", value: 25, color: "#10B981" },
    { name: "Medium", value: 45, color: "#F59E0B" },
    { name: "Hard", value: 30, color: "#EF4444" },
  ]

  const getPerformanceColor = (score: number) => {
    if (score >= 90) return "text-green-600"
    if (score >= 80) return "text-blue-600"
    if (score >= 70) return "text-yellow-600"
    return "text-red-600"
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BarChart3 className="h-5 w-5" />
            Assessment Analytics
          </CardTitle>
          <CardDescription>Detailed insights into learning gaps and strengths</CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="overview" className="w-full">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="performance">Performance</TabsTrigger>
              <TabsTrigger value="trends">Trends</TabsTrigger>
              <TabsTrigger value="insights">Insights</TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="space-y-6">
              {analytics && (
                <div className="grid grid-cols-2 gap-4">
                  <Card className="p-4">
                    <div className="text-center">
                      <div className={`text-3xl font-bold ${getPerformanceColor(analytics.overallPerformance)}`}>
                        {analytics.overallPerformance}%
                      </div>
                      <div className="text-sm text-muted-foreground">Overall Performance</div>
                    </div>
                  </Card>
                  <Card className="p-4">
                    <div className="text-center">
                      <div className="text-3xl font-bold text-green-600">+{analytics.improvementTrend}%</div>
                      <div className="text-sm text-muted-foreground">Improvement Trend</div>
                    </div>
                  </Card>
                </div>
              )}

              <div className="grid gap-4">
                {assessments.map((assessment) => (
                  <Card key={assessment.id} className="p-4">
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <h4 className="font-semibold">{assessment.name}</h4>
                        <Badge variant="outline">{assessment.type}</Badge>
                      </div>
                      <div className="text-right">
                        <div className={`text-lg font-bold ${getPerformanceColor(assessment.averageScore)}`}>
                          {assessment.averageScore}%
                        </div>
                        <div className="text-sm text-muted-foreground">Average Score</div>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4 mb-3">
                      <div>
                        <div className="text-sm text-muted-foreground">Completion Rate</div>
                        <Progress value={assessment.completionRate} className="h-2 mt-1" />
                        <div className="text-xs text-muted-foreground mt-1">{assessment.completionRate}%</div>
                      </div>
                      <div>
                        <div className="text-sm text-muted-foreground">Difficulty</div>
                        <div className="flex items-center gap-1 mt-1">
                          {[...Array(5)].map((_, i) => (
                            <div
                              key={i}
                              className={`h-2 w-4 rounded ${i < assessment.difficulty ? "bg-primary" : "bg-muted"}`}
                            />
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div>
                        <div className="text-sm font-medium">Common Mistakes:</div>
                        <div className="flex gap-2 mt-1">
                          {assessment.commonMistakes.map((mistake, index) => (
                            <Badge key={index} variant="destructive" className="text-xs">
                              {mistake}
                            </Badge>
                          ))}
                        </div>
                      </div>
                      <div>
                        <div className="text-sm font-medium">Learning Gaps:</div>
                        <div className="flex gap-2 mt-1">
                          {assessment.learningGaps.map((gap, index) => (
                            <Badge key={index} variant="secondary" className="text-xs">
                              {gap}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="performance" className="space-y-6">
              <Card className="p-4">
                <h3 className="text-lg font-semibold mb-4">Performance by Assessment</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={performanceData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="score" fill="#3B82F6" name="Average Score" />
                    <Bar dataKey="completion" fill="#10B981" name="Completion Rate" />
                  </BarChart>
                </ResponsiveContainer>
              </Card>

              <Card className="p-4">
                <h3 className="text-lg font-semibold mb-4">Difficulty Distribution</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={difficultyDistribution}
                      cx="50%"
                      cy="50%"
                      outerRadius={80}
                      dataKey="value"
                      label={({ name, value }) => `${name}: ${value}%`}
                    >
                      {difficultyDistribution.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </Card>
            </TabsContent>

            <TabsContent value="trends" className="space-y-6">
              <Card className="p-4">
                <h3 className="text-lg font-semibold mb-4">Performance Trend</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={trendData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="week" />
                    <YAxis />
                    <Tooltip />
                    <Line
                      type="monotone"
                      dataKey="score"
                      stroke="#3B82F6"
                      strokeWidth={3}
                      dot={{ fill: "#3B82F6", strokeWidth: 2, r: 6 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </Card>
            </TabsContent>

            <TabsContent value="insights" className="space-y-6">
              {analytics && (
                <div className="grid gap-4">
                  <Card className="p-4">
                    <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                      <CheckCircle className="h-5 w-5 text-green-500" />
                      Strong Areas
                    </h3>
                    <div className="space-y-2">
                      {analytics.strongAreas.map((area, index) => (
                        <div key={index} className="flex items-center gap-2">
                          <CheckCircle className="h-4 w-4 text-green-500" />
                          <span>{area}</span>
                        </div>
                      ))}
                    </div>
                  </Card>

                  <Card className="p-4">
                    <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                      <AlertTriangle className="h-5 w-5 text-yellow-500" />
                      Areas for Improvement
                    </h3>
                    <div className="space-y-2">
                      {analytics.weakAreas.map((area, index) => (
                        <div key={index} className="flex items-center gap-2">
                          <AlertTriangle className="h-4 w-4 text-yellow-500" />
                          <span>{area}</span>
                        </div>
                      ))}
                    </div>
                  </Card>

                  <Card className="p-4">
                    <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                      <Target className="h-5 w-5 text-blue-500" />
                      Recommended Actions
                    </h3>
                    <div className="space-y-2">
                      {analytics.recommendedActions.map((action, index) => (
                        <div key={index} className="flex items-center gap-2">
                          <Target className="h-4 w-4 text-blue-500" />
                          <span>{action}</span>
                        </div>
                      ))}
                    </div>
                  </Card>
                </div>
              )}
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  )
}
