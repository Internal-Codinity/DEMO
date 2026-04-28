"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import {
  Play,
  CheckCircle,
  Clock,
  Users,
  Plus,
  BookOpen,
  Target,
  Trophy,
  MessageSquare,
  Share2,
  Star,
} from "lucide-react"

interface LearningStep {
  id: string
  title: string
  description: string
  type: "video" | "article" | "exercise" | "quiz" | "project"
  duration: string
  isCompleted: boolean
  isLocked: boolean
}

interface LearningPath {
  id: string
  title: string
  description: string
  difficulty: "beginner" | "intermediate" | "advanced"
  duration: string
  enrolledCount: number
  rating: number
  instructor: {
    name: string
    avatar: string
  }
  steps: LearningStep[]
  progress: number
  isEnrolled: boolean
  tags: string[]
}

const mockPaths: LearningPath[] = [
  {
    id: "1",
    title: "Full-Stack React Development",
    description: "Master React, Node.js, and MongoDB to build complete web applications",
    difficulty: "intermediate",
    duration: "8 weeks",
    enrolledCount: 1250,
    rating: 4.8,
    instructor: { name: "Alex Rivera", avatar: "/placeholder.svg" },
    progress: 65,
    isEnrolled: true,
    tags: ["React", "Node.js", "MongoDB", "Full-Stack"],
    steps: [
      {
        id: "1",
        title: "React Fundamentals",
        description: "Learn the basics of React components and JSX",
        type: "video",
        duration: "2 hours",
        isCompleted: true,
        isLocked: false,
      },
      {
        id: "2",
        title: "State Management",
        description: "Understanding useState and useEffect hooks",
        type: "video",
        duration: "1.5 hours",
        isCompleted: true,
        isLocked: false,
      },
      {
        id: "3",
        title: "Building a Todo App",
        description: "Hands-on project to practice React concepts",
        type: "project",
        duration: "3 hours",
        isCompleted: false,
        isLocked: false,
      },
      {
        id: "4",
        title: "Backend with Node.js",
        description: "Setting up Express server and API routes",
        type: "video",
        duration: "2.5 hours",
        isCompleted: false,
        isLocked: true,
      },
    ],
  },
]

