"use client"

import { useState } from "react"
import { Progress } from "@/components/ui/progress"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Calendar } from "@/components/ui/calendar"
import { Checkbox } from "@/components/ui/checkbox"
import { Textarea } from "@/components/ui/textarea"
import { Slider } from "@/components/ui/slider"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Plus,
  Search,
  CalendarIcon,
  Target,
  ArrowRight,
  Clock,
  ListChecks,
  RefreshCw,
  Lightbulb,
  Smile,
  Frown,
  Check,
} from "lucide-react"
import { getAllGoals } from "@/lib/data-utils"
import { AddGoalDialog } from "@/components/add-goal-dialog"
import { useToast } from "@/hooks/use-toast"

export default function PlannerPage() {
  const { toast } = useToast()
  const { dailyGoals, weeklyGoals, monthlyGoals, completedGoals } = getAllGoals()

  const [goals, setGoals] = useState({
    daily: dailyGoals,
    weekly: weeklyGoals,
    monthly: monthlyGoals,
    completed: completedGoals,
  })

  const [searchQuery, setSearchQuery] = useState("")
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date())
  const [reflectionText, setReflectionText] = useState("")
  const [productivityLevel, setProductivityLevel] = useState([75])
  const [mainBlocker, setMainBlocker] = useState("")

  // Dialog states
  const [addGoalOpen, setAddGoalOpen] = useState(false)
  const [addGoalType, setAddGoalType] = useState<"daily" | "weekly" | "monthly">("daily")

  const daysOfWeek = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"]

  // Handle adding a new goal
  const handleAddGoal = (newGoal: any) => {
    setGoals({
      ...goals,
      [addGoalType]: [...goals[addGoalType], newGoal],
    })
  }

  // Handle opening the add goal dialog
  const openAddGoalDialog = (type: "daily" | "weekly" | "monthly") => {
    setAddGoalType(type)
    setAddGoalOpen(true)
  }

  // Handle goal status change
  const handleGoalStatusChange = (goalId: string, type: "daily" | "weekly" | "monthly", newStatus: string) => {
    const updatedGoals = goals[type].map((goal) => (goal.id === goalId ? { ...goal, status: newStatus } : goal))

    setGoals({
      ...goals,
      [type]: updatedGoals,
    })

    if (newStatus === "completed") {
      toast({
        title: "Goal Completed",
        description: "Great job! Keep up the good work!",
      })
    }
  }

  // Handle reflection submission
  const handleSubmitReflection = () => {
    toast({
      title: "Reflection Saved",
      description: "Your weekly reflection has been saved",
    })
    setReflectionText("")
  }

  // Handle generating suggested goals
  const handleSuggestGoals = () => {
    toast({
      title: "Generating Suggestions",
      description: "Analyzing your roadmap to suggest goals...",
    })

    // Simulate AI suggestion delay
    setTimeout(() => {
      const suggestedGoals = [
        {
          id: `goal-${Date.now()}-1`,
          text: "Complete React Context API tutorial",
          status: "not-started",
          priority: "high",
          estimatedTime: 45,
        },
        {
          id: `goal-${Date.now()}-2`,
          text: "Build a simple todo app with React hooks",
          status: "not-started",
          priority: "medium",
          estimatedTime: 90,
        },
      ]

      setGoals({
        ...goals,
        daily: [...goals.daily, ...suggestedGoals],
      })

      toast({
        title: "Goals Suggested",
        description: `${suggestedGoals.length} new goals have been added to your daily tasks`,
      })
    }, 1500)
  }

  return (
    <div className="container py-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">My Planner</h1>
          <p className="text-muted-foreground">Plan and track your daily and weekly goals</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" className="gap-2" onClick={handleSuggestGoals}>
            <RefreshCw className="h-4 w-4" />
            Suggest Goals
          </Button>
          <Button className="gap-2" onClick={() => openAddGoalDialog("daily")}>
            <Plus className="h-4 w-4" />
            Add Goal
          </Button>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <div className="md:col-span-2">
          <Card className="mb-6">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="flex items-center gap-2">
                    <ListChecks className="h-5 w-5" />
                    Weekly Overview
                  </CardTitle>
                  <CardDescription>Your goals for this week</CardDescription>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant="outline" className="gap-1">
                    <Target className="h-3 w-3" />
                    {goals.weekly.length} goals
                  </Badge>
                  <Badge variant="outline" className="gap-1">
                    <Check className="h-3 w-3" />
                    {goals.weekly.filter((g) => g.status === "completed").length} completed
                  </Badge>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span>Weekly Progress</span>
                  <span>
                    {Math.round(
                      (goals.weekly.filter((g) => g.status === "completed").length / goals.weekly.length) * 100,
                    )}
                    %
                  </span>
                </div>
                <Progress
                  value={Math.round(
                    (goals.weekly.filter((g) => g.status === "completed").length / goals.weekly.length) * 100,
                  )}
                />
              </div>
            </CardContent>
          </Card>

          <Tabs defaultValue="kanban">
            <div className="flex items-center justify-between mb-4">
              <TabsList>
                <TabsTrigger value="kanban">Kanban View</TabsTrigger>
                <TabsTrigger value="daily">Daily View</TabsTrigger>
              </TabsList>
              <div className="relative w-64">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search goals..."
                  className="pl-8"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
            </div>

            <TabsContent value="kanban">
              <div className="grid grid-cols-3 gap-4">
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-lg flex items-center justify-between">
                      <span>To Do</span>
                      <Badge>{goals.weekly.filter((g) => g.status === "not-started").length}</Badge>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      {goals.weekly
                        .filter((g) => g.status === "not-started")
                        .filter((g) => !searchQuery || g.text.toLowerCase().includes(searchQuery.toLowerCase()))
                        .map((goal) => (
                          <Card key={goal.id} className="p-3">
                            <div className="flex items-start gap-2">
                              <Checkbox
                                id={`goal-${goal.id}`}
                                onCheckedChange={() => handleGoalStatusChange(goal.id, "weekly", "in-progress")}
                              />
                              <div className="grid gap-1 flex-1">
                                <label
                                  htmlFor={`goal-${goal.id}`}
                                  className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                                >
                                  {goal.text}
                                </label>
                                {goal.moduleRef && (
                                  <p className="text-xs text-muted-foreground flex items-center gap-1">
                                    <ArrowRight className="h-3 w-3" />
                                    From: {goal.moduleRef.title}
                                  </p>
                                )}
                                {goal.estimatedTime && (
                                  <p className="text-xs text-muted-foreground flex items-center gap-1">
                                    <Clock className="h-3 w-3" />
                                    {goal.estimatedTime} min
                                  </p>
                                )}
                                <div className="flex items-center justify-between mt-2">
                                  <Badge
                                    variant={
                                      goal.priority === "high"
                                        ? "destructive"
                                        : goal.priority === "medium"
                                          ? "default"
                                          : "secondary"
                                    }
                                  >
                                    {goal.priority}
                                  </Badge>
                                  <Button
                                    size="sm"
                                    variant="ghost"
                                    className="h-6 px-2"
                                    onClick={() => handleGoalStatusChange(goal.id, "weekly", "in-progress")}
                                  >
                                    Start
                                  </Button>
                                </div>
                              </div>
                            </div>
                          </Card>
                        ))}
                      <Button
                        variant="ghost"
                        size="sm"
                        className="w-full gap-1"
                        onClick={() => openAddGoalDialog("weekly")}
                      >
                        <Plus className="h-3 w-3" />
                        Add Task
                      </Button>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-lg flex items-center justify-between">
                      <span>In Progress</span>
                      <Badge>{goals.weekly.filter((g) => g.status === "in-progress").length}</Badge>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      {goals.weekly
                        .filter((g) => g.status === "in-progress")
                        .filter((g) => !searchQuery || g.text.toLowerCase().includes(searchQuery.toLowerCase()))
                        .map((goal) => (
                          <Card key={goal.id} className="p-3">
                            <div className="flex items-start gap-2">
                              <Checkbox
                                id={`goal-${goal.id}`}
                                onCheckedChange={() => handleGoalStatusChange(goal.id, "weekly", "completed")}
                              />
                              <div className="grid gap-1 flex-1">
                                <label
                                  htmlFor={`goal-${goal.id}`}
                                  className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                                >
                                  {goal.text}
                                </label>
                                {goal.moduleRef && (
                                  <p className="text-xs text-muted-foreground flex items-center gap-1">
                                    <ArrowRight className="h-3 w-3" />
                                    From: {goal.moduleRef.title}
                                  </p>
                                )}
                                {goal.estimatedTime && (
                                  <p className="text-xs text-muted-foreground flex items-center gap-1">
                                    <Clock className="h-3 w-3" />
                                    {goal.estimatedTime} min
                                  </p>
                                )}
                                <div className="flex items-center justify-between mt-2">
                                  <Badge
                                    variant={
                                      goal.priority === "high"
                                        ? "destructive"
                                        : goal.priority === "medium"
                                          ? "default"
                                          : "secondary"
                                    }
                                  >
                                    {goal.priority}
                                  </Badge>
                                  <Button
                                    size="sm"
                                    variant="ghost"
                                    className="h-6 px-2"
                                    onClick={() => handleGoalStatusChange(goal.id, "weekly", "completed")}
                                  >
                                    Complete
                                  </Button>
                                </div>
                              </div>
                            </div>
                          </Card>
                        ))}
                      <Button
                        variant="ghost"
                        size="sm"
                        className="w-full gap-1"
                        onClick={() => openAddGoalDialog("weekly")}
                      >
                        <Plus className="h-3 w-3" />
                        Add Task
                      </Button>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-lg flex items-center justify-between">
                      <span>Completed</span>
                      <Badge>{goals.weekly.filter((g) => g.status === "completed").length}</Badge>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      {goals.weekly
                        .filter((g) => g.status === "completed")
                        .filter((g) => !searchQuery || g.text.toLowerCase().includes(searchQuery.toLowerCase()))
                        .map((goal) => (
                          <Card key={goal.id} className="p-3 bg-muted/50">
                            <div className="flex items-start gap-2">
                              <Checkbox id={`goal-${goal.id}`} checked />
                              <div className="grid gap-1 flex-1">
                                <label
                                  htmlFor={`goal-${goal.id}`}
                                  className="text-sm font-medium leading-none line-through text-muted-foreground"
                                >
                                  {goal.text}
                                </label>
                                {goal.moduleRef && (
                                  <p className="text-xs text-muted-foreground flex items-center gap-1">
                                    <ArrowRight className="h-3 w-3" />
                                    From: {goal.moduleRef.title}
                                  </p>
                                )}
                                <div className="flex items-center justify-between mt-2">
                                  <Badge variant="outline">{goal.completedAt || "Today"}</Badge>
                                </div>
                              </div>
                            </div>
                          </Card>
                        ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="daily">
              <div className="grid grid-cols-7 gap-3">
                {daysOfWeek.map((day, index) => {
                  const isToday = index === 0 // Mock today as Monday for demo
                  return (
                    <Card key={day} className={isToday ? "border-primary" : ""}>
                      <CardHeader className={`pb-2 ${isToday ? "bg-primary/5" : ""}`}>
                        <CardTitle className="text-sm flex items-center justify-between">
                          <span>{day}</span>
                          {isToday && <Badge variant="outline">Today</Badge>}
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="p-2">
                        <div className="space-y-2">
                          {isToday
                            ? goals.daily
                                .filter((g) => !searchQuery || g.text.toLowerCase().includes(searchQuery.toLowerCase()))
                                .map((goal) => (
                                  <div key={goal.id} className="p-2 border rounded-md text-xs">
                                    <div className="font-medium">{goal.text}</div>
                                    {goal.estimatedTime && (
                                      <div className="text-muted-foreground flex items-center gap-1 mt-1">
                                        <Clock className="h-2 w-2" />
                                        {goal.estimatedTime} min
                                      </div>
                                    )}
                                  </div>
                                ))
                            : index < 3 && (
                                <div className="p-2 border rounded-md text-xs">
                                  <div className="font-medium">Sample Goal</div>
                                  <div className="text-muted-foreground flex items-center gap-1 mt-1">
                                    <Clock className="h-2 w-2" />
                                    45 min
                                  </div>
                                </div>
                              )}
                          <Button
                            variant="ghost"
                            size="sm"
                            className="w-full h-6 text-xs"
                            onClick={() => openAddGoalDialog("daily")}
                          >
                            <Plus className="h-3 w-3 mr-1" />
                            Add
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  )
                })}
              </div>
            </TabsContent>
          </Tabs>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CalendarIcon className="h-5 w-5" />
                Calendar
              </CardTitle>
              <CardDescription>View your goal schedule</CardDescription>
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
              <CardTitle className="flex items-center gap-2">
                <Lightbulb className="h-5 w-5" />
                Goal Suggestions
              </CardTitle>
              <CardDescription>Based on your roadmap</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {[
                  { id: "s1", text: "Complete React Router tutorial", module: "React Fundamentals" },
                  { id: "s2", text: "Build a simple CRUD app", module: "React Fundamentals" },
                  { id: "s3", text: "Read about React performance", module: "Advanced React" },
                ].map((suggestion) => (
                  <div key={suggestion.id} className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <div className="font-medium text-sm">{suggestion.text}</div>
                      <div className="text-xs text-muted-foreground">{suggestion.module}</div>
                    </div>
                    <Button
                      size="sm"
                      variant="ghost"
                      className="gap-1"
                      onClick={() => {
                        const newGoal = {
                          id: `goal-${Date.now()}`,
                          text: suggestion.text,
                          status: "not-started",
                          priority: "medium",
                          estimatedTime: 60,
                          moduleRef: {
                            id: `module-${suggestion.module}`,
                            title: suggestion.module,
                          },
                        }

                        setGoals({
                          ...goals,
                          daily: [...goals.daily, newGoal],
                        })

                        toast({
                          title: "Goal Added",
                          description: `${suggestion.text} has been added to your daily goals`,
                        })
                      }}
                    >
                      <Plus className="h-3 w-3" />
                      Add
                    </Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <RefreshCw className="h-5 w-5" />
                Weekly Reflection
              </CardTitle>
              <CardDescription>Review your progress</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">How productive was your week?</label>
                  <div className="flex items-center justify-between pt-2">
                    <Frown className="h-4 w-4 text-muted-foreground" />
                    <Slider value={productivityLevel} max={100} step={1} onValueChange={setProductivityLevel} />
                    <Smile className="h-4 w-4 text-muted-foreground" />
                  </div>
                </div>

                <div className="space-y-2">
                  <label htmlFor="blockers" className="text-sm font-medium">
                    What's your main blocker right now?
                  </label>
                  <Select value={mainBlocker} onValueChange={setMainBlocker}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select a blocker" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="time">Not enough time</SelectItem>
                      <SelectItem value="motivation">Lack of motivation</SelectItem>
                      <SelectItem value="understanding">Difficulty understanding concepts</SelectItem>
                      <SelectItem value="resources">Need better resources</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <label htmlFor="reflection" className="text-sm font-medium">
                    Reflect on your week
                  </label>
                  <Textarea
                    id="reflection"
                    placeholder="What went well? What could be improved?"
                    className="min-h-[100px]"
                    value={reflectionText}
                    onChange={(e) => setReflectionText(e.target.value)}
                  />
                </div>

                <Button className="w-full" onClick={handleSubmitReflection}>
                  Save Reflection
                </Button>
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
