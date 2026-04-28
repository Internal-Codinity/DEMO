"use client"

import { useState } from "react"
import { Checkbox } from "@/components/ui/checkbox"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { BarChart } from "@/components/ui/chart"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Clock, LineChartIcon, ListChecks, Target, Trophy, Plus, Save } from "lucide-react"
import { PomodoroTimer } from "@/components/pomodoro-timer"
import { getUserData } from "@/lib/data-utils"
import { useToast } from "@/hooks/use-toast"
import { AddGoalDialog } from "@/components/add-goal-dialog"

export default function FocusPage() {
  const { toast } = useToast()
  const userData = getUserData()
  const { focusData, dailyGoals } = userData

  const [goals, setGoals] = useState(dailyGoals)
  const [workType, setWorkType] = useState("study")
  const [selectedGoal, setSelectedGoal] = useState(dailyGoals[0]?.id || "")
  const [distractionText, setDistractionText] = useState("")
  const [distractions, setDistractions] = useState<{ text: string; time: string }[]>([
    { text: "Social media check", time: "2 min ago" },
    { text: "Email notification", time: "15 min ago" },
  ])
  const [sessionNotes, setSessionNotes] = useState("")

  // Dialog states
  const [addGoalOpen, setAddGoalOpen] = useState(false)

  const chartData = [
    { name: "Mon", hours: 2.5 },
    { name: "Tue", hours: 1.8 },
    { name: "Wed", hours: 3.2 },
    { name: "Thu", hours: 2.1 },
    { name: "Fri", hours: 2.8 },
    { name: "Sat", hours: 4.5 },
    { name: "Sun", hours: 3.7 },
  ]

  const distractionData = [
    { name: "Social Media", count: 12 },
    { name: "Email", count: 8 },
    { name: "YouTube", count: 15 },
    { name: "Chat", count: 7 },
    { name: "News", count: 5 },
  ]

  // Handle adding a new goal
  const handleAddGoal = (newGoal: any) => {
    setGoals([...goals, newGoal])
    toast({
      title: "Goal Added",
      description: "New goal has been added to your daily tasks",
    })
  }

  // Handle goal status change
  const handleGoalStatusChange = (goalId: string, checked: boolean) => {
    const updatedGoals = goals.map((goal) =>
      goal.id === goalId ? { ...goal, status: checked ? "completed" : "not-started" } : goal,
    )

    setGoals(updatedGoals)

    if (checked) {
      toast({
        title: "Goal Completed",
        description: "Great job! Keep up the good work!",
      })
    }
  }

  // Handle logging a distraction
  const handleLogDistraction = () => {
    if (!distractionText.trim()) return

    const newDistraction = {
      text: distractionText,
      time: "Just now",
    }

    setDistractions([newDistraction, ...distractions])
    setDistractionText("")

    toast({
      title: "Distraction Logged",
      description: "Keep track of what interrupts your focus",
    })
  }

  // Handle saving session notes
  const handleSaveNotes = () => {
    if (!sessionNotes.trim()) {
      toast({
        title: "Error",
        description: "Please enter some notes before saving",
        variant: "destructive",
      })
      return
    }

    toast({
      title: "Notes Saved",
      description: "Your session notes have been saved",
    })
  }

  return (
    <div className="container py-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">My Focus</h1>
          <p className="text-muted-foreground">Stay productive and track your focus sessions</p>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="outline" className="gap-1 px-3 py-1">
            <Clock className="h-4 w-4 text-primary" />
            <span className="font-medium">Total Focus: {focusData.totalFocusTime} hours</span>
          </Badge>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <div className="md:col-span-2 space-y-6">
          <Card>
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Focus Session</CardTitle>
                  <CardDescription>Track your work with the Pomodoro technique</CardDescription>
                </div>
                <Select value={workType} onValueChange={setWorkType}>
                  <SelectTrigger className="w-[180px]">
                    <SelectValue placeholder="Work type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="study">Study</SelectItem>
                    <SelectItem value="project">Project Work</SelectItem>
                    <SelectItem value="practice">Practice</SelectItem>
                    <SelectItem value="revision">Revision</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <PomodoroTimer />
                </div>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">What are you working on?</label>
                    <Select value={selectedGoal} onValueChange={setSelectedGoal}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select a goal" />
                      </SelectTrigger>
                      <SelectContent>
                        {goals.map((goal) => (
                          <SelectItem key={goal.id} value={goal.id}>
                            {goal.text}
                          </SelectItem>
                        ))}
                        <SelectItem value="other">Something else</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium">Distraction Log</label>
                    <div className="flex gap-2">
                      <Input
                        placeholder="What distracted you?"
                        className="flex-1"
                        value={distractionText}
                        onChange={(e) => setDistractionText(e.target.value)}
                      />
                      <Button variant="outline" onClick={handleLogDistraction}>
                        Log
                      </Button>
                    </div>
                    <div className="mt-2 max-h-[120px] overflow-y-auto space-y-2">
                      {distractions.map((distraction, index) => (
                        <div key={index} className="text-xs p-2 bg-muted rounded-md flex items-center justify-between">
                          <span>{distraction.text}</span>
                          <span className="text-muted-foreground">{distraction.time}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-2 pt-2 border-t">
                    <label className="text-sm font-medium">Session Notes</label>
                    <Textarea
                      placeholder="What did you learn or accomplish?"
                      className="min-h-[80px]"
                      value={sessionNotes}
                      onChange={(e) => setSessionNotes(e.target.value)}
                    />
                    <Button variant="outline" size="sm" className="w-full gap-1" onClick={handleSaveNotes}>
                      <Save className="h-3 w-3" />
                      Save Notes
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="grid md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <LineChartIcon className="h-5 w-5" />
                  Weekly Activity
                </CardTitle>
              </CardHeader>
              <CardContent>
                <BarChart
                  data={chartData}
                  index="name"
                  categories={["hours"]}
                  colors={["violet"]}
                  valueFormatter={(value) => `${value} hrs`}
                  className="h-[300px]"
                />
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="h-5 w-5" />
                  Distraction Analysis
                </CardTitle>
              </CardHeader>
              <CardContent>
                <BarChart
                  data={distractionData}
                  index="name"
                  categories={["count"]}
                  colors={["orange"]}
                  valueFormatter={(value) => `${value} times`}
                  className="h-[300px]"
                />
              </CardContent>
            </Card>
          </div>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <ListChecks className="h-5 w-5" />
                Today's Goals
              </CardTitle>
              <CardDescription>What to focus on today</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {goals.map((goal) => (
                  <div key={goal.id} className="flex items-start gap-2">
                    <Checkbox
                      id={`focus-goal-${goal.id}`}
                      checked={goal.status === "completed"}
                      onCheckedChange={(checked) => handleGoalStatusChange(goal.id, checked as boolean)}
                    />
                    <div className="grid gap-1 leading-none">
                      <label
                        htmlFor={`focus-goal-${goal.id}`}
                        className={`text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 ${
                          goal.status === "completed" ? "line-through text-muted-foreground" : ""
                        }`}
                      >
                        {goal.text}
                      </label>
                      {goal.estimatedTime && (
                        <p className="text-xs text-muted-foreground">Estimated: {goal.estimatedTime} min</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-4">
                <Button variant="outline" className="w-full gap-1" onClick={() => setAddGoalOpen(true)}>
                  <Plus className="h-4 w-4" />
                  Add Quick Goal
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Trophy className="h-5 w-5" />
                Focus Stats
              </CardTitle>
              <CardDescription>Your productivity metrics</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 border rounded-lg text-center">
                    <p className="text-3xl font-bold text-primary">{focusData.weeklyAverage}</p>
                    <p className="text-sm text-muted-foreground">Avg Hours/Week</p>
                  </div>
                  <div className="p-4 border rounded-lg text-center">
                    <p className="text-3xl font-bold text-primary">78%</p>
                    <p className="text-sm text-muted-foreground">Focus Score</p>
                  </div>
                </div>

                <div className="space-y-2">
                  <h3 className="text-sm font-medium">Most Productive Times</h3>
                  <div className="space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="text-xs">Morning (8-12)</span>
                      <span className="text-xs text-muted-foreground">65%</span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-1.5">
                      <div className="bg-blue-500 h-1.5 rounded-full" style={{ width: "65%" }}></div>
                    </div>
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="text-xs">Afternoon (12-5)</span>
                      <span className="text-xs text-muted-foreground">45%</span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-1.5">
                      <div className="bg-blue-500 h-1.5 rounded-full" style={{ width: "45%" }}></div>
                    </div>
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="text-xs">Evening (5-10)</span>
                      <span className="text-xs text-muted-foreground">80%</span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-1.5">
                      <div className="bg-blue-500 h-1.5 rounded-full" style={{ width: "80%" }}></div>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Trophy className="h-5 w-5" />
                Achievements
              </CardTitle>
              <CardDescription>Your productivity badges</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-4">
                {focusData.achievements.map((achievement) => (
                  <div key={achievement.id} className="flex flex-col items-center justify-center p-3 border rounded-lg">
                    <div className="p-2 bg-primary/10 rounded-full mb-2">
                      <achievement.icon className="h-6 w-6 text-primary" />
                    </div>
                    <span className="text-sm font-medium text-center">{achievement.name}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Dialogs */}
      <AddGoalDialog open={addGoalOpen} onOpenChange={setAddGoalOpen} onAddGoal={handleAddGoal} />
    </div>
  )
}
