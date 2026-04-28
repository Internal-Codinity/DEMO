"use client"

// Feature 3: Prerequisite Management
import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Lock, Unlock, CheckCircle, Clock, AlertTriangle, BookOpen, Target, TrendingUp } from "lucide-react"

interface Prerequisite {
  id: string
  type: "course" | "lesson" | "quiz" | "skill" | "project"
  title: string
  description?: string
  required: boolean
  minimumScore?: number
  estimatedTime?: number
  skills?: string[]
}

interface UnlockCondition {
  id: string
  type: "completion" | "score" | "time_spent" | "skill_level" | "date" | "custom"
  description: string
  value: number | string | Date
  currentValue?: number | string
  progress?: number
}

interface ContentItem {
  id: string
  title: string
  type: "course" | "lesson" | "quiz" | "project"
  isLocked: boolean
  prerequisites: Prerequisite[]
  unlockConditions: UnlockCondition[]
  userProgress: {
    completed: boolean
    score?: number
    timeSpent?: number
    lastAccessed?: Date
  }
  estimatedUnlockTime?: number
  difficulty: number
}

interface PrerequisiteManagerProps {
  contentItems: ContentItem[]
  userId: string
  onUnlockContent?: (contentId: string) => void
}

export function PrerequisiteManager({ contentItems, userId, onUnlockContent }: PrerequisiteManagerProps) {
  const [selectedContent, setSelectedContent] = useState<string | null>(null)
  const [unlockProgress, setUnlockProgress] = useState<Record<string, number>>({})

  useEffect(() => {
    // Calculate unlock progress for each locked item
    const progress: Record<string, number> = {}

    contentItems.forEach((item) => {
      if (item.isLocked) {
        const totalConditions = item.unlockConditions.length
        const metConditions = item.unlockConditions.filter((condition) => isConditionMet(condition)).length

        progress[item.id] = totalConditions > 0 ? (metConditions / totalConditions) * 100 : 0
      }
    })

    setUnlockProgress(progress)
  }, [contentItems])

  const isConditionMet = (condition: UnlockCondition): boolean => {
    switch (condition.type) {
      case "completion":
        return condition.currentValue === "completed"
      case "score":
        return (condition.currentValue as number) >= (condition.value as number)
      case "time_spent":
        return (condition.currentValue as number) >= (condition.value as number)
      case "skill_level":
        return (condition.currentValue as number) >= (condition.value as number)
      case "date":
        return new Date() >= new Date(condition.value as string)
      default:
        return false
    }
  }

  const getPrerequisiteStatus = (prerequisite: Prerequisite) => {
    // Mock logic - in real implementation, check against user progress
    const isCompleted = Math.random() > 0.5 // Mock completion status
    const score = Math.floor(Math.random() * 100)

    if (prerequisite.type === "skill") {
      return {
        completed: isCompleted,
        score: score,
        status: isCompleted ? "completed" : "in-progress",
      }
    }

    return {
      completed: isCompleted,
      score: prerequisite.minimumScore ? score : undefined,
      status: isCompleted ? "completed" : score > 0 ? "in-progress" : "not-started",
    }
  }

  const calculateTimeToUnlock = (item: ContentItem): string => {
    const incompletePrereqs = item.prerequisites.filter((prereq) => !getPrerequisiteStatus(prereq).completed)

    const totalTime = incompletePrereqs.reduce((time, prereq) => time + (prereq.estimatedTime || 0), 0)

    if (totalTime === 0) return "Ready to unlock"
    if (totalTime < 60) return `${totalTime} minutes`
    if (totalTime < 1440) return `${Math.round(totalTime / 60)} hours`
    return `${Math.round(totalTime / 1440)} days`
  }

  const getUnlockRecommendations = (item: ContentItem) => {
    const incompletePrereqs = item.prerequisites
      .filter((prereq) => !getPrerequisiteStatus(prereq).completed)
      .sort((a, b) => (a.estimatedTime || 0) - (b.estimatedTime || 0))

    return incompletePrereqs.slice(0, 3) // Top 3 recommendations
  }

  const selectedItem = selectedContent ? contentItems.find((item) => item.id === selectedContent) : null

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Lock className="h-5 w-5" />
            Prerequisite Management
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="overview">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="locked">Locked Content</TabsTrigger>
              <TabsTrigger value="progress">Progress</TabsTrigger>
              <TabsTrigger value="recommendations">Recommendations</TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Card>
                  <CardContent className="pt-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-muted-foreground">Available Content</p>
                        <p className="text-2xl font-bold text-green-600">
                          {contentItems.filter((item) => !item.isLocked).length}
                        </p>
                      </div>
                      <Unlock className="h-8 w-8 text-green-600" />
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="pt-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-muted-foreground">Locked Content</p>
                        <p className="text-2xl font-bold text-orange-600">
                          {contentItems.filter((item) => item.isLocked).length}
                        </p>
                      </div>
                      <Lock className="h-8 w-8 text-orange-600" />
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="pt-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-muted-foreground">Nearly Unlocked</p>
                        <p className="text-2xl font-bold text-blue-600">
                          {Object.values(unlockProgress).filter((progress) => progress >= 75).length}
                        </p>
                      </div>
                      <TrendingUp className="h-8 w-8 text-blue-600" />
                    </div>
                  </CardContent>
                </Card>
              </div>

              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Recent Unlocks</h3>
                <div className="space-y-2">
                  {contentItems
                    .filter((item) => !item.isLocked && item.userProgress.lastAccessed)
                    .slice(0, 3)
                    .map((item) => (
                      <div key={item.id} className="flex items-center gap-3 p-3 border rounded-md">
                        <CheckCircle className="h-5 w-5 text-green-500" />
                        <div className="flex-1">
                          <p className="font-medium">{item.title}</p>
                          <p className="text-sm text-muted-foreground">
                            Unlocked {item.userProgress.lastAccessed?.toLocaleDateString()}
                          </p>
                        </div>
                        <Badge variant="outline">{item.type}</Badge>
                      </div>
                    ))}
                </div>
              </div>
            </TabsContent>

            <TabsContent value="locked" className="space-y-4">
              <div className="space-y-4">
                {contentItems
                  .filter((item) => item.isLocked)
                  .map((item) => (
                    <Card key={item.id} className="cursor-pointer hover:shadow-md transition-shadow">
                      <CardContent className="p-4">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2">
                              <Lock className="h-4 w-4 text-orange-500" />
                              <h4 className="font-medium">{item.title}</h4>
                              <Badge variant="outline">{item.type}</Badge>
                            </div>

                            <div className="space-y-2">
                              <div className="flex items-center gap-2">
                                <Progress value={unlockProgress[item.id] || 0} className="flex-1 h-2" />
                                <span className="text-sm text-muted-foreground">
                                  {Math.round(unlockProgress[item.id] || 0)}%
                                </span>
                              </div>

                              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                                <span className="flex items-center gap-1">
                                  <Clock className="h-3 w-3" />
                                  {calculateTimeToUnlock(item)}
                                </span>
                                <span className="flex items-center gap-1">
                                  <Target className="h-3 w-3" />
                                  {item.prerequisites.length} prerequisites
                                </span>
                              </div>
                            </div>
                          </div>

                          <Button variant="outline" size="sm" onClick={() => setSelectedContent(item.id)}>
                            View Details
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
              </div>
            </TabsContent>

            <TabsContent value="progress" className="space-y-4">
              <div className="space-y-4">
                {contentItems.map((item) => (
                  <Card key={item.id}>
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-2">
                          {item.isLocked ? (
                            <Lock className="h-4 w-4 text-orange-500" />
                          ) : (
                            <Unlock className="h-4 w-4 text-green-500" />
                          )}
                          <h4 className="font-medium">{item.title}</h4>
                        </div>
                        <Badge variant={item.isLocked ? "destructive" : "default"}>
                          {item.isLocked ? "Locked" : "Available"}
                        </Badge>
                      </div>

                      {item.isLocked && (
                        <div className="space-y-2">
                          <h5 className="text-sm font-medium">Unlock Conditions:</h5>
                          {item.unlockConditions.map((condition) => (
                            <div key={condition.id} className="flex items-center gap-2 text-sm">
                              {isConditionMet(condition) ? (
                                <CheckCircle className="h-4 w-4 text-green-500" />
                              ) : (
                                <Clock className="h-4 w-4 text-orange-500" />
                              )}
                              <span className={isConditionMet(condition) ? "line-through text-muted-foreground" : ""}>
                                {condition.description}
                              </span>
                              {condition.progress !== undefined && (
                                <Progress value={condition.progress} className="w-20 h-2" />
                              )}
                            </div>
                          ))}
                        </div>
                      )}
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="recommendations" className="space-y-4">
              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Recommended Learning Path</h3>
                {contentItems
                  .filter((item) => item.isLocked)
                  .sort((a, b) => (unlockProgress[b.id] || 0) - (unlockProgress[a.id] || 0))
                  .slice(0, 3)
                  .map((item, index) => (
                    <Card key={item.id}>
                      <CardContent className="p-4">
                        <div className="flex items-start gap-4">
                          <div className="flex-shrink-0 w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-medium">
                            {index + 1}
                          </div>
                          <div className="flex-1">
                            <h4 className="font-medium mb-2">{item.title}</h4>
                            <p className="text-sm text-muted-foreground mb-3">
                              Complete these prerequisites to unlock this content:
                            </p>
                            <div className="space-y-2">
                              {getUnlockRecommendations(item).map((prereq) => {
                                const status = getPrerequisiteStatus(prereq)
                                return (
                                  <div key={prereq.id} className="flex items-center gap-2 text-sm">
                                    {status.completed ? (
                                      <CheckCircle className="h-4 w-4 text-green-500" />
                                    ) : (
                                      <BookOpen className="h-4 w-4 text-blue-500" />
                                    )}
                                    <span className={status.completed ? "line-through text-muted-foreground" : ""}>
                                      {prereq.title}
                                    </span>
                                    {prereq.estimatedTime && (
                                      <Badge variant="outline" className="text-xs">
                                        {prereq.estimatedTime}m
                                      </Badge>
                                    )}
                                  </div>
                                )
                              })}
                            </div>
                            <Button className="mt-3" size="sm" disabled={getUnlockRecommendations(item).length === 0}>
                              Start Learning Path
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      {/* Detail Modal for Selected Content */}
      {selectedItem && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Lock className="h-5 w-5 text-orange-500" />
              {selectedItem.title}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <h4 className="font-medium mb-2">Prerequisites ({selectedItem.prerequisites.length})</h4>
                <div className="space-y-2">
                  {selectedItem.prerequisites.map((prereq) => {
                    const status = getPrerequisiteStatus(prereq)
                    return (
                      <div key={prereq.id} className="flex items-center justify-between p-3 border rounded-md">
                        <div className="flex items-center gap-3">
                          {status.completed ? (
                            <CheckCircle className="h-5 w-5 text-green-500" />
                          ) : (
                            <AlertTriangle className="h-5 w-5 text-orange-500" />
                          )}
                          <div>
                            <p className="font-medium">{prereq.title}</p>
                            {prereq.description && (
                              <p className="text-sm text-muted-foreground">{prereq.description}</p>
                            )}
                          </div>
                        </div>
                        <div className="text-right">
                          <Badge variant={status.completed ? "default" : "outline"}>{status.status}</Badge>
                          {status.score !== undefined && (
                            <p className="text-sm text-muted-foreground mt-1">
                              Score: {status.score}%{prereq.minimumScore && ` (need ${prereq.minimumScore}%)`}
                            </p>
                          )}
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>

              <div className="flex gap-2">
                <Button onClick={() => setSelectedContent(null)} variant="outline">
                  Close
                </Button>
                <Button disabled={unlockProgress[selectedItem.id] < 100}>
                  {unlockProgress[selectedItem.id] >= 100 ? "Unlock Content" : "Complete Prerequisites"}
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}

// Mock data for demonstration
const mockContentItems: ContentItem[] = [
  {
    id: "advanced-sql",
    title: "Advanced SQL Queries",
    type: "course",
    isLocked: true,
    prerequisites: [
      {
        id: "basic-sql",
        type: "course",
        title: "SQL Fundamentals",
        required: true,
        minimumScore: 80,
        estimatedTime: 120,
      },
      {
        id: "database-design",
        type: "course",
        title: "Database Design Principles",
        required: true,
        minimumScore: 75,
        estimatedTime: 90,
      },
    ],
    unlockConditions: [
      {
        id: "sql-completion",
        type: "completion",
        description: "Complete SQL Fundamentals course",
        value: "completed",
        currentValue: "in-progress",
        progress: 75,
      },
      {
        id: "design-score",
        type: "score",
        description: "Score 75% or higher on Database Design final quiz",
        value: 75,
        currentValue: 65,
        progress: 87,
      },
    ],
    userProgress: {
      completed: false,
      lastAccessed: new Date(),
    },
    difficulty: 0.8,
  },
]

export default function PrerequisiteManagementDemo() {
  return (
    <div className="container py-6">
      <PrerequisiteManager
        contentItems={mockContentItems}
        userId="user123"
        onUnlockContent={(contentId) => console.log("Unlocking:", contentId)}
      />
    </div>
  )
}
