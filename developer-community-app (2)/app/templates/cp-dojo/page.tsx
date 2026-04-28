"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Separator } from "@/components/ui/separator"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Code,
  Trophy,
  Clock,
  Target,
  CheckCircle,
  Play,
  Pause,
  RotateCcw,
  Send,
  Award,
  Zap,
  Brain,
  Star,
  Timer,
  BookOpen,
  Sword,
} from "lucide-react"

interface Problem {
  id: string
  title: string
  difficulty: "easy" | "medium" | "hard"
  category: string
  description: string
  examples: { input: string; output: string; explanation?: string }[]
  constraints: string[]
  timeLimit: number
  memoryLimit: number
  solved: boolean
  attempts: number
  bestTime?: number
}

interface Contest {
  id: string
  name: string
  startTime: Date
  duration: number
  problems: Problem[]
  participants: number
  status: "upcoming" | "live" | "ended"
}

interface Submission {
  id: string
  problemId: string
  code: string
  language: string
  status: "accepted" | "wrong-answer" | "time-limit" | "runtime-error" | "compilation-error"
  runtime?: number
  memory?: number
  timestamp: Date
}

export default function CPDojoTemplate() {
  const [activeTab, setActiveTab] = useState("problems")
  const [selectedProblem, setSelectedProblem] = useState<Problem | null>(null)
  const [code, setCode] = useState("")
  const [language, setLanguage] = useState("cpp")
  const [isRunning, setIsRunning] = useState(false)
  const [timer, setTimer] = useState(0)
  const [isTimerRunning, setIsTimerRunning] = useState(false)

  const [problems] = useState<Problem[]>([
    {
      id: "1",
      title: "Two Sum",
      difficulty: "easy",
      category: "Array",
      description:
        "Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target.",
      examples: [
        {
          input: "nums = [2,7,11,15], target = 9",
          output: "[0,1]",
          explanation: "Because nums[0] + nums[1] == 9, we return [0, 1].",
        },
      ],
      constraints: ["2 <= nums.length <= 10^4", "-10^9 <= nums[i] <= 10^9", "-10^9 <= target <= 10^9"],
      timeLimit: 1000,
      memoryLimit: 256,
      solved: true,
      attempts: 3,
      bestTime: 245,
    },
    {
      id: "2",
      title: "Longest Palindromic Substring",
      difficulty: "medium",
      category: "String",
      description: "Given a string s, return the longest palindromic substring in s.",
      examples: [
        {
          input: 's = "babad"',
          output: '"bab"',
          explanation: 'Note: "aba" is also a valid answer.',
        },
      ],
      constraints: ["1 <= s.length <= 1000", "s consist of only digits and English letters"],
      timeLimit: 2000,
      memoryLimit: 512,
      solved: false,
      attempts: 1,
    },
    {
      id: "3",
      title: "Median of Two Sorted Arrays",
      difficulty: "hard",
      category: "Binary Search",
      description:
        "Given two sorted arrays nums1 and nums2 of size m and n respectively, return the median of the two sorted arrays.",
      examples: [
        {
          input: "nums1 = [1,3], nums2 = [2]",
          output: "2.00000",
          explanation: "merged array = [1,2,3] and median is 2.",
        },
      ],
      constraints: ["nums1.length == m", "nums2.length == n", "0 <= m <= 1000", "0 <= n <= 1000"],
      timeLimit: 3000,
      memoryLimit: 1024,
      solved: false,
      attempts: 0,
    },
  ])

  const [contests] = useState<Contest[]>([
    {
      id: "1",
      name: "Weekly Contest 372",
      startTime: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000),
      duration: 90,
      problems: problems.slice(0, 2),
      participants: 1247,
      status: "upcoming",
    },
    {
      id: "2",
      name: "Biweekly Contest 118",
      startTime: new Date(Date.now() - 60 * 60 * 1000),
      duration: 120,
      problems: problems,
      participants: 892,
      status: "live",
    },
  ])

  const [submissions] = useState<Submission[]>([
    {
      id: "1",
      problemId: "1",
      code: "class Solution {\npublic:\n    vector<int> twoSum(vector<int>& nums, int target) {\n        // Implementation\n    }\n};",
      language: "cpp",
      status: "accepted",
      runtime: 245,
      memory: 15.2,
      timestamp: new Date(Date.now() - 30 * 60 * 1000),
    },
  ])

  useEffect(() => {
    let interval: NodeJS.Timeout
    if (isTimerRunning) {
      interval = setInterval(() => {
        setTimer((prev) => prev + 1)
      }, 1000)
    }
    return () => clearInterval(interval)
  }, [isTimerRunning])

  const formatTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600)
    const minutes = Math.floor((seconds % 3600) / 60)
    const secs = seconds % 60
    return `${hours.toString().padStart(2, "0")}:${minutes.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`
  }

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "easy":
        return "bg-green-100 text-green-800"
      case "medium":
        return "bg-yellow-100 text-yellow-800"
      case "hard":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "accepted":
        return "text-green-600"
      case "wrong-answer":
        return "text-red-600"
      case "time-limit":
        return "text-orange-600"
      case "runtime-error":
        return "text-purple-600"
      case "compilation-error":
        return "text-gray-600"
      default:
        return "text-gray-600"
    }
  }

  const runCode = () => {
    setIsRunning(true)
    // Simulate code execution
    setTimeout(() => {
      setIsRunning(false)
      // Add submission logic here
    }, 2000)
  }

  const solvedProblems = problems.filter((p) => p.solved).length
  const totalAttempts = problems.reduce((sum, p) => sum + p.attempts, 0)
  const averageTime =
    problems.filter((p) => p.bestTime).reduce((sum, p) => sum + (p.bestTime || 0), 0) /
      problems.filter((p) => p.bestTime).length || 0

  return (
    <div className="container py-6 space-y-8">
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold tracking-tight">CP Dojo</h1>
            <p className="text-muted-foreground mt-2">Competitive Programming Training Platform</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline">
              <Trophy className="h-4 w-4 mr-2" />
              Leaderboard
            </Button>
            <Button>
              <Sword className="h-4 w-4 mr-2" />
              Join Contest
            </Button>
          </div>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <CheckCircle className="h-8 w-8 text-green-500" />
                <div>
                  <div className="text-2xl font-bold">{solvedProblems}</div>
                  <div className="text-sm text-muted-foreground">Problems Solved</div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <Target className="h-8 w-8 text-blue-500" />
                <div>
                  <div className="text-2xl font-bold">{totalAttempts}</div>
                  <div className="text-sm text-muted-foreground">Total Attempts</div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <Clock className="h-8 w-8 text-purple-500" />
                <div>
                  <div className="text-2xl font-bold">{Math.round(averageTime)}ms</div>
                  <div className="text-sm text-muted-foreground">Avg Runtime</div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <Award className="h-8 w-8 text-orange-500" />
                <div>
                  <div className="text-2xl font-bold">1247</div>
                  <div className="text-sm text-muted-foreground">Global Rank</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full max-w-md grid-cols-4">
          <TabsTrigger value="problems">Problems</TabsTrigger>
          <TabsTrigger value="contests">Contests</TabsTrigger>
          <TabsTrigger value="practice">Practice</TabsTrigger>
          <TabsTrigger value="submissions">Submissions</TabsTrigger>
        </TabsList>

        <TabsContent value="problems" className="mt-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Problems List */}
            <Card>
              <CardHeader>
                <CardTitle>Problem Set</CardTitle>
                <CardDescription>Choose a problem to solve</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {problems.map((problem) => (
                    <div
                      key={problem.id}
                      className={`p-4 border rounded-lg cursor-pointer transition-colors ${
                        selectedProblem?.id === problem.id ? "border-blue-500 bg-blue-50" : "hover:bg-gray-50"
                      }`}
                      onClick={() => setSelectedProblem(problem)}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          {problem.solved ? (
                            <CheckCircle className="h-5 w-5 text-green-500" />
                          ) : (
                            <div className="h-5 w-5 border-2 border-gray-300 rounded-full" />
                          )}
                          <div>
                            <div className="font-medium">{problem.title}</div>
                            <div className="text-sm text-muted-foreground">{problem.category}</div>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge className={getDifficultyColor(problem.difficulty)}>{problem.difficulty}</Badge>
                          {problem.attempts > 0 && <Badge variant="outline">{problem.attempts} attempts</Badge>}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Problem Details */}
            {selectedProblem && (
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle>{selectedProblem.title}</CardTitle>
                    <div className="flex items-center gap-2">
                      <Button variant="outline" size="sm" onClick={() => setIsTimerRunning(!isTimerRunning)}>
                        {isTimerRunning ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                        {formatTime(timer)}
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => {
                          setTimer(0)
                          setIsTimerRunning(false)
                        }}
                      >
                        <RotateCcw className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Badge className={getDifficultyColor(selectedProblem.difficulty)}>
                      {selectedProblem.difficulty}
                    </Badge>
                    <Badge variant="outline">{selectedProblem.category}</Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div>
                    <h4 className="font-medium mb-2">Description</h4>
                    <p className="text-sm text-muted-foreground">{selectedProblem.description}</p>
                  </div>

                  <div>
                    <h4 className="font-medium mb-2">Examples</h4>
                    {selectedProblem.examples.map((example, index) => (
                      <div key={index} className="bg-gray-50 p-3 rounded-lg mb-3">
                        <div className="text-sm">
                          <div>
                            <strong>Input:</strong> {example.input}
                          </div>
                          <div>
                            <strong>Output:</strong> {example.output}
                          </div>
                          {example.explanation && (
                            <div>
                              <strong>Explanation:</strong> {example.explanation}
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div>
                    <h4 className="font-medium mb-2">Constraints</h4>
                    <ul className="text-sm text-muted-foreground space-y-1">
                      {selectedProblem.constraints.map((constraint, index) => (
                        <li key={index}>• {constraint}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <strong>Time Limit:</strong> {selectedProblem.timeLimit}ms
                    </div>
                    <div>
                      <strong>Memory Limit:</strong> {selectedProblem.memoryLimit}MB
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Code Editor */}
          {selectedProblem && (
            <Card className="mt-6">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>Code Editor</CardTitle>
                  <div className="flex items-center gap-2">
                    <Select value={language} onValueChange={setLanguage}>
                      <SelectTrigger className="w-32">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="cpp">C++</SelectItem>
                        <SelectItem value="java">Java</SelectItem>
                        <SelectItem value="python">Python</SelectItem>
                        <SelectItem value="javascript">JavaScript</SelectItem>
                      </SelectContent>
                    </Select>
                    <Button onClick={runCode} disabled={isRunning}>
                      {isRunning ? (
                        <>
                          <Timer className="h-4 w-4 mr-2 animate-spin" />
                          Running...
                        </>
                      ) : (
                        <>
                          <Play className="h-4 w-4 mr-2" />
                          Run
                        </>
                      )}
                    </Button>
                    <Button>
                      <Send className="h-4 w-4 mr-2" />
                      Submit
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <Textarea
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  placeholder="Write your solution here..."
                  className="min-h-[300px] font-mono text-sm"
                />
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="contests" className="mt-6">
          <div className="space-y-6">
            {contests.map((contest) => (
              <Card key={contest.id}>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div className="space-y-2">
                      <div className="flex items-center gap-3">
                        <h3 className="text-xl font-semibold">{contest.name}</h3>
                        <Badge
                          className={
                            contest.status === "live"
                              ? "bg-red-100 text-red-800"
                              : contest.status === "upcoming"
                                ? "bg-blue-100 text-blue-800"
                                : "bg-gray-100 text-gray-800"
                          }
                        >
                          {contest.status}
                        </Badge>
                      </div>
                      <div className="text-sm text-muted-foreground">
                        <div>Start: {contest.startTime.toLocaleString()}</div>
                        <div>Duration: {contest.duration} minutes</div>
                        <div>Participants: {contest.participants}</div>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      {contest.status === "upcoming" && (
                        <Button>
                          <Trophy className="h-4 w-4 mr-2" />
                          Register
                        </Button>
                      )}
                      {contest.status === "live" && (
                        <Button>
                          <Play className="h-4 w-4 mr-2" />
                          Join Now
                        </Button>
                      )}
                      {contest.status === "ended" && (
                        <Button variant="outline">
                          <BookOpen className="h-4 w-4 mr-2" />
                          View Results
                        </Button>
                      )}
                    </div>
                  </div>
                  <Separator className="my-4" />
                  <div>
                    <h4 className="font-medium mb-2">Problems ({contest.problems.length})</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                      {contest.problems.map((problem) => (
                        <div key={problem.id} className="p-3 border rounded-lg">
                          <div className="flex items-center justify-between">
                            <span className="font-medium">{problem.title}</span>
                            <Badge className={getDifficultyColor(problem.difficulty)}>{problem.difficulty}</Badge>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="practice" className="mt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Daily Challenge</CardTitle>
                <CardDescription>Solve today's featured problem</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center gap-2">
                    <Star className="h-5 w-5 text-yellow-500" />
                    <span className="font-medium">Array Rotation</span>
                    <Badge className="bg-yellow-100 text-yellow-800">medium</Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">Rotate an array to the right by k steps.</p>
                  <Button className="w-full">
                    <Zap className="h-4 w-4 mr-2" />
                    Start Challenge
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Study Plan</CardTitle>
                <CardDescription>Structured learning path</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Arrays & Strings</span>
                      <span>8/12</span>
                    </div>
                    <Progress value={67} className="h-2" />
                  </div>
                  <Button className="w-full" variant="outline">
                    <BookOpen className="h-4 w-4 mr-2" />
                    Continue Learning
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Mock Interview</CardTitle>
                <CardDescription>Practice with timed sessions</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center gap-2">
                    <Brain className="h-5 w-5 text-purple-500" />
                    <span className="font-medium">45 min session</span>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Simulate real interview conditions with random problems.
                  </p>
                  <Button className="w-full">
                    <Timer className="h-4 w-4 mr-2" />
                    Start Interview
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="submissions" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Recent Submissions</CardTitle>
              <CardDescription>Track your solution attempts</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {submissions.map((submission) => (
                  <div key={submission.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-2">
                        <Code className="h-5 w-5 text-blue-500" />
                        <div>
                          <div className="font-medium">
                            {problems.find((p) => p.id === submission.problemId)?.title}
                          </div>
                          <div className="text-sm text-muted-foreground">{submission.timestamp.toLocaleString()}</div>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <div className={`font-medium ${getStatusColor(submission.status)}`}>
                          {submission.status.replace("-", " ").toUpperCase()}
                        </div>
                        {submission.runtime && (
                          <div className="text-sm text-muted-foreground">
                            {submission.runtime}ms • {submission.memory}MB
                          </div>
                        )}
                      </div>
                      <Badge variant="outline">{submission.language}</Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
