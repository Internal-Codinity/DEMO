"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { CheckCircle, Circle, Clock, Target } from "lucide-react"

interface Checkpoint {
  id: string
  title: string
  description: string
  courseId: string
  moduleId: string
  type: "quiz" | "project" | "milestone" | "assessment"
  requiredScore: number
  maxAttempts: number
  timeLimit?: number
  prerequisites: string[]
  status: "locked" | "available" | "in-progress" | "completed" | "failed"
  attempts: CheckpointAttempt[]
  unlockDate?: Date
  dueDate?: Date
}

interface CheckpointAttempt {
  id: string
  startedAt: Date
  completedAt?: Date
  score: number
  passed: boolean
  feedback?: string
}

export function ProgressCheckpoints() {
  const [checkpoints, setCheckpoints] = useState<Checkpoint[]>([])
  const [selectedCheckpoint, setSelectedCheckpoint] = useState<Checkpoint | null>(null)

  useEffect(() => {
    // Mock data
    setCheckpoints([
      {
        id: "1",
        title: "React Fundamentals Quiz",
        description: "Test your understanding of React basics including components, props, and state",
        courseId: "react-course",
        moduleId: "fundamentals",
        type: "quiz",
        requiredScore: 80,
        maxAttempts: 3,
        timeLimit: 30,
        prerequisites: [],
        status: "completed",
        attempts: [
          {
            id: "1",
            startedAt: new Date("2024-01-15"),
            completedAt: new Date("2024-01-15"),
            score: 85,
            passed: true,
            feedback: "Great understanding of React fundamentals!",
          },
        ],
        dueDate: new Date("2024-02-01"),
      },
      {
        id: "2",
        title: "Component Architecture Project",
        description: "Build a complex React application demonstrating component composition",
        courseId: "react-course",
        moduleId: "advanced",
        type: "project",
        requiredScore: 75,
        maxAttempts: 2,
        prerequisites: ["1"],
        status: "in-progress",
        attempts: [
          {
            id: "2",
            startedAt: new Date("2024-01-20"),
            score: 0,
            passed: false,
          },
        ],
        dueDate: new Date("2024-02-15"),
      },
      {
        id: "3",
        title: "State Management Milestone",
        description: "Demonstrate mastery of React state management patterns",
        courseId: "react-course",
        moduleId: "state-management",
        type: "milestone",
        requiredScore: 85,
        maxAttempts: 1,
        prerequisites: ["1", "2"],
        status: "locked",
        attempts: [],
        unlockDate: new Date("2024-02-20"),
      },
    ])
  }, [])

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "completed":
        return <CheckCircle className="h-5 w-5 text-green-500" />
      case "in-progress":
        return <Clock className="h-5 w-5 text-blue-500" />
      case "available":
        return <Circle className="h-5 w-5 text-gray-500" />
      case "locked":
        return <Circle className="h-5 w-5 text-gray-300" />
      case "failed":
        return <Circle className="h-5 w-5 text-red-500" />
      default:
        return <Circle className="h-5 w-5" />
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "default"
      case "in-progress":
        return "secondary"
      case "available":
        return "outline"
      case "locked":
        return "outline"
      case "failed":
        return "destructive"
      default:
        return "outline"
    }
  }

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "quiz":
        return "📝"
      case "project":
        return "🚀"
      case "milestone":
        return "🎯"
      case "assessment":
        return "📊"
      default:
        return "📋"
    }
  }

  const calculateProgress = () => {
    const completed = checkpoints.filter((c) => c.status === "completed").length
    return (completed / checkpoints.length) * 100
  }

  const startCheckpoint = (checkpoint: Checkpoint) => {
    if (checkpoint.status === "available") {
      setCheckpoints((prev) => prev.map((c) => (c.id === checkpoint.id ? { ...c, status: "in-progress" as const } : c)))
    }
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Target className="h-5 w-5" />
            Progress Checkpoints
          </CardTitle>
          <CardDescription>Milestone assessments throughout your learning journey</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="mb-6">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm font-medium">Overall Progress</span>
              <span className="text-sm text-muted-foreground">
                {checkpoints.filter((c) => c.status === "completed").length} / {checkpoints.length} completed
              </span>
            </div>
            <Progress value={calculateProgress()} className="h-2" />
          </div>

          <div className="space-y-4">
            {checkpoints.map((checkpoint, index) => (
              <Card key={checkpoint.id} className="p-4">
                <div className="flex items-start gap-4">
                  <div className="flex flex-col items-center">
                    {getStatusIcon(checkpoint.status)}
                    {index < checkpoints.length - 1 && <div className="w-px h-8 bg-border mt-2" />}
                  </div>

                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-lg">{getTypeIcon(checkpoint.type)}</span>
                      <h4 className="font-semibold">{checkpoint.title}</h4>
                      <Badge variant={getStatusColor(checkpoint.status) as any}>{checkpoint.status}</Badge>
                    </div>

                    <p className="text-sm text-muted-foreground mb-3">{checkpoint.description}</p>

                    <div className="grid grid-cols-2 gap-4 mb-3">
                      <div className="text-sm">
                        <span className="font-medium">Required Score:</span> {checkpoint.requiredScore}%
                      </div>
                      <div className="text-sm">
                        <span className="font-medium">Max Attempts:</span> {checkpoint.maxAttempts}
                      </div>
                      {checkpoint.timeLimit && (
                        <div className="text-sm">
                          <span className="font-medium">Time Limit:</span> {checkpoint.timeLimit} minutes
                        </div>
                      )}
                      {checkpoint.dueDate && (
                        <div className="text-sm">
                          <span className="font-medium">Due Date:</span> {checkpoint.dueDate.toLocaleDateString()}
                        </div>
                      )}
                    </div>

                    {checkpoint.attempts.length > 0 && (
                      <div className="mb-3">
                        <h5 className="text-sm font-medium mb-2">Attempts:</h5>
                        <div className="space-y-2">
                          {checkpoint.attempts.map((attempt) => (
                            <div key={attempt.id} className="bg-muted p-2 rounded text-sm">
                              <div className="flex justify-between items-center">
                                <span>Score: {attempt.score}%</span>
                                <Badge variant={attempt.passed ? "default" : "destructive"}>
                                  {attempt.passed ? "Passed" : "Failed"}
                                </Badge>
                              </div>
                              {attempt.feedback && <p className="text-muted-foreground mt-1">{attempt.feedback}</p>}
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    <div className="flex gap-2">
                      {checkpoint.status === "available" && (
                        <Button size="sm" onClick={() => startCheckpoint(checkpoint)}>
                          Start {checkpoint.type}
                        </Button>
                      )}
                      {checkpoint.status === "in-progress" && (
                        <Button size="sm" variant="outline">
                          Continue
                        </Button>
                      )}
                      {checkpoint.status === "completed" && (
                        <Button size="sm" variant="outline">
                          Review
                        </Button>
                      )}
                      {checkpoint.status === "locked" && (
                        <Button size="sm" variant="outline" disabled>
                          Locked
                        </Button>
                      )}
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
