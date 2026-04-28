"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Slider } from "@/components/ui/slider"
import { Checkbox } from "@/components/ui/checkbox"
import { Separator } from "@/components/ui/separator"
import { Clock, Target, Zap, Brain, TrendingUp, RefreshCw, CheckCircle, AlertCircle, Lightbulb } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

interface WeeklyGoal {
  id: string
  title: string
  description: string
  priority: "high" | "medium" | "low"
  estimatedTime: number
  difficulty: number
  moduleId: string
  moduleName: string
  type: "skill" | "project" | "practice"
  dependencies: string[]
}

interface SprintConfig {
  availableHours: number
  focusLevel: number
  preferredDifficulty: number
  includeProjects: boolean
  includeSkills: boolean
  includePractice: boolean
  prioritizeWeakAreas: boolean
}

export function WeeklySprintGenerator() {
  const { toast } = useToast()

  const [config, setConfig] = useState<SprintConfig>({
    availableHours: 10,
    focusLevel: 70,
    preferredDifficulty: 50,
    includeProjects: true,
    includeSkills: true,
    includePractice: true,
    prioritizeWeakAreas: true,
  })

  const [generatedGoals, setGeneratedGoals] = useState<WeeklyGoal[]>([])
  const [isGenerating, setIsGenerating] = useState(false)
  const [currentWeekProgress, setCurrentWeekProgress] = useState(65)

  // Mock data for available modules and progress
  const availableModules = [
    {
      id: "react-fundamentals",
      name: "React Fundamentals",
      progress: 75,
      difficulty: 60,
      timeSpent: 180,
      weakAreas: ["State Management", "Props"],
    },
    {
      id: "javascript-advanced",
      name: "Advanced JavaScript",
      progress: 45,
      difficulty: 80,
      timeSpent: 120,
      weakAreas: ["Closures", "Async/Await"],
    },
    {
      id: "css-grid",
      name: "CSS Grid & Flexbox",
      progress: 30,
      difficulty: 40,
      timeSpent: 60,
      weakAreas: ["Grid Areas", "Responsive Design"],
    },
  ]

  const generateWeeklyGoals = () => {
    setIsGenerating(true)

    // Simulate AI generation
    setTimeout(() => {
      const goals: WeeklyGoal[] = []

      // Generate goals based on configuration
      if (config.includeSkills) {
        goals.push({
          id: "goal-1",
          title: "Master React State Management",
          description: "Complete useState and useEffect tutorials, build 2 practice components",
          priority: "high",
          estimatedTime: 180,
          difficulty: 65,
          moduleId: "react-fundamentals",
          moduleName: "React Fundamentals",
          type: "skill",
          dependencies: [],
        })
      }

      if (config.includeProjects) {
        goals.push({
          id: "goal-2",
          title: "Build Weather Dashboard",
          description: "Create a responsive weather app using React and external API",
          priority: "medium",
          estimatedTime: 240,
          difficulty: 70,
          moduleId: "react-fundamentals",
          moduleName: "React Fundamentals",
          type: "project",
          dependencies: ["goal-1"],
        })
      }

      if (config.includePractice) {
        goals.push({
          id: "goal-3",
          title: "JavaScript Async Practice",
          description: "Complete 10 coding challenges on promises and async/await",
          priority: "medium",
          estimatedTime: 120,
          difficulty: 75,
          moduleId: "javascript-advanced",
          moduleName: "Advanced JavaScript",
          type: "practice",
          dependencies: [],
        })
      }

      // Add more goals based on weak areas if prioritized
      if (config.prioritizeWeakAreas) {
        goals.push({
          id: "goal-4",
          title: "CSS Grid Layout Mastery",
          description: "Build 3 different layouts using CSS Grid",
          priority: "low",
          estimatedTime: 90,
          difficulty: 45,
          moduleId: "css-grid",
          moduleName: "CSS Grid & Flexbox",
          type: "skill",
          dependencies: [],
        })
      }

      // Filter goals based on available time and difficulty preference
      const filteredGoals = goals.filter((goal) => {
        const difficultyMatch = Math.abs(goal.difficulty - config.preferredDifficulty) <= 30
        return difficultyMatch
      })

      // Sort by priority and estimated time
      const sortedGoals = filteredGoals.sort((a, b) => {
        const priorityOrder = { high: 3, medium: 2, low: 1 }
        return priorityOrder[b.priority] - priorityOrder[a.priority]
      })

      // Limit goals to fit available time
      let totalTime = 0
      const finalGoals = sortedGoals.filter((goal) => {
        if (totalTime + goal.estimatedTime <= config.availableHours * 60) {
          totalTime += goal.estimatedTime
          return true
        }
        return false
      })

      setGeneratedGoals(finalGoals)
      setIsGenerating(false)

      toast({
        title: "Sprint Generated! 🚀",
        description: `Generated ${finalGoals.length} goals for this week (${Math.round(totalTime / 60)} hours total)`,
      })
    }, 2000)
  }

  const handleConfigChange = (key: keyof SprintConfig, value: any) => {
    setConfig((prev) => ({ ...prev, [key]: value }))
  }

  const getTotalEstimatedTime = () => {
    return generatedGoals.reduce((total, goal) => total + goal.estimatedTime, 0)
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high":
        return "text-red-600 bg-red-50 border-red-200"
      case "medium":
        return "text-yellow-600 bg-yellow-50 border-yellow-200"
      case "low":
        return "text-green-600 bg-green-50 border-green-200"
      default:
        return "text-gray-600 bg-gray-50 border-gray-200"
    }
  }

  return (
    <div className="grid gap-6 md:grid-cols-2">
      {/* Configuration Panel */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Brain className="h-5 w-5" />
            Sprint Configuration
          </CardTitle>
          <CardDescription>
            Customize your weekly learning sprint based on your availability and preferences
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Time Availability */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <label className="text-sm font-medium">Available Hours This Week</label>
              <span className="text-sm text-muted-foreground">{config.availableHours} hours</span>
            </div>
            <Slider
              value={[config.availableHours]}
              min={5}
              max={40}
              step={1}
              onValueChange={(value) => handleConfigChange("availableHours", value[0])}
            />
          </div>

          {/* Focus Level */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <label className="text-sm font-medium">Current Focus Level</label>
              <span className="text-sm text-muted-foreground">{config.focusLevel}%</span>
            </div>
            <Slider
              value={[config.focusLevel]}
              min={30}
              max={100}
              step={5}
              onValueChange={(value) => handleConfigChange("focusLevel", value[0])}
            />
            <p className="text-xs text-muted-foreground">
              Higher focus = more challenging goals, lower focus = easier goals
            </p>
          </div>

          {/* Difficulty Preference */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <label className="text-sm font-medium">Preferred Difficulty</label>
              <span className="text-sm text-muted-foreground">
                {config.preferredDifficulty < 40 ? "Easy" : config.preferredDifficulty < 70 ? "Medium" : "Hard"}
              </span>
            </div>
            <Slider
              value={[config.preferredDifficulty]}
              min={20}
              max={90}
              step={10}
              onValueChange={(value) => handleConfigChange("preferredDifficulty", value[0])}
            />
          </div>

          <Separator />

          {/* Goal Types */}
          <div className="space-y-3">
            <label className="text-sm font-medium">Include Goal Types</label>
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="include-skills"
                  checked={config.includeSkills}
                  onCheckedChange={(checked) => handleConfigChange("includeSkills", checked)}
                />
                <label htmlFor="include-skills" className="text-sm">
                  Skills & Concepts
                </label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="include-projects"
                  checked={config.includeProjects}
                  onCheckedChange={(checked) => handleConfigChange("includeProjects", checked)}
                />
                <label htmlFor="include-projects" className="text-sm">
                  Projects & Builds
                </label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="include-practice"
                  checked={config.includePractice}
                  onCheckedChange={(checked) => handleConfigChange("includePractice", checked)}
                />
                <label htmlFor="include-practice" className="text-sm">
                  Practice & Challenges
                </label>
              </div>
            </div>
          </div>

          {/* Advanced Options */}
          <div className="space-y-3">
            <label className="text-sm font-medium">Smart Recommendations</label>
            <div className="flex items-center space-x-2">
              <Checkbox
                id="prioritize-weak"
                checked={config.prioritizeWeakAreas}
                onCheckedChange={(checked) => handleConfigChange("prioritizeWeakAreas", checked)}
              />
              <label htmlFor="prioritize-weak" className="text-sm">
                Prioritize weak areas for improvement
              </label>
            </div>
          </div>

          <Button onClick={generateWeeklyGoals} disabled={isGenerating} className="w-full gap-2">
            {isGenerating ? (
              <>
                <RefreshCw className="h-4 w-4 animate-spin" />
                Generating Sprint...
              </>
            ) : (
              <>
                <Zap className="h-4 w-4" />
                Generate Weekly Sprint
              </>
            )}
          </Button>
        </CardContent>
      </Card>

      {/* Generated Goals */}
      <div className="space-y-6">
        {/* Current Week Progress */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5" />
              This Week's Progress
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm">Overall Progress</span>
                <span className="text-sm font-medium">{currentWeekProgress}%</span>
              </div>
              <Progress value={currentWeekProgress} />

              <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                  <div className="text-2xl font-bold text-green-600">3</div>
                  <div className="text-xs text-muted-foreground">Completed</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-yellow-600">2</div>
                  <div className="text-xs text-muted-foreground">In Progress</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-gray-600">1</div>
                  <div className="text-xs text-muted-foreground">Pending</div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Generated Goals Display */}
        {generatedGoals.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Target className="h-5 w-5" />
                Generated Sprint Goals
              </CardTitle>
              <CardDescription>
                {generatedGoals.length} goals • {Math.round(getTotalEstimatedTime() / 60)} hours total
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {generatedGoals.map((goal, index) => (
                <div key={goal.id} className="border rounded-lg p-4 space-y-3">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-sm font-medium">Day {index + 1}</span>
                        <Badge variant="outline" className={getPriorityColor(goal.priority)}>
                          {goal.priority} priority
                        </Badge>
                        <Badge variant="secondary">{goal.type}</Badge>
                      </div>
                      <h3 className="font-medium">{goal.title}</h3>
                      <p className="text-sm text-muted-foreground mt-1">{goal.description}</p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-1">
                        <Clock className="h-3 w-3 text-muted-foreground" />
                        <span>
                          {Math.round(goal.estimatedTime / 60)}h {goal.estimatedTime % 60}m
                        </span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Brain className="h-3 w-3 text-muted-foreground" />
                        <span>Difficulty: {goal.difficulty}%</span>
                      </div>
                    </div>
                    <div className="text-muted-foreground">{goal.moduleName}</div>
                  </div>

                  {goal.dependencies.length > 0 && (
                    <div className="flex items-center gap-2 text-sm">
                      <AlertCircle className="h-3 w-3 text-yellow-500" />
                      <span className="text-muted-foreground">Depends on: {goal.dependencies.join(", ")}</span>
                    </div>
                  )}

                  <div className="flex items-center justify-between pt-2 border-t">
                    <Button size="sm" variant="outline" className="gap-1">
                      <Lightbulb className="h-3 w-3" />
                      Get Resources
                    </Button>
                    <Button size="sm" className="gap-1">
                      <CheckCircle className="h-3 w-3" />
                      Start Goal
                    </Button>
                  </div>
                </div>
              ))}

              <div className="pt-4 border-t">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Total Estimated Time</span>
                  <span className="text-sm font-medium">{Math.round(getTotalEstimatedTime() / 60)} hours</span>
                </div>
                <Progress value={(getTotalEstimatedTime() / 60 / config.availableHours) * 100} className="mt-2" />
                <p className="text-xs text-muted-foreground mt-1">
                  {Math.round((getTotalEstimatedTime() / 60 / config.availableHours) * 100)}% of available time
                </p>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Module Insights */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Lightbulb className="h-5 w-5" />
              Learning Insights
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {availableModules.map((module) => (
              <div key={module.id} className="flex items-center justify-between p-3 border rounded-lg">
                <div className="flex-1">
                  <div className="font-medium">{module.name}</div>
                  <div className="text-sm text-muted-foreground">
                    {module.progress}% complete • {Math.round(module.timeSpent / 60)}h spent
                  </div>
                  {module.weakAreas.length > 0 && (
                    <div className="flex gap-1 mt-1">
                      {module.weakAreas.map((area) => (
                        <Badge key={area} variant="outline" className="text-xs">
                          {area}
                        </Badge>
                      ))}
                    </div>
                  )}
                </div>
                <div className="text-right">
                  <Progress value={module.progress} className="w-16" />
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
