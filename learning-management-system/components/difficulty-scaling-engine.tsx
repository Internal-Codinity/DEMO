"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Slider } from "@/components/ui/slider"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { TrendingUp, TrendingDown, Target, Brain, Zap, Settings, BarChart3, AlertTriangle } from "lucide-react"

interface DifficultyLevel {
  id: string
  name: string
  value: number
  color: string
  description: string
  criteria: {
    conceptComplexity: number
    prerequisiteKnowledge: number
    cognitiveLoad: number
    timeRequired: number
  }
}

interface LearnerProfile {
  id: string
  name: string
  currentLevel: number
  learningVelocity: number
  comprehensionRate: number
  retentionScore: number
  preferredPace: "slow" | "medium" | "fast"
  strugglingAreas: string[]
  strengths: string[]
}

interface ContentItem {
  id: string
  title: string
  baseDifficulty: number
  adaptedDifficulty: number
  topic: string
  type: "lesson" | "quiz" | "exercise" | "project"
  completionRate: number
  averageScore: number
  timeSpent: number
  adaptations: string[]
}

interface ScalingRule {
  id: string
  name: string
  condition: string
  action: string
  enabled: boolean
  priority: number
}

export function DifficultyScalingEngine() {
  const [difficultyLevels] = useState<DifficultyLevel[]>([
    {
      id: "1",
      name: "Beginner",
      value: 1,
      color: "bg-green-500",
      description: "Basic concepts with guided practice",
      criteria: { conceptComplexity: 1, prerequisiteKnowledge: 1, cognitiveLoad: 2, timeRequired: 1 },
    },
    {
      id: "2",
      name: "Elementary",
      value: 2,
      color: "bg-blue-500",
      description: "Simple applications with examples",
      criteria: { conceptComplexity: 2, prerequisiteKnowledge: 2, cognitiveLoad: 3, timeRequired: 2 },
    },
    {
      id: "3",
      name: "Intermediate",
      value: 3,
      color: "bg-yellow-500",
      description: "Moderate complexity with some independence",
      criteria: { conceptComplexity: 3, prerequisiteKnowledge: 3, cognitiveLoad: 4, timeRequired: 3 },
    },
    {
      id: "4",
      name: "Advanced",
      value: 4,
      color: "bg-orange-500",
      description: "Complex problems requiring synthesis",
      criteria: { conceptComplexity: 4, prerequisiteKnowledge: 4, cognitiveLoad: 5, timeRequired: 4 },
    },
    {
      id: "5",
      name: "Expert",
      value: 5,
      color: "bg-red-500",
      description: "Mastery-level challenges and innovation",
      criteria: { conceptComplexity: 5, prerequisiteKnowledge: 5, cognitiveLoad: 5, timeRequired: 5 },
    },
  ])

  const [learnerProfile, setLearnerProfile] = useState<LearnerProfile>({
    id: "1",
    name: "Current Learner",
    currentLevel: 2.5,
    learningVelocity: 0.8,
    comprehensionRate: 0.75,
    retentionScore: 0.82,
    preferredPace: "medium",
    strugglingAreas: ["Advanced Algorithms", "System Design"],
    strengths: ["JavaScript Basics", "React Components"],
  })

  const [contentItems, setContentItems] = useState<ContentItem[]>([
    {
      id: "1",
      title: "Introduction to Variables",
      baseDifficulty: 1,
      adaptedDifficulty: 1.2,
      topic: "JavaScript Basics",
      type: "lesson",
      completionRate: 0.95,
      averageScore: 0.88,
      timeSpent: 25,
      adaptations: ["Added extra examples", "Simplified explanations"],
    },
    {
      id: "2",
      title: "Array Methods Deep Dive",
      baseDifficulty: 3,
      adaptedDifficulty: 2.5,
      topic: "JavaScript Advanced",
      type: "lesson",
      completionRate: 0.72,
      averageScore: 0.65,
      timeSpent: 45,
      adaptations: ["Reduced complexity", "Added practice exercises"],
    },
    {
      id: "3",
      title: "React State Management",
      baseDifficulty: 4,
      adaptedDifficulty: 3.8,
      topic: "React Advanced",
      type: "exercise",
      completionRate: 0.68,
      averageScore: 0.71,
      timeSpent: 60,
      adaptations: ["Provided code templates", "Added debugging hints"],
    },
  ])

  const [scalingRules, setScalingRules] = useState<ScalingRule[]>([
    {
      id: "1",
      name: "Low Comprehension Adjustment",
      condition: "comprehensionRate < 0.7",
      action: "Reduce difficulty by 0.5 levels",
      enabled: true,
      priority: 1,
    },
    {
      id: "2",
      name: "High Performance Boost",
      condition: "averageScore > 0.9 AND completionRate > 0.9",
      action: "Increase difficulty by 0.3 levels",
      enabled: true,
      priority: 2,
    },
    {
      id: "3",
      name: "Struggling Area Support",
      condition: "topic in strugglingAreas",
      action: "Reduce difficulty by 0.2 levels and add scaffolding",
      enabled: true,
      priority: 3,
    },
    {
      id: "4",
      name: "Fast Learner Acceleration",
      condition: "learningVelocity > 1.2",
      action: "Increase difficulty by 0.4 levels",
      enabled: true,
      priority: 4,
    },
  ])

  const [autoScaling, setAutoScaling] = useState(true)
  const [scalingSensitivity, setScalingSensitivity] = useState([0.7])
  const [selectedContent, setSelectedContent] = useState<string>("all")

  const calculateAdaptedDifficulty = (content: ContentItem, profile: LearnerProfile): number => {
    let adapted = content.baseDifficulty

    // Apply scaling rules
    scalingRules.forEach((rule) => {
      if (!rule.enabled) return

      // Simplified rule evaluation
      if (rule.condition.includes("comprehensionRate < 0.7") && profile.comprehensionRate < 0.7) {
        adapted -= 0.5
      }
      if (rule.condition.includes("averageScore > 0.9") && content.averageScore > 0.9 && content.completionRate > 0.9) {
        adapted += 0.3
      }
      if (
        rule.condition.includes("strugglingAreas") &&
        profile.strugglingAreas.some((area) => content.topic.includes(area))
      ) {
        adapted -= 0.2
      }
      if (rule.condition.includes("learningVelocity > 1.2") && profile.learningVelocity > 1.2) {
        adapted += 0.4
      }
    })

    // Apply sensitivity scaling
    const sensitivityFactor = scalingSensitivity[0]
    adapted = content.baseDifficulty + (adapted - content.baseDifficulty) * sensitivityFactor

    return Math.max(1, Math.min(5, adapted))
  }

  const getDifficultyColor = (difficulty: number): string => {
    if (difficulty <= 1.5) return "bg-green-500"
    if (difficulty <= 2.5) return "bg-blue-500"
    if (difficulty <= 3.5) return "bg-yellow-500"
    if (difficulty <= 4.5) return "bg-orange-500"
    return "bg-red-500"
  }

  const getDifficultyName = (difficulty: number): string => {
    if (difficulty <= 1.5) return "Beginner"
    if (difficulty <= 2.5) return "Elementary"
    if (difficulty <= 3.5) return "Intermediate"
    if (difficulty <= 4.5) return "Advanced"
    return "Expert"
  }

  const getScalingDirection = (base: number, adapted: number): "up" | "down" | "same" => {
    if (adapted > base + 0.1) return "up"
    if (adapted < base - 0.1) return "down"
    return "same"
  }

  const toggleRule = (ruleId: string) => {
    setScalingRules((rules) => rules.map((rule) => (rule.id === ruleId ? { ...rule, enabled: !rule.enabled } : rule)))
  }

  const filteredContent =
    selectedContent === "all" ? contentItems : contentItems.filter((item) => item.type === selectedContent)

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Difficulty Scaling Engine</h2>
          <p className="text-muted-foreground">Automatically adjust content difficulty based on learner performance</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <Label htmlFor="auto-scaling">Auto Scaling</Label>
            <Switch id="auto-scaling" checked={autoScaling} onCheckedChange={setAutoScaling} />
          </div>
          <Button variant="outline">
            <Settings className="h-4 w-4 mr-2" />
            Configure
          </Button>
        </div>
      </div>

      <Tabs defaultValue="overview" className="space-y-4">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="content">Content Scaling</TabsTrigger>
          <TabsTrigger value="rules">Scaling Rules</TabsTrigger>
          <TabsTrigger value="profile">Learner Profile</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          {/* Key Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-2">
                  <Target className="h-5 w-5 text-blue-500" />
                  <div>
                    <p className="text-2xl font-bold">{learnerProfile.currentLevel.toFixed(1)}</p>
                    <p className="text-sm text-muted-foreground">Current Level</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-2">
                  <Brain className="h-5 w-5 text-green-500" />
                  <div>
                    <p className="text-2xl font-bold">{Math.round(learnerProfile.comprehensionRate * 100)}%</p>
                    <p className="text-sm text-muted-foreground">Comprehension</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-2">
                  <Zap className="h-5 w-5 text-purple-500" />
                  <div>
                    <p className="text-2xl font-bold">{learnerProfile.learningVelocity.toFixed(1)}x</p>
                    <p className="text-sm text-muted-foreground">Learning Velocity</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-2">
                  <BarChart3 className="h-5 w-5 text-orange-500" />
                  <div>
                    <p className="text-2xl font-bold">
                      {contentItems.filter((item) => item.adaptedDifficulty !== item.baseDifficulty).length}
                    </p>
                    <p className="text-sm text-muted-foreground">Adapted Items</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Scaling Sensitivity */}
          <Card>
            <CardHeader>
              <CardTitle>Scaling Sensitivity</CardTitle>
              <p className="text-sm text-muted-foreground">Adjust how aggressively the system adapts difficulty</p>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <Label>Sensitivity Level</Label>
                  <span className="text-sm font-medium">{scalingSensitivity[0].toFixed(1)}</span>
                </div>
                <Slider
                  value={scalingSensitivity}
                  onValueChange={setScalingSensitivity}
                  max={1}
                  min={0.1}
                  step={0.1}
                  className="w-full"
                />
                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>Conservative</span>
                  <span>Moderate</span>
                  <span>Aggressive</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Recent Adaptations */}
          <Card>
            <CardHeader>
              <CardTitle>Recent Adaptations</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {contentItems.slice(0, 3).map((item) => {
                  const direction = getScalingDirection(item.baseDifficulty, item.adaptedDifficulty)
                  return (
                    <div key={item.id} className="flex items-center justify-between p-3 rounded border">
                      <div className="flex items-center gap-3">
                        <div className="flex items-center gap-1">
                          {direction === "up" && <TrendingUp className="h-4 w-4 text-green-500" />}
                          {direction === "down" && <TrendingDown className="h-4 w-4 text-red-500" />}
                          {direction === "same" && <Target className="h-4 w-4 text-gray-500" />}
                        </div>
                        <div>
                          <p className="font-medium">{item.title}</p>
                          <p className="text-sm text-muted-foreground">
                            {item.baseDifficulty.toFixed(1)} → {item.adaptedDifficulty.toFixed(1)}
                          </p>
                        </div>
                      </div>
                      <Badge className={getDifficultyColor(item.adaptedDifficulty)}>
                        {getDifficultyName(item.adaptedDifficulty)}
                      </Badge>
                    </div>
                  )
                })}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="content" className="space-y-4">
          {/* Content Filter */}
          <div className="flex items-center gap-4">
            <Label>Filter by type:</Label>
            <Select value={selectedContent} onValueChange={setSelectedContent}>
              <SelectTrigger className="w-48">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Content</SelectItem>
                <SelectItem value="lesson">Lessons</SelectItem>
                <SelectItem value="quiz">Quizzes</SelectItem>
                <SelectItem value="exercise">Exercises</SelectItem>
                <SelectItem value="project">Projects</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Content Items */}
          <div className="space-y-4">
            {filteredContent.map((item) => {
              const adaptedDifficulty = calculateAdaptedDifficulty(item, learnerProfile)
              const direction = getScalingDirection(item.baseDifficulty, adaptedDifficulty)

              return (
                <Card key={item.id}>
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <h3 className="font-semibold">{item.title}</h3>
                          <Badge variant="outline">{item.type}</Badge>
                        </div>
                        <p className="text-sm text-muted-foreground mb-2">{item.topic}</p>

                        <div className="flex items-center gap-4 text-sm">
                          <span>Completion: {Math.round(item.completionRate * 100)}%</span>
                          <span>Avg Score: {Math.round(item.averageScore * 100)}%</span>
                          <span>Time: {item.timeSpent}m</span>
                        </div>
                      </div>

                      <div className="flex items-center gap-3">
                        <div className="text-right">
                          <div className="flex items-center gap-2">
                            {direction === "up" && <TrendingUp className="h-4 w-4 text-green-500" />}
                            {direction === "down" && <TrendingDown className="h-4 w-4 text-red-500" />}
                            {direction === "same" && <Target className="h-4 w-4 text-gray-500" />}
                            <span className="text-sm font-medium">
                              {item.baseDifficulty.toFixed(1)} → {adaptedDifficulty.toFixed(1)}
                            </span>
                          </div>
                          <Badge className={getDifficultyColor(adaptedDifficulty)}>
                            {getDifficultyName(adaptedDifficulty)}
                          </Badge>
                        </div>
                      </div>
                    </div>

                    {item.adaptations.length > 0 && (
                      <div className="mt-3 pt-3 border-t">
                        <p className="text-sm font-medium mb-1">Applied Adaptations:</p>
                        <div className="flex flex-wrap gap-1">
                          {item.adaptations.map((adaptation, index) => (
                            <Badge key={index} variant="secondary" className="text-xs">
                              {adaptation}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </TabsContent>

        <TabsContent value="rules" className="space-y-4">
          <div className="space-y-4">
            {scalingRules.map((rule) => (
              <Card key={rule.id}>
                <CardContent className="p-4">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <h3 className="font-semibold">{rule.name}</h3>
                        <Badge variant="outline">Priority {rule.priority}</Badge>
                      </div>
                      <div className="space-y-1 text-sm">
                        <p>
                          <span className="font-medium">Condition:</span> {rule.condition}
                        </p>
                        <p>
                          <span className="font-medium">Action:</span> {rule.action}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Switch checked={rule.enabled} onCheckedChange={() => toggleRule(rule.id)} />
                      <Button variant="ghost" size="sm">
                        <Settings className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="profile" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Performance Metrics</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <div className="flex justify-between mb-2">
                    <Label>Current Level</Label>
                    <span className="text-sm font-medium">{learnerProfile.currentLevel.toFixed(1)}</span>
                  </div>
                  <Progress value={learnerProfile.currentLevel * 20} className="h-2" />
                </div>

                <div>
                  <div className="flex justify-between mb-2">
                    <Label>Comprehension Rate</Label>
                    <span className="text-sm font-medium">{Math.round(learnerProfile.comprehensionRate * 100)}%</span>
                  </div>
                  <Progress value={learnerProfile.comprehensionRate * 100} className="h-2" />
                </div>

                <div>
                  <div className="flex justify-between mb-2">
                    <Label>Retention Score</Label>
                    <span className="text-sm font-medium">{Math.round(learnerProfile.retentionScore * 100)}%</span>
                  </div>
                  <Progress value={learnerProfile.retentionScore * 100} className="h-2" />
                </div>

                <div>
                  <div className="flex justify-between mb-2">
                    <Label>Learning Velocity</Label>
                    <span className="text-sm font-medium">{learnerProfile.learningVelocity.toFixed(1)}x</span>
                  </div>
                  <Progress value={Math.min(learnerProfile.learningVelocity * 50, 100)} className="h-2" />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Learning Preferences</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label className="text-sm font-medium">Preferred Pace</Label>
                  <Badge
                    className="ml-2"
                    variant={
                      learnerProfile.preferredPace === "fast"
                        ? "default"
                        : learnerProfile.preferredPace === "medium"
                          ? "secondary"
                          : "outline"
                    }
                  >
                    {learnerProfile.preferredPace}
                  </Badge>
                </div>

                <div>
                  <Label className="text-sm font-medium mb-2 block">Struggling Areas</Label>
                  <div className="flex flex-wrap gap-2">
                    {learnerProfile.strugglingAreas.map((area, index) => (
                      <Badge key={index} variant="destructive" className="text-xs">
                        <AlertTriangle className="h-3 w-3 mr-1" />
                        {area}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div>
                  <Label className="text-sm font-medium mb-2 block">Strengths</Label>
                  <div className="flex flex-wrap gap-2">
                    {learnerProfile.strengths.map((strength, index) => (
                      <Badge key={index} variant="default" className="text-xs bg-green-500">
                        <Zap className="h-3 w-3 mr-1" />
                        {strength}
                      </Badge>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="analytics" className="space-y-4">
          {/* Difficulty Distribution */}
          <Card>
            <CardHeader>
              <CardTitle>Difficulty Distribution</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {difficultyLevels.map((level) => {
                  const count = contentItems.filter((item) => Math.floor(item.adaptedDifficulty) === level.value).length
                  const percentage = (count / contentItems.length) * 100

                  return (
                    <div key={level.id} className="flex items-center gap-4">
                      <div className="w-20 text-sm font-medium">{level.name}</div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <Progress value={percentage} className="flex-1 h-2" />
                          <span className="text-sm w-12">{count} items</span>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </CardContent>
          </Card>

          {/* Scaling Impact */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5 text-green-500" />
                  <div>
                    <p className="text-2xl font-bold">
                      {contentItems.filter((item) => item.adaptedDifficulty > item.baseDifficulty).length}
                    </p>
                    <p className="text-sm text-muted-foreground">Scaled Up</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-2">
                  <TrendingDown className="h-5 w-5 text-red-500" />
                  <div>
                    <p className="text-2xl font-bold">
                      {contentItems.filter((item) => item.adaptedDifficulty < item.baseDifficulty).length}
                    </p>
                    <p className="text-sm text-muted-foreground">Scaled Down</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-2">
                  <Target className="h-5 w-5 text-gray-500" />
                  <div>
                    <p className="text-2xl font-bold">
                      {
                        contentItems.filter((item) => Math.abs(item.adaptedDifficulty - item.baseDifficulty) < 0.1)
                          .length
                      }
                    </p>
                    <p className="text-sm text-muted-foreground">Unchanged</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
