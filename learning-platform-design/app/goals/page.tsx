import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { Checkbox } from "@/components/ui/checkbox"
import { Badge } from "@/components/ui/badge"
import { Calendar } from "@/components/ui/calendar"
import { Plus, Search, CalendarIcon, Target, ArrowRight, Clock, ListChecks } from "lucide-react"
import { getAllGoals } from "@/lib/data-utils"

export default function GoalsPage() {
  const { dailyGoals, weeklyGoals, monthlyGoals, completedGoals } = getAllGoals()

  return (
    <div className="container py-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Goals</h1>
          <p className="text-muted-foreground">Track your daily, weekly, and monthly goals</p>
        </div>
        <Button className="gap-2">
          <Plus className="h-4 w-4" />
          Add Goal
        </Button>
      </div>

      <div className="flex items-center gap-4 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Search goals..." className="pl-8" />
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <div className="md:col-span-2">
          <Tabs defaultValue="daily">
            <TabsList className="mb-4">
              <TabsTrigger value="daily">Daily</TabsTrigger>
              <TabsTrigger value="weekly">Weekly</TabsTrigger>
              <TabsTrigger value="monthly">Monthly</TabsTrigger>
              <TabsTrigger value="completed">Completed</TabsTrigger>
            </TabsList>

            <TabsContent value="daily">
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="flex items-center gap-2">
                        <Target className="h-5 w-5" />
                        Today's Goals
                      </CardTitle>
                      <CardDescription>Focus on these tasks today</CardDescription>
                    </div>
                    <Button variant="outline" size="sm" className="gap-1">
                      <Plus className="h-3 w-3" />
                      Add
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {dailyGoals.map((goal) => (
                      <div key={goal.id} className="flex items-start gap-3 pb-4 border-b last:border-0 last:pb-0">
                        <Checkbox id={`goal-${goal.id}`} checked={goal.status === "completed"} />
                        <div className="grid gap-1 flex-1">
                          <div className="flex items-start justify-between">
                            <label
                              htmlFor={`goal-${goal.id}`}
                              className={`text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 ${
                                goal.status === "completed" ? "line-through text-muted-foreground" : ""
                              }`}
                            >
                              {goal.text}
                            </label>
                            <Badge
                              variant={
                                goal.priority === "high"
                                  ? "destructive"
                                  : goal.priority === "medium"
                                    ? "default"
                                    : "secondary"
                              }
                              className="ml-2"
                            >
                              {goal.priority}
                            </Badge>
                          </div>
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
                        </div>
                      </div>
                    ))}

                    {dailyGoals.length === 0 && (
                      <div className="flex items-center justify-center h-24">
                        <p className="text-sm text-muted-foreground">No goals for today</p>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="weekly">
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="flex items-center gap-2">
                        <ListChecks className="h-5 w-5" />
                        Weekly Goals
                      </CardTitle>
                      <CardDescription>Goals for this week</CardDescription>
                    </div>
                    <Button variant="outline" size="sm" className="gap-1">
                      <Plus className="h-3 w-3" />
                      Add
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {weeklyGoals.map((goal) => (
                      <div key={goal.id} className="flex items-start gap-3 pb-4 border-b last:border-0 last:pb-0">
                        <Checkbox id={`goal-${goal.id}`} checked={goal.status === "completed"} />
                        <div className="grid gap-1 flex-1">
                          <div className="flex items-start justify-between">
                            <label
                              htmlFor={`goal-${goal.id}`}
                              className={`text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 ${
                                goal.status === "completed" ? "line-through text-muted-foreground" : ""
                              }`}
                            >
                              {goal.text}
                            </label>
                            <Badge
                              variant={
                                goal.priority === "high"
                                  ? "destructive"
                                  : goal.priority === "medium"
                                    ? "default"
                                    : "secondary"
                              }
                              className="ml-2"
                            >
                              {goal.priority}
                            </Badge>
                          </div>
                          {goal.moduleRef && (
                            <p className="text-xs text-muted-foreground flex items-center gap-1">
                              <ArrowRight className="h-3 w-3" />
                              From: {goal.moduleRef.title}
                            </p>
                          )}
                          {goal.dueDate && (
                            <p className="text-xs text-muted-foreground flex items-center gap-1">
                              <CalendarIcon className="h-3 w-3" />
                              Due: {goal.dueDate}
                            </p>
                          )}
                        </div>
                      </div>
                    ))}

                    {weeklyGoals.length === 0 && (
                      <div className="flex items-center justify-center h-24">
                        <p className="text-sm text-muted-foreground">No goals for this week</p>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="monthly">
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="flex items-center gap-2">
                        <Target className="h-5 w-5" />
                        Monthly Goals
                      </CardTitle>
                      <CardDescription>Bigger goals for this month</CardDescription>
                    </div>
                    <Button variant="outline" size="sm" className="gap-1">
                      <Plus className="h-3 w-3" />
                      Add
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {monthlyGoals.map((goal) => (
                      <div key={goal.id} className="flex items-start gap-3 pb-4 border-b last:border-0 last:pb-0">
                        <Checkbox id={`goal-${goal.id}`} checked={goal.status === "completed"} />
                        <div className="grid gap-1 flex-1">
                          <div className="flex items-start justify-between">
                            <label
                              htmlFor={`goal-${goal.id}`}
                              className={`text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 ${
                                goal.status === "completed" ? "line-through text-muted-foreground" : ""
                              }`}
                            >
                              {goal.text}
                            </label>
                            <Badge
                              variant={
                                goal.priority === "high"
                                  ? "destructive"
                                  : goal.priority === "medium"
                                    ? "default"
                                    : "secondary"
                              }
                              className="ml-2"
                            >
                              {goal.priority}
                            </Badge>
                          </div>
                          {goal.roadmapRef && (
                            <p className="text-xs text-muted-foreground flex items-center gap-1">
                              <ArrowRight className="h-3 w-3" />
                              From: {goal.roadmapRef.title}
                            </p>
                          )}
                          {goal.dueDate && (
                            <p className="text-xs text-muted-foreground flex items-center gap-1">
                              <CalendarIcon className="h-3 w-3" />
                              Due: {goal.dueDate}
                            </p>
                          )}
                        </div>
                      </div>
                    ))}

                    {monthlyGoals.length === 0 && (
                      <div className="flex items-center justify-center h-24">
                        <p className="text-sm text-muted-foreground">No goals for this month</p>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="completed">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Target className="h-5 w-5" />
                    Completed Goals
                  </CardTitle>
                  <CardDescription>Your achievements</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {completedGoals.map((goal) => (
                      <div key={goal.id} className="flex items-start gap-3 pb-4 border-b last:border-0 last:pb-0">
                        <Checkbox id={`goal-${goal.id}`} checked={true} />
                        <div className="grid gap-1 flex-1">
                          <div className="flex items-start justify-between">
                            <label
                              htmlFor={`goal-${goal.id}`}
                              className="text-sm font-medium leading-none line-through text-muted-foreground"
                            >
                              {goal.text}
                            </label>
                            <span className="text-xs text-muted-foreground">{goal.completedAt}</span>
                          </div>
                        </div>
                      </div>
                    ))}

                    {completedGoals.length === 0 && (
                      <div className="flex items-center justify-center h-24">
                        <p className="text-sm text-muted-foreground">No completed goals yet</p>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>

        <div>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CalendarIcon className="h-5 w-5" />
                Calendar
              </CardTitle>
              <CardDescription>View your goal schedule</CardDescription>
            </CardHeader>
            <CardContent>
              <Calendar mode="range" className="rounded-md border" />
            </CardContent>
          </Card>

          <Card className="mt-6">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Target className="h-5 w-5" />
                Goal Stats
              </CardTitle>
              <CardDescription>Your progress overview</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 border rounded-lg text-center">
                    <p className="text-3xl font-bold text-primary">
                      {dailyGoals.filter((g) => g.status === "completed").length}/{dailyGoals.length}
                    </p>
                    <p className="text-sm text-muted-foreground">Today's Goals</p>
                  </div>
                  <div className="p-4 border rounded-lg text-center">
                    <p className="text-3xl font-bold text-primary">
                      {weeklyGoals.filter((g) => g.status === "completed").length}/{weeklyGoals.length}
                    </p>
                    <p className="text-sm text-muted-foreground">Weekly Goals</p>
                  </div>
                </div>

                <div className="space-y-2">
                  <h3 className="text-sm font-medium">Completion Rate</h3>
                  <div className="w-full bg-muted rounded-full h-2.5">
                    <div className="bg-primary h-2.5 rounded-full" style={{ width: "78%" }}></div>
                  </div>
                  <p className="text-xs text-right text-muted-foreground">78% this month</p>
                </div>

                <div className="space-y-2">
                  <h3 className="text-sm font-medium">Goal Categories</h3>
                  <div className="space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="text-xs">Coding Practice</span>
                      <span className="text-xs text-muted-foreground">45%</span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-1.5">
                      <div className="bg-blue-500 h-1.5 rounded-full" style={{ width: "45%" }}></div>
                    </div>
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="text-xs">Learning</span>
                      <span className="text-xs text-muted-foreground">30%</span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-1.5">
                      <div className="bg-green-500 h-1.5 rounded-full" style={{ width: "30%" }}></div>
                    </div>
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="text-xs">Projects</span>
                      <span className="text-xs text-muted-foreground">25%</span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-1.5">
                      <div className="bg-amber-500 h-1.5 rounded-full" style={{ width: "25%" }}></div>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