export function LearningPath() {
  const [paths, setPaths] = useState<LearningPath[]>(mockPaths)
  const [selectedPath, setSelectedPath] = useState<LearningPath | null>(paths[0])
  const [isCreatingPath, setIsCreatingPath] = useState(false)

  const getStepIcon = (type: string, isCompleted: boolean) => {
    if (isCompleted) return <CheckCircle className="h-4 w-4 text-green-500" />

    switch (type) {
      case "video":
        return <Play className="h-4 w-4" />
      case "article":
        return <BookOpen className="h-4 w-4" />
      case "exercise":
        return <Target className="h-4 w-4" />
      case "quiz":
        return <MessageSquare className="h-4 w-4" />
      case "project":
        return <Trophy className="h-4 w-4" />
      default:
        return <BookOpen className="h-4 w-4" />
    }
  }

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "beginner":
        return "bg-green-100 text-green-800"
      case "intermediate":
        return "bg-yellow-100 text-yellow-800"
      case "advanced":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const handleStepComplete = (pathId: string, stepId: string) => {
    setPaths((prev) =>
      prev.map((path) => {
        if (path.id === pathId) {
          const updatedSteps = path.steps.map((step) => {
            if (step.id === stepId) {
              return { ...step, isCompleted: true }
            }
            return step
          })

          const completedSteps = updatedSteps.filter((step) => step.isCompleted).length
          const progress = (completedSteps / updatedSteps.length) * 100

          return { ...path, steps: updatedSteps, progress }
        }
        return path
      }),
    )
  }

  const handleEnroll = (pathId: string) => {
    setPaths((prev) =>
      prev.map((path) =>
        path.id === pathId ? { ...path, isEnrolled: true, enrolledCount: path.enrolledCount + 1 } : path,
      ),
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Learning Paths</h2>
          <p className="text-muted-foreground">Structured learning journeys with peer collaboration</p>
        </div>
        <Dialog open={isCreatingPath} onOpenChange={setIsCreatingPath}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Create Path
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>Create Learning Path</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <Input placeholder="Path title" />
              <Textarea placeholder="Description" />
              <Input placeholder="Duration (e.g., 4 weeks)" />
              <Button className="w-full">Create Path</Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <Tabs defaultValue="browse" className="w-full">
        <TabsList>
          <TabsTrigger value="browse">Browse Paths</TabsTrigger>
          <TabsTrigger value="enrolled">My Paths</TabsTrigger>
          <TabsTrigger value="progress">Progress</TabsTrigger>
        </TabsList>

        <TabsContent value="browse" className="mt-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {paths.map((path) => (
              <Card key={path.id} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="space-y-2">
                      <CardTitle className="text-lg">{path.title}</CardTitle>
                      <CardDescription>{path.description}</CardDescription>
                    </div>
                    <Badge className={getDifficultyColor(path.difficulty)}>{path.difficulty}</Badge>
                  </div>

                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {path.duration}
                    </span>
                    <span className="flex items-center gap-1">
                      <Users className="h-3 w-3" />
                      {path.enrolledCount} enrolled
                    </span>
                    <span className="flex items-center gap-1">
                      <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                      {path.rating}
                    </span>
                  </div>
                </CardHeader>

                <CardContent className="space-y-4">
                  <div className="flex items-center gap-3">
                    <Avatar className="h-8 w-8">
                      <AvatarImage src={path.instructor.avatar || "/placeholder.svg"} />
                      <AvatarFallback>{path.instructor.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <span className="text-sm font-medium">{path.instructor.name}</span>
                  </div>

                  <div className="flex flex-wrap gap-1">
                    {path.tags.map((tag) => (
                      <Badge key={tag} variant="outline" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>

                  {path.isEnrolled && (
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Progress</span>
                        <span>{Math.round(path.progress)}%</span>
                      </div>
                      <Progress value={path.progress} className="h-2" />
                    </div>
                  )}

                  <div className="flex gap-2">
                    {path.isEnrolled ? (
                      <Button className="flex-1" onClick={() => setSelectedPath(path)}>
                        Continue Learning
                      </Button>
                    ) : (
                      <Button className="flex-1" onClick={() => handleEnroll(path.id)}>
                        Enroll Now
                      </Button>
                    )}
                    <Button variant="outline" size="icon">
                      <Share2 className="h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="enrolled" className="mt-6">
          {selectedPath && (
            <Card>
              <CardHeader>
                <CardTitle>{selectedPath.title}</CardTitle>
                <CardDescription>Progress: {Math.round(selectedPath.progress)}% complete</CardDescription>
                <Progress value={selectedPath.progress} className="h-3" />
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {selectedPath.steps.map((step, index) => (
                    <div
                      key={step.id}
                      className={`flex items-center gap-4 p-4 rounded-lg border ${
                        step.isLocked ? "opacity-50" : "hover:bg-muted/50"
                      }`}
                    >
                      <div className="flex items-center justify-center w-8 h-8 rounded-full bg-muted">
                        {getStepIcon(step.type, step.isCompleted)}
                      </div>

                      <div className="flex-1">
                        <h4 className="font-medium">{step.title}</h4>
                        <p className="text-sm text-muted-foreground">{step.description}</p>
                        <div className="flex items-center gap-2 mt-1">
                          <Badge variant="outline" className="text-xs">
                            {step.type}
                          </Badge>
                          <span className="text-xs text-muted-foreground">{step.duration}</span>
                        </div>
                      </div>

                      <div className="flex gap-2">
                        {step.isCompleted ? (
                          <Button variant="outline" size="sm">
                            Review
                          </Button>
                        ) : step.isLocked ? (
                          <Button variant="outline" size="sm" disabled>
                            Locked
                          </Button>
                        ) : (
                          <Button size="sm" onClick={() => handleStepComplete(selectedPath.id, step.id)}>
                            Start
                          </Button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="progress" className="mt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {paths
              .filter((path) => path.isEnrolled)
              .map((path) => (
                <Card key={path.id}>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-lg">{path.title}</CardTitle>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Progress</span>
                        <span>{Math.round(path.progress)}%</span>
                      </div>
                      <Progress value={path.progress} className="h-2" />
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="flex justify-between text-sm">
                        <span>Completed Steps</span>
                        <span>
                          {path.steps.filter((s) => s.isCompleted).length}/{path.steps.length}
                        </span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span>Time Invested</span>
                        <span>12 hours</span>
                      </div>
                      <Button size="sm" className="w-full">
                        Continue Learning
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
