"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { StreakCounter } from "@/components/streak-counter"
import { RoadmapModule } from "@/components/roadmap-module"
import { GoalsList } from "@/components/goals-list"
import { getUserData } from "@/lib/data-utils"
import { Plus, Target, ArrowRight, Lightbulb, GitFork } from "lucide-react"
import { AddModuleDialog } from "@/components/add-module-dialog"
import { AddGoalDialog } from "@/components/add-goal-dialog"
import { GenerateProjectDialog } from "@/components/generate-project-dialog"
import { useToast } from "@/hooks/use-toast"

export default function MyPathPage() {
  const { toast } = useToast()
  const userData = getUserData()
  const { currentUser, activeRoadmap, dailyGoals, streakData } = userData

  const [roadmap, setRoadmap] = useState(activeRoadmap)
  const [goals, setGoals] = useState(dailyGoals)
  const [selectedGoal, setSelectedGoal] = useState("frontend")
  const [moduleFilter, setModuleFilter] = useState("all")

  // Dialog states
  const [addModuleOpen, setAddModuleOpen] = useState(false)
  const [addGoalOpen, setAddGoalOpen] = useState(false)
  const [generateProjectOpen, setGenerateProjectOpen] = useState(false)

  // Handle adding a new module
  const handleAddModule = (newModule: any) => {
    setRoadmap({
      ...roadmap,
      modules: [...roadmap.modules, newModule],
    })
  }

  // Handle adding a new goal
  const handleAddGoal = (newGoal: any) => {
    setGoals([...goals, newGoal])
  }

  // Handle selecting a generated project
  const handleSelectProject = (project: any) => {
    const newModule = {
      id: `module-${Date.now()}`,
      title: project.title,
      description: project.description,
      type: "project",
      status: "not-started",
      steps: project.skills.map((skill: string, index: number) => ({
        id: `step-${Date.now()}-${index}`,
        title: `Learn/Implement ${skill}`,
        completed: false,
      })),
    }

    handleAddModule(newModule)
  }

  // Handle goal selection change
  const handleGoalChange = (value: string) => {
    setSelectedGoal(value)
    toast({
      title: "Goal Updated",
      description: `Your learning path is now focused on becoming a ${value === "frontend" ? "Frontend Developer" : value === "fullstack" ? "Full-Stack Developer" : "Freelance Developer"}`,
    })
  }

  // Filter modules based on selected filter
  const filteredModules = roadmap.modules.filter((module) => {
    if (moduleFilter === "all") return true
    if (moduleFilter === "in-progress") return module.status === "in-progress"
    if (moduleFilter === "completed") return module.status === "completed"
    return true
  })

  return (
    <div className="container py-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">My Path</h1>
          <p className="text-muted-foreground">Your personalized learning roadmap</p>
        </div>
        <div className="flex items-center gap-2">
          <StreakCounter days={streakData.currentStreak} />
          <Button className="gap-2" onClick={() => setAddModuleOpen(true)}>
            <Plus className="h-4 w-4" />
            Add Module
          </Button>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <div className="md:col-span-2 space-y-6">
          <Card>
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <CardTitle>Current Goal</CardTitle>
                  <CardDescription>What you're working towards</CardDescription>
                </div>
                <Select value={selectedGoal} onValueChange={handleGoalChange}>
                  <SelectTrigger className="w-[180px]">
                    <SelectValue placeholder="Select goal" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="frontend">Frontend Dev Job</SelectItem>
                    <SelectItem value="fullstack">Full-Stack Developer</SelectItem>
                    <SelectItem value="freelance">Freelance Developer</SelectItem>
                    <SelectItem value="custom">Custom Goal</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span>Overall Progress</span>
                  <span>{roadmap.progress}%</span>
                </div>
                <Progress value={roadmap.progress} />
              </div>
            </CardContent>
          </Card>

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold">Roadmap Modules</h2>
              <Tabs defaultValue="all" value={moduleFilter} onValueChange={setModuleFilter}>
                <TabsList>
                  <TabsTrigger value="all">All</TabsTrigger>
                  <TabsTrigger value="in-progress">In Progress</TabsTrigger>
                  <TabsTrigger value="completed">Completed</TabsTrigger>
                </TabsList>
              </Tabs>
            </div>

            <div className="space-y-4">
              {filteredModules.map((module) => (
                <RoadmapModule key={module.id} module={module} />
              ))}
              {filteredModules.length === 0 && (
                <div className="flex flex-col items-center justify-center p-8 border rounded-lg border-dashed">
                  <p className="text-muted-foreground mb-2">No modules found</p>
                  <Button variant="outline" size="sm" onClick={() => setAddModuleOpen(true)}>
                    <Plus className="h-4 w-4 mr-2" />
                    Add Module
                  </Button>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Target className="h-5 w-5" />
                Today's Goals
              </CardTitle>
              <CardDescription>What to focus on today</CardDescription>
            </CardHeader>
            <CardContent>
              <GoalsList goals={goals} />
              <div className="mt-4">
                <Button variant="outline" className="w-full" onClick={() => setAddGoalOpen(true)}>
                  Add Goal
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Lightbulb className="h-5 w-5" />
                Suggested Modules
              </CardTitle>
              <CardDescription>Based on your goal</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {[
                  { id: "s1", title: "Advanced React Hooks", type: "skill" },
                  { id: "s2", title: "State Management with Redux", type: "skill" },
                  { id: "s3", title: "Build a Social Media Dashboard", type: "project" },
                ].map((suggestion) => (
                  <div key={suggestion.id} className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <div className="font-medium text-sm">{suggestion.title}</div>
                      <Badge variant="outline" className="mt-1">
                        {suggestion.type}
                      </Badge>
                    </div>
                    <Button
                      size="sm"
                      variant="ghost"
                      className="gap-1"
                      onClick={() => {
                        handleAddModule({
                          id: `module-${Date.now()}`,
                          title: suggestion.title,
                          type: suggestion.type,
                          status: "not-started",
                          steps: [],
                        })
                        toast({
                          title: "Module Added",
                          description: `${suggestion.title} has been added to your roadmap`,
                        })
                      }}
                    >
                      <Plus className="h-3 w-3" />
                      Add
                    </Button>
                  </div>
                ))}
              </div>
              <div className="mt-4">
                <Button variant="outline" className="w-full gap-2">
                  <GitFork className="h-4 w-4" />
                  Browse Community Roadmaps
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Lightbulb className="h-5 w-5" />
                Project Ideas
              </CardTitle>
              <CardDescription>Build something with your skills</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {[
                  { id: "p1", title: "Weather Dashboard App", skills: ["React", "API Integration"] },
                  { id: "p2", title: "Personal Blog with CMS", skills: ["Next.js", "Content Management"] },
                ].map((project) => (
                  <div key={project.id} className="p-3 border rounded-lg">
                    <div className="font-medium text-sm">{project.title}</div>
                    <div className="flex flex-wrap gap-1 mt-1">
                      {project.skills.map((skill) => (
                        <Badge key={skill} variant="secondary" className="text-xs">
                          {skill}
                        </Badge>
                      ))}
                    </div>
                    <Button
                      size="sm"
                      className="w-full mt-2 gap-1"
                      onClick={() => {
                        handleSelectProject({
                          id: project.id,
                          title: project.title,
                          description: `A project to practice ${project.skills.join(", ")}`,
                          skills: project.skills,
                          difficulty: "Medium",
                        })
                      }}
                    >
                      <ArrowRight className="h-3 w-3" />
                      Start Project
                    </Button>
                  </div>
                ))}
              </div>
              <div className="mt-4">
                <Button variant="outline" className="w-full" onClick={() => setGenerateProjectOpen(true)}>
                  Generate More Ideas
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Dialogs */}
      <AddModuleDialog open={addModuleOpen} onOpenChange={setAddModuleOpen} onAddModule={handleAddModule} />

      <AddGoalDialog
        open={addGoalOpen}
        onOpenChange={setAddGoalOpen}
        onAddGoal={handleAddGoal}
        modules={roadmap.modules}
      />

      <GenerateProjectDialog
        open={generateProjectOpen}
        onOpenChange={setGenerateProjectOpen}
        onSelectProject={handleSelectProject}
      />
    </div>
  )
}
