"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { CheckCircle, Clock, Plus, Target, Trophy } from "lucide-react"

export function GoalTracker() {
  // Mock data for goals
  const goals = [
    {
      id: 1,
      title: "Solve 100 LeetCode problems",
      category: "Coding",
      progress: 65,
      target: 100,
      current: 65,
      deadline: "June 30, 2023",
      daysLeft: 18,
      status: "In Progress",
    },
    {
      id: 2,
      title: "Contribute to 5 open source projects",
      category: "GitHub",
      progress: 60,
      target: 5,
      current: 3,
      deadline: "July 15, 2023",
      daysLeft: 33,
      status: "In Progress",
    },
    {
      id: 3,
      title: "Write 10 technical blog posts",
      category: "Content",
      progress: 20,
      target: 10,
      current: 2,
      deadline: "August 31, 2023",
      daysLeft: 80,
      status: "In Progress",
    },
    {
      id: 4,
      title: "Complete React Advanced course",
      category: "Learning",
      progress: 100,
      target: 1,
      current: 1,
      deadline: "May 15, 2023",
      daysLeft: 0,
      status: "Completed",
    },
  ]

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="text-xl flex items-center">
              <Target className="h-5 w-5 mr-2 text-accent-blue" />
              Goal Tracker
            </CardTitle>
            <CardDescription>Track your progress towards your coding goals</CardDescription>
          </div>
          <Button size="sm">
            <Plus className="h-4 w-4 mr-2" />
            New Goal
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-accent-purple/20 flex items-center justify-center">
                    <Target className="h-5 w-5 text-accent-purple" />
                  </div>
                  <div>
                    <div className="text-sm text-muted">Active Goals</div>
                    <div className="text-2xl font-bold">3</div>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-accent-orange/20 flex items-center justify-center">
                    <CheckCircle className="h-5 w-5 text-accent-orange" />
                  </div>
                  <div>
                    <div className="text-sm text-muted">Completed</div>
                    <div className="text-2xl font-bold">1</div>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-accent-blue/20 flex items-center justify-center">
                    <Trophy className="h-5 w-5 text-accent-blue" />
                  </div>
                  <div>
                    <div className="text-sm text-muted">Achievement Points</div>
                    <div className="text-2xl font-bold">250</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-4">
            {goals.map((goal) => (
              <Card key={goal.id}>
                <CardContent className="p-4">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="font-bold text-lg">{goal.title}</h3>
                        <Badge variant="outline">{goal.category}</Badge>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-muted mt-1">
                        <Clock className="h-4 w-4" />
                        <span>
                          {goal.status === "Completed"
                            ? "Completed"
                            : goal.daysLeft > 0
                              ? `${goal.daysLeft} days left`
                              : "Deadline passed"}
                        </span>
                        <span>•</span>
                        <span>Deadline: {goal.deadline}</span>
                      </div>
                    </div>
                    <Badge
                      className={
                        goal.status === "Completed"
                          ? "bg-green-500"
                          : goal.progress >= 50
                            ? "bg-accent-blue"
                            : "bg-accent-orange"
                      }
                    >
                      {goal.status}
                    </Badge>
                  </div>

                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-muted">Progress</span>
                    <span className="text-sm font-medium">
                      {goal.current} / {goal.target} ({goal.progress}%)
                    </span>
                  </div>
                  <Progress value={goal.progress} className="h-2 mb-4" />

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      {goal.status === "Completed" ? (
                        <Badge className="bg-green-500">
                          <Trophy className="h-3 w-3 mr-1" />
                          Goal Achieved
                        </Badge>
                      ) : goal.progress >= 75 ? (
                        <Badge className="bg-accent-blue">Almost There!</Badge>
                      ) : goal.progress >= 50 ? (
                        <Badge className="bg-accent-purple">Halfway There!</Badge>
                      ) : goal.progress >= 25 ? (
                        <Badge className="bg-accent-orange">Getting Started</Badge>
                      ) : (
                        <Badge variant="outline">Just Started</Badge>
                      )}
                    </div>
                    <Button variant="outline" size="sm">
                      Update Progress
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="flex justify-center">
            <Button className="button-primary">
              <Plus className="h-4 w-4 mr-2" />
              Create New Goal
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
