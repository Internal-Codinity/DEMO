"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Calendar } from "@/components/ui/calendar"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  BookOpen,
  Clock,
  Target,
  TrendingUp,
  Users,
  CheckCircle,
  Plus,
  Edit,
  Trash2,
  Star,
  Brain,
  Timer,
} from "lucide-react"

interface StudyGoal {
  id: string
  title: string
  description: string
  deadline: Date
  priority: "high" | "medium" | "low"
  progress: number
  status: "active" | "completed" | "paused"
  category: string
}

interface StudySession {
  id: string
  subject: string
  duration: number
  date: Date
  notes: string
  rating: number
}

interface StudyPlan {
  id: string
  name: string
  description: string
  goals: StudyGoal[]
  sessions: StudySession[]
  collaborators: string[]
}

export default function StudyPlannerTemplate() {
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date())
  const [activeTab, setActiveTab] = useState("overview")
  const [studyPlans, setStudyPlans] = useState<StudyPlan[]>([
    {
      id: "1",
      name: "Full Stack Development",
      description: "Complete web development learning path",
      goals: [
        {
          id: "1",
          title: "Master React Hooks",
          description: "Learn all React hooks and their use cases",
          deadline: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
          priority: "high",
          progress: 75,
          status: "active",
          category: "Frontend",
        },
        {
          id: "2",
          title: "Node.js API Development",
          description: "Build RESTful APIs with Express",
          deadline: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000),
          priority: "medium",
          progress: 45,
          status: "active",
          category: "Backend",
        },
      ],
      sessions: [
        {
          id: "1",
          subject: "React Hooks",
          duration: 120,
          date: new Date(),
          notes: "Learned useState and useEffect",
          rating: 4,
        },
        {
          id: "2",
          subject: "Express.js",
          duration: 90,
          date: new Date(Date.now() - 24 * 60 * 60 * 1000),
          notes: "Built first API endpoint",
          rating: 5,
        },
      ],
      collaborators: ["Alice", "Bob", "Charlie"],
    },
  ])

  const [newGoal, setNewGoal] = useState({
    title: "",
    description: "",
    deadline: new Date(),
    priority: "medium" as const,
    category: "",
  })

  const [newSession, setNewSession] = useState({
    subject: "",
    duration: 60,
    notes: "",
    rating: 5,
  })

  const addGoal = () => {
    if (!newGoal.title) return

    const goal: StudyGoal = {
      id: Date.now().toString(),
      title: newGoal.title,
      description: newGoal.description,
      deadline: newGoal.deadline,
      priority: newGoal.priority,
      progress: 0,
      status: "active",
      category: newGoal.category,
    }

    setStudyPlans((prev) => prev.map((plan, index) => (index === 0 ? { ...plan, goals: [...plan.goals, goal] } : plan)))

    setNewGoal({
      title: "",
      description: "",
      deadline: new Date(),
      priority: "medium",
      category: "",
    })
  }

  const addSession = () => {
    if (!newSession.subject) return

    const session: StudySession = {
      id: Date.now().toString(),
      subject: newSession.subject,
      duration: newSession.duration,
      date: new Date(),
      notes: newSession.notes,
      rating: newSession.rating,
    }

    setStudyPlans((prev) =>
      prev.map((plan, index) => (index === 0 ? { ...plan, sessions: [...plan.sessions, session] } : plan)),
    )

    setNewSession({
      subject: "",
      duration: 60,
      notes: "",
      rating: 5,
    })
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high":
        return "bg-red-100 text-red-800"
      case "medium":
        return "bg-yellow-100 text-yellow-800"
      case "low":
        return "bg-green-100 text-green-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const currentPlan = studyPlans[0]
  const totalProgress = currentPlan.goals.reduce((sum, goal) => sum + goal.progress, 0) / currentPlan.goals.length
  const completedGoals = currentPlan.goals.filter((goal) => goal.progress === 100).length
  const totalStudyTime = currentPlan.sessions.reduce((sum, session) => sum + session.duration, 0)

  return (
    <div className="container py-6 space-y-8">
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold tracking-tight">Study Planner</h1>
            <p className="text-muted-foreground mt-2">Collaborative learning organization and progress tracking</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline">
              <Users className="h-4 w-4 mr-2" />
              Invite Collaborators
            </Button>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              New Plan
            </Button>
          </div>
        </div>

        {/* Overview Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <Target className="h-8 w-8 text-blue-500" />
                <div>
                  <div className="text-2xl font-bold">{currentPlan.goals.length}</div>
                  <div className="text-sm text-muted-foreground">Active Goals</div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <CheckCircle className="h-8 w-8 text-green-500" />
                <div>
                  <div className="text-2xl font-bold">{completedGoals}</div>
                  <div className="text-sm text-muted-foreground">Completed</div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <Clock className="h-8 w-8 text-purple-500" />
                <div>
                  <div className="text-2xl font-bold">{Math.round(totalStudyTime / 60)}h</div>
                  <div className="text-sm text-muted-foreground">Study Time</div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <TrendingUp className="h-8 w-8 text-orange-500" />
                <div>
                  <div className="text-2xl font-bold">{Math.round(totalProgress)}%</div>
                  <div className="text-sm text-muted-foreground">Overall Progress</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full max-w-md grid-cols-4">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="goals">Goals</TabsTrigger>
          <TabsTrigger value="sessions">Sessions</TabsTrigger>
          <TabsTrigger value="calendar">Calendar</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="mt-6 space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Progress Overview */}
            <Card>
              <CardHeader>
                <CardTitle>Learning Progress</CardTitle>
                <CardDescription>Track your overall learning journey</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Overall Progress</span>
                    <span>{Math.round(totalProgress)}%</span>
                  </div>
                  <Progress value={totalProgress} className="h-3" />
                </div>

                <div className="space-y-3">
                  {currentPlan.goals.slice(0, 3).map((goal) => (
                    <div key={goal.id} className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="font-medium">{goal.title}</span>
                        <span>{goal.progress}%</span>
                      </div>
                      <Progress value={goal.progress} className="h-2" />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Recent Sessions */}
            <Card>
              <CardHeader>
                <CardTitle>Recent Study Sessions</CardTitle>
                <CardDescription>Your latest learning activities</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {currentPlan.sessions.slice(0, 3).map((session) => (
                    <div key={session.id} className="flex items-center justify-between p-3 border rounded-lg">
                      <div className="flex items-center gap-3">
                        <BookOpen className="h-5 w-5 text-blue-500" />
                        <div>
                          <div className="font-medium">{session.subject}</div>
                          <div className="text-sm text-muted-foreground">
                            {session.duration} minutes • {session.date.toLocaleDateString()}
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-1">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star
                            key={i}
                            className={`h-4 w-4 ${
                              i < session.rating ? "text-yellow-400 fill-current" : "text-gray-300"
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Collaborators */}
          <Card>
            <CardHeader>
              <CardTitle>Study Group</CardTitle>
              <CardDescription>Collaborate with your learning partners</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-4">
                {currentPlan.collaborators.map((collaborator, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white text-sm font-medium">
                      {collaborator[0]}
                    </div>
                    <span className="text-sm">{collaborator}</span>
                  </div>
                ))}
                <Button variant="outline" size="sm">
                  <Plus className="h-4 w-4 mr-1" />
                  Add Member
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="goals" className="mt-6 space-y-6">
          {/* Add New Goal */}
          <Card>
            <CardHeader>
              <CardTitle>Add New Goal</CardTitle>
              <CardDescription>Set a new learning objective</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="goal-title">Goal Title</Label>
                  <Input
                    id="goal-title"
                    value={newGoal.title}
                    onChange={(e) => setNewGoal({ ...newGoal, title: e.target.value })}
                    placeholder="e.g., Master React Hooks"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="goal-category">Category</Label>
                  <Input
                    id="goal-category"
                    value={newGoal.category}
                    onChange={(e) => setNewGoal({ ...newGoal, category: e.target.value })}
                    placeholder="e.g., Frontend"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="goal-description">Description</Label>
                <Textarea
                  id="goal-description"
                  value={newGoal.description}
                  onChange={(e) => setNewGoal({ ...newGoal, description: e.target.value })}
                  placeholder="Describe your learning goal..."
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Priority</Label>
                  <Select
                    value={newGoal.priority}
                    onValueChange={(value: "high" | "medium" | "low") => setNewGoal({ ...newGoal, priority: value })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="high">High</SelectItem>
                      <SelectItem value="medium">Medium</SelectItem>
                      <SelectItem value="low">Low</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Deadline</Label>
                  <Input
                    type="date"
                    value={newGoal.deadline.toISOString().split("T")[0]}
                    onChange={(e) => setNewGoal({ ...newGoal, deadline: new Date(e.target.value) })}
                  />
                </div>
              </div>
              <Button onClick={addGoal} className="w-full">
                <Plus className="h-4 w-4 mr-2" />
                Add Goal
              </Button>
            </CardContent>
          </Card>

          {/* Goals List */}
          <div className="space-y-4">
            {currentPlan.goals.map((goal) => (
              <Card key={goal.id}>
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex-1 space-y-2">
                      <div className="flex items-center gap-2">
                        <h3 className="font-semibold">{goal.title}</h3>
                        <Badge className={getPriorityColor(goal.priority)}>{goal.priority}</Badge>
                        <Badge variant="outline">{goal.category}</Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">{goal.description}</p>
                      <div className="space-y-1">
                        <div className="flex justify-between text-sm">
                          <span>Progress</span>
                          <span>{goal.progress}%</span>
                        </div>
                        <Progress value={goal.progress} className="h-2" />
                      </div>
                      <div className="text-xs text-muted-foreground">
                        Deadline: {goal.deadline.toLocaleDateString()}
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm">
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button variant="outline" size="sm">
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="sessions" className="mt-6 space-y-6">
          {/* Add New Session */}
          <Card>
            <CardHeader>
              <CardTitle>Log Study Session</CardTitle>
              <CardDescription>Record your learning activity</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="session-subject">Subject</Label>
                  <Input
                    id="session-subject"
                    value={newSession.subject}
                    onChange={(e) => setNewSession({ ...newSession, subject: e.target.value })}
                    placeholder="What did you study?"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="session-duration">Duration (minutes)</Label>
                  <Input
                    id="session-duration"
                    type="number"
                    value={newSession.duration}
                    onChange={(e) => setNewSession({ ...newSession, duration: Number.parseInt(e.target.value) })}
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="session-notes">Notes</Label>
                <Textarea
                  id="session-notes"
                  value={newSession.notes}
                  onChange={(e) => setNewSession({ ...newSession, notes: e.target.value })}
                  placeholder="What did you learn? Any insights?"
                />
              </div>
              <div className="space-y-2">
                <Label>Rating</Label>
                <div className="flex gap-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Button
                      key={i}
                      variant="ghost"
                      size="sm"
                      onClick={() => setNewSession({ ...newSession, rating: i + 1 })}
                    >
                      <Star
                        className={`h-5 w-5 ${
                          i < newSession.rating ? "text-yellow-400 fill-current" : "text-gray-300"
                        }`}
                      />
                    </Button>
                  ))}
                </div>
              </div>
              <Button onClick={addSession} className="w-full">
                <Timer className="h-4 w-4 mr-2" />
                Log Session
              </Button>
            </CardContent>
          </Card>

          {/* Sessions List */}
          <div className="space-y-4">
            {currentPlan.sessions.map((session) => (
              <Card key={session.id}>
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <Brain className="h-8 w-8 text-purple-500" />
                      <div>
                        <h3 className="font-semibold">{session.subject}</h3>
                        <p className="text-sm text-muted-foreground">
                          {session.duration} minutes • {session.date.toLocaleDateString()}
                        </p>
                        {session.notes && <p className="text-sm mt-2 p-2 bg-gray-50 rounded">{session.notes}</p>}
                      </div>
                    </div>
                    <div className="flex items-center gap-1">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          className={`h-4 w-4 ${i < session.rating ? "text-yellow-400 fill-current" : "text-gray-300"}`}
                        />
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="calendar" className="mt-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Study Calendar</CardTitle>
                <CardDescription>Plan your learning schedule</CardDescription>
              </CardHeader>
              <CardContent>
                <Calendar
                  mode="single"
                  selected={selectedDate}
                  onSelect={setSelectedDate}
                  className="rounded-md border"
                />
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Upcoming Deadlines</CardTitle>
                <CardDescription>Goals approaching their deadlines</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {currentPlan.goals
                    .filter((goal) => goal.deadline > new Date())
                    .sort((a, b) => a.deadline.getTime() - b.deadline.getTime())
                    .slice(0, 5)
                    .map((goal) => (
                      <div key={goal.id} className="flex items-center justify-between p-3 border rounded-lg">
                        <div>
                          <div className="font-medium">{goal.title}</div>
                          <div className="text-sm text-muted-foreground">Due: {goal.deadline.toLocaleDateString()}</div>
                        </div>
                        <Badge className={getPriorityColor(goal.priority)}>{goal.priority}</Badge>
                      </div>
                    ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
