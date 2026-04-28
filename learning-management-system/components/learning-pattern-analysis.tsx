"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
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
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
} from "recharts"
import { Brain, Clock, Calendar, Activity } from "lucide-react"

interface LearningPattern {
  userId: string
  optimalStudyTimes: string[]
  preferredSessionLength: number
  averageBreakTime: number
  peakPerformanceHours: number[]
  learningStyle: "visual" | "auditory" | "kinesthetic" | "reading"
  attentionSpan: number
  retentionRate: number
  preferredDifficulty: "easy" | "medium" | "hard"
  motivationFactors: string[]
}

interface StudySession {
  id: string
  startTime: Date
  endTime: Date
  duration: number
  performance: number
  focus: number
  retention: number
  contentType: string
  difficulty: number
  breaks: number
}

interface TimeAnalysis {
  hour: number
  performance: number
  focus: number
  sessions: number
}

export function LearningPatternAnalysis() {
  const [patterns, setPatterns] = useState<LearningPattern | null>(null)
  const [sessions, setSessions] = useState<StudySession[]>([])
  const [timeAnalysis, setTimeAnalysis] = useState<TimeAnalysis[]>([])
  const [selectedPeriod, setSelectedPeriod] = useState<"week" | "month" | "quarter">("month")

  useEffect(() => {
    // Mock data
    setPatterns({
      userId: "current-user",
      optimalStudyTimes: ["09:00", "14:00", "19:00"],
      preferredSessionLength: 45,
      averageBreakTime: 15,
      peakPerformanceHours: [9, 10, 14, 15, 19, 20],
      learningStyle: "visual",
      attentionSpan: 35,
      retentionRate: 78,
      preferredDifficulty: "medium",
      motivationFactors: ["Progress tracking", "Gamification", "Social learning", "Immediate feedback"],
    })

    setSessions([
      {
        id: "1",
        startTime: new Date("2024-01-15T09:00:00"),
        endTime: new Date("2024-01-15T10:30:00"),
        duration: 90,
        performance: 85,
        focus: 90,
        retention: 82,
        contentType: "video",
        difficulty: 3,
        breaks: 2,
      },
      {
        id: "2",
        startTime: new Date("2024-01-15T14:00:00"),
        endTime: new Date("2024-01-15T15:00:00"),
        duration: 60,
        performance: 92,
        focus: 88,
        retention: 85,
        contentType: "interactive",
        difficulty: 4,
        breaks: 1,
      },
      {
        id: "3",
        startTime: new Date("2024-01-15T21:00:00"),
        endTime: new Date("2024-01-15T22:00:00"),
        duration: 60,
        performance: 65,
        focus: 60,
        retention: 58,
        contentType: "reading",
        difficulty: 2,
        breaks: 3,
      },
    ])

    setTimeAnalysis([
      { hour: 8, performance: 70, focus: 65, sessions: 5 },
      { hour: 9, performance: 85, focus: 90, sessions: 12 },
      { hour: 10, performance: 88, focus: 85, sessions: 15 },
      { hour: 11, performance: 75, focus: 70, sessions: 8 },
      { hour: 12, performance: 60, focus: 55, sessions: 3 },
      { hour: 13, performance: 65, focus: 60, sessions: 4 },
      { hour: 14, performance: 90, focus: 88, sessions: 18 },
      { hour: 15, performance: 85, focus: 82, sessions: 14 },
      { hour: 16, performance: 78, focus: 75, sessions: 10 },
      { hour: 17, performance: 70, focus: 68, sessions: 6 },
      { hour: 18, performance: 72, focus: 70, sessions: 7 },
      { hour: 19, performance: 88, focus: 85, sessions: 16 },
      { hour: 20, performance: 82, focus: 80, sessions: 11 },
      { hour: 21, performance: 65, focus: 60, sessions: 8 },
      { hour: 22, performance: 55, focus: 50, sessions: 4 },
    ])
  }, [])

  const weeklyPattern = [
    { day: "Mon", performance: 85, focus: 82, sessions: 3 },
    { day: "Tue", performance: 88, focus: 85, sessions: 4 },
    { day: "Wed", performance: 82, focus: 80, sessions: 3 },
    { day: "Thu", performance: 90, focus: 88, sessions: 5 },
    { day: "Fri", performance: 75, focus: 72, sessions: 2 },
    { day: "Sat", performance: 78, focus: 75, sessions: 2 },
    { day: "Sun", performance: 80, focus: 78, sessions: 3 },
  ]

  const learningStyleData = [
    { subject: "Visual", A: 85, fullMark: 100 },
    { subject: "Auditory", A: 65, fullMark: 100 },
    { subject: "Kinesthetic", A: 70, fullMark: 100 },
    { subject: "Reading", A: 75, fullMark: 100 },
    { subject: "Social", A: 80, fullMark: 100 },
    { subject: "Solitary", A: 90, fullMark: 100 },
  ]

  const getStyleColor = (style: string) => {
    switch (style) {
      case "visual":
        return "text-blue-600"
      case "auditory":
        return "text-green-600"
      case "kinesthetic":
        return "text-purple-600"
      case "reading":
        return "text-orange-600"
      default:
        return "text-gray-600"
    }
  }

  const getOptimalTimeRecommendations = () => {
    const topHours = timeAnalysis
      .filter((t) => t.sessions >= 5)
      .sort((a, b) => b.performance + b.focus - (a.performance + a.focus))
      .slice(0, 3)

    return topHours.map((t) => `${t.hour}:00`)
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Brain className="h-5 w-5" />
            Learning Pattern Analysis
          </CardTitle>
          <CardDescription>Identify optimal study times and methods</CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="overview" className="w-full">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="timing">Timing Analysis</TabsTrigger>
              <TabsTrigger value="style">Learning Style</TabsTrigger>
              <TabsTrigger value="recommendations">Recommendations</TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="space-y-6">
              {patterns && (
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <Card className="p-4 text-center">
                    <Clock className="h-8 w-8 text-blue-500 mx-auto mb-2" />
                    <div className="text-2xl font-bold text-blue-600">{patterns.preferredSessionLength}min</div>
                    <div className="text-sm text-gray-600">Optimal Session</div>
                  </Card>
                  <Card className="p-4 text-center">
                    <Activity className="h-8 w-8 text-green-500 mx-auto mb-2" />
                    <div className="text-2xl font-bold text-green-600">{patterns.attentionSpan}min</div>
                    <div className="text-sm text-gray-600">Attention Span</div>
                  </Card>
                  <Card className="p-4 text-center">
                    <Brain className="h-8 w-8 text-purple-500 mx-auto mb-2" />
                    <div className="text-2xl font-bold text-purple-600">{patterns.retentionRate}%</div>
                    <div className="text-sm text-gray-600">Retention Rate</div>
                  </Card>
                  <Card className="p-4 text-center">
                    <Calendar className="h-8 w-8 text-orange-500 mx-auto mb-2" />
                    <div className="text-2xl font-bold text-orange-600">{patterns.averageBreakTime}min</div>
                    <div className="text-sm text-gray-600">Break Time</div>
                  </Card>
                </div>
              )}

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card className="p-4">
                  <h3 className="text-lg font-semibold mb-4">Weekly Performance Pattern</h3>
                  <ResponsiveContainer width="100%" height={250}>
                    <LineChart data={weeklyPattern}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="day" />
                      <YAxis />
                      <Tooltip />
                      <Line type="monotone" dataKey="performance" stroke="#3B82F6" name="Performance" />
                      <Line type="monotone" dataKey="focus" stroke="#10B981" name="Focus" />
                    </LineChart>
                  </ResponsiveContainer>
                </Card>

                <Card className="p-4">
                  <h3 className="text-lg font-semibold mb-4">Learning Preferences</h3>
                  {patterns && (
                    <div className="space-y-4">
                      <div>
                        <span className="font-medium">Learning Style:</span>
                        <Badge className={`ml-2 ${getStyleColor(patterns.learningStyle)}`}>
                          {patterns.learningStyle}
                        </Badge>
                      </div>
                      <div>
                        <span className="font-medium">Preferred Difficulty:</span>
                        <Badge variant="outline" className="ml-2">
                          {patterns.preferredDifficulty}
                        </Badge>
                      </div>
                      <div>
                        <span className="font-medium">Optimal Study Times:</span>
                        <div className="flex gap-2 mt-1">
                          {patterns.optimalStudyTimes.map((time, index) => (
                            <Badge key={index} variant="secondary">
                              {time}
                            </Badge>
                          ))}
                        </div>
                      </div>
                      <div>
                        <span className="font-medium">Motivation Factors:</span>
                        <div className="flex flex-wrap gap-2 mt-1">
                          {patterns.motivationFactors.map((factor, index) => (
                            <Badge key={index} variant="outline" className="text-xs">
                              {factor}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="timing" className="space-y-6">
              <Card className="p-4">
                <h3 className="text-lg font-semibold mb-4">Hourly Performance Analysis</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={timeAnalysis}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="hour" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="performance" fill="#3B82F6" name="Performance" />
                    <Bar dataKey="focus" fill="#10B981" name="Focus" />
                  </BarChart>
                </ResponsiveContainer>
              </Card>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card className="p-4">
                  <h3 className="text-lg font-semibold mb-4">Peak Performance Hours</h3>
                  {patterns && (
                    <div className="space-y-3">
                      {patterns.peakPerformanceHours.map((hour) => {
                        const analysis = timeAnalysis.find((t) => t.hour === hour)
                        return (
                          <div key={hour} className="flex justify-between items-center p-3 bg-green-50 rounded-lg">
                            <span className="font-medium">
                              {hour}:00 - {hour + 1}:00
                            </span>
                            <div className="text-right">
                              <div className="text-sm text-green-600 font-medium">
                                {analysis?.performance}% performance
                              </div>
                              <div className="text-xs text-gray-500">{analysis?.sessions} sessions</div>
                            </div>
                          </div>
                        )
                      })}
                    </div>
                  )}
                </Card>

                <Card className="p-4">
                  <h3 className="text-lg font-semibold mb-4">Session Duration Analysis</h3>
                  <div className="space-y-4">
                    <div className="p-3 border rounded-lg">
                      <div className="flex justify-between items-center">
                        <span>Short Sessions (&lt; 30 min)</span>
                        <Badge variant="outline">65% avg performance</Badge>
                      </div>
                    </div>
                    <div className="p-3 border rounded-lg bg-green-50">
                      <div className="flex justify-between items-center">
                        <span>Medium Sessions (30-60 min)</span>
                        <Badge variant="default">85% avg performance</Badge>
                      </div>
                    </div>
                    <div className="p-3 border rounded-lg">
                      <div className="flex justify-between items-center">
                        <span>Long Sessions (&gt; 60 min)</span>
                        <Badge variant="outline">72% avg performance</Badge>
                      </div>
                    </div>
                  </div>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="style" className="space-y-6">
              <Card className="p-4">
                <h3 className="text-lg font-semibold mb-4">Learning Style Profile</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <RadarChart data={learningStyleData}>
                    <PolarGrid />
                    <PolarAngleAxis dataKey="subject" />
                    <PolarRadiusAxis angle={90} domain={[0, 100]} />
                    <Radar name="Effectiveness" dataKey="A" stroke="#3B82F6" fill="#3B82F6" fillOpacity={0.3} />
                  </RadarChart>
                </ResponsiveContainer>
              </Card>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card className="p-4">
                  <h3 className="text-lg font-semibold mb-4">Content Type Preferences</h3>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span>Video Content</span>
                      <div className="flex items-center gap-2">
                        <div className="w-24 bg-gray-200 rounded-full h-2">
                          <div className="bg-blue-600 h-2 rounded-full" style={{ width: "85%" }}></div>
                        </div>
                        <span className="text-sm">85%</span>
                      </div>
                    </div>
                    <div className="flex justify-between items-center">
                      <span>Interactive Exercises</span>
                      <div className="flex items-center gap-2">
                        <div className="w-24 bg-gray-200 rounded-full h-2">
                          <div className="bg-green-600 h-2 rounded-full" style={{ width: "92%" }}></div>
                        </div>
                        <span className="text-sm">92%</span>
                      </div>
                    </div>
                    <div className="flex justify-between items-center">
                      <span>Reading Materials</span>
                      <div className="flex items-center gap-2">
                        <div className="w-24 bg-gray-200 rounded-full h-2">
                          <div className="bg-orange-600 h-2 rounded-full" style={{ width: "70%" }}></div>
                        </div>
                        <span className="text-sm">70%</span>
                      </div>
                    </div>
                    <div className="flex justify-between items-center">
                      <span>Audio Content</span>
                      <div className="flex items-center gap-2">
                        <div className="w-24 bg-gray-200 rounded-full h-2">
                          <div className="bg-purple-600 h-2 rounded-full" style={{ width: "65%" }}></div>
                        </div>
                        <span className="text-sm">65%</span>
                      </div>
                    </div>
                  </div>
                </Card>

                <Card className="p-4">
                  <h3 className="text-lg font-semibold mb-4">Environmental Factors</h3>
                  <div className="space-y-3">
                    <div className="p-3 border rounded-lg">
                      <div className="font-medium">Optimal Environment</div>
                      <div className="text-sm text-gray-600">Quiet space with natural light</div>
                    </div>
                    <div className="p-3 border rounded-lg">
                      <div className="font-medium">Background Noise</div>
                      <div className="text-sm text-gray-600">Low instrumental music preferred</div>
                    </div>
                    <div className="p-3 border rounded-lg">
                      <div className="font-medium">Device Preference</div>
                      <div className="text-sm text-gray-600">Desktop for complex tasks, mobile for review</div>
                    </div>
                    <div className="p-3 border rounded-lg">
                      <div className="font-medium">Social Learning</div>
                      <div className="text-sm text-gray-600">Performs 15% better in group settings</div>
                    </div>
                  </div>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="recommendations" className="space-y-6">
              <div className="grid gap-6">
                <Card className="p-6 bg-blue-50">
                  <h3 className="text-lg font-semibold mb-4 text-blue-800">Personalized Recommendations</h3>
                  <div className="space-y-4">
                    <div className="p-4 bg-white rounded-lg">
                      <h4 className="font-medium text-blue-700">Optimal Study Schedule</h4>
                      <p className="text-sm text-gray-600 mt-1">
                        Schedule your most challenging topics during peak hours:{" "}
                        {getOptimalTimeRecommendations().join(", ")}
                      </p>
                    </div>
                    <div className="p-4 bg-white rounded-lg">
                      <h4 className="font-medium text-blue-700">Session Structure</h4>
                      <p className="text-sm text-gray-600 mt-1">
                        Aim for 45-minute sessions with 15-minute breaks for optimal retention and focus
                      </p>
                    </div>
                    <div className="p-4 bg-white rounded-lg">
                      <h4 className="font-medium text-blue-700">Content Format</h4>
                      <p className="text-sm text-gray-600 mt-1">
                        Prioritize interactive exercises and video content for better engagement
                      </p>
                    </div>
                  </div>
                </Card>

                <Card className="p-6 bg-green-50">
                  <h3 className="text-lg font-semibold mb-4 text-green-800">Improvement Opportunities</h3>
                  <div className="space-y-4">
                    <div className="p-4 bg-white rounded-lg">
                      <h4 className="font-medium text-green-700">Evening Performance</h4>
                      <p className="text-sm text-gray-600 mt-1">
                        Your performance drops significantly after 9 PM. Consider moving late sessions earlier.
                      </p>
                    </div>
                    <div className="p-4 bg-white rounded-lg">
                      <h4 className="font-medium text-green-700">Reading Comprehension</h4>
                      <p className="text-sm text-gray-600 mt-1">
                        Try combining reading with visual aids or note-taking to improve retention.
                      </p>
                    </div>
                    <div className="p-4 bg-white rounded-lg">
                      <h4 className="font-medium text-green-700">Break Management</h4>
                      <p className="text-sm text-gray-600 mt-1">
                        You take more breaks during difficult content. Try the Pomodoro technique for better focus.
                      </p>
                    </div>
                  </div>
                </Card>

                <Card className="p-6 bg-purple-50">
                  <h3 className="text-lg font-semibold mb-4 text-purple-800">Weekly Goals</h3>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3 p-3 bg-white rounded-lg">
                      <input type="checkbox" className="rounded" />
                      <span className="text-sm">
                        Study during peak hours (9-10 AM, 2-3 PM) at least 4 times this week
                      </span>
                    </div>
                    <div className="flex items-center gap-3 p-3 bg-white rounded-lg">
                      <input type="checkbox" className="rounded" />
                      <span className="text-sm">Try one new interactive learning format</span>
                    </div>
                    <div className="flex items-center gap-3 p-3 bg-white rounded-lg">
                      <input type="checkbox" className="rounded" />
                      <span className="text-sm">Maintain 45-minute session length for focused topics</span>
                    </div>
                    <div className="flex items-center gap-3 p-3 bg-white rounded-lg">
                      <input type="checkbox" className="rounded" />
                      <span className="text-sm">Avoid studying after 9 PM for 5 days</span>
                    </div>
                  </div>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  )
}
