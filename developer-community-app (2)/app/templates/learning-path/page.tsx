"use client"

import { useState } from "react"
import Link from "next/link"
import { ChevronRight, CheckCircle, Circle, BookOpen, Video, Code, FileText, Award } from "lucide-react"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"

interface Module {
  id: string
  title: string
  description: string
  duration: string
  completed: boolean
  lessons: Lesson[]
}

interface Lesson {
  id: string
  title: string
  type: "article" | "video" | "exercise" | "quiz"
  duration: string
  completed: boolean
}

const mockModules: Module[] = [
  {
    id: "m1",
    title: "Getting Started with React",
    description: "Learn the fundamentals of React and build your first component",
    duration: "2 hours",
    completed: true,
    lessons: [
      {
        id: "l1",
        title: "Introduction to React",
        type: "article",
        duration: "15 min",
        completed: true,
      },
      {
        id: "l2",
        title: "Setting Up Your Development Environment",
        type: "article",
        duration: "20 min",
        completed: true,
      },
      {
        id: "l3",
        title: "Creating Your First Component",
        type: "video",
        duration: "25 min",
        completed: true,
      },
      {
        id: "l4",
        title: "Props and State",
        type: "exercise",
        duration: "30 min",
        completed: true,
      },
      {
        id: "l5",
        title: "Module Quiz",
        type: "quiz",
        duration: "15 min",
        completed: true,
      },
    ],
  },
  {
    id: "m2",
    title: "React Hooks",
    description: "Master React Hooks to manage state and side effects in functional components",
    duration: "3 hours",
    completed: false,
    lessons: [
      {
        id: "l6",
        title: "Introduction to Hooks",
        type: "article",
        duration: "20 min",
        completed: true,
      },
      {
        id: "l7",
        title: "useState and useEffect",
        type: "video",
        duration: "30 min",
        completed: true,
      },
      {
        id: "l8",
        title: "useContext and useReducer",
        type: "video",
        duration: "35 min",
        completed: false,
      },
      {
        id: "l9",
        title: "Custom Hooks",
        type: "exercise",
        duration: "45 min",
        completed: false,
      },
      {
        id: "l10",
        title: "Module Quiz",
        type: "quiz",
        duration: "15 min",
        completed: false,
      },
    ],
  },
  {
    id: "m3",
    title: "Advanced React Patterns",
    description: "Learn advanced React patterns and optimization techniques",
    duration: "4 hours",
    completed: false,
    lessons: [
      {
        id: "l11",
        title: "Component Composition",
        type: "article",
        duration: "25 min",
        completed: false,
      },
      {
        id: "l12",
        title: "Render Props and Higher-Order Components",
        type: "video",
        duration: "40 min",
        completed: false,
      },
      {
        id: "l13",
        title: "Context API Deep Dive",
        type: "article",
        duration: "30 min",
        completed: false,
      },
      {
        id: "l14",
        title: "Performance Optimization",
        type: "exercise",
        duration: "50 min",
        completed: false,
      },
      {
        id: "l15",
        title: "Module Quiz",
        type: "quiz",
        duration: "20 min",
        completed: false,
      },
    ],
  },
]

export default function LearningPathPage() {
  const [modules, setModules] = useState<Module[]>(mockModules)
  const [activeModule, setActiveModule] = useState<Module>(modules[0])
  const [activeLesson, setActiveLesson] = useState<Lesson | null>(null)

  const totalLessons = modules.reduce((acc, module) => acc + module.lessons.length, 0)
  const completedLessons = modules.reduce((acc, module) => acc + module.lessons.filter((l) => l.completed).length, 0)
  const progress = Math.round((completedLessons / totalLessons) * 100)

  const handleLessonClick = (lesson: Lesson) => {
    setActiveLesson(lesson)
  }

  const handleLessonComplete = (moduleId: string, lessonId: string) => {
    const updatedModules = modules.map((module) => {
      if (module.id === moduleId) {
        const updatedLessons = module.lessons.map((lesson) => {
          if (lesson.id === lessonId) {
            return { ...lesson, completed: true }
          }
          return lesson
        })

        // Check if all lessons are completed
        const allLessonsCompleted = updatedLessons.every((lesson) => lesson.completed)

        return {
          ...module,
          lessons: updatedLessons,
          completed: allLessonsCompleted,
        }
      }
      return module
    })

    setModules(updatedModules)

    // Update active module
    const updatedActiveModule = updatedModules.find((m) => m.id === activeModule.id)
    if (updatedActiveModule) {
      setActiveModule(updatedActiveModule)
    }
  }

  const getLessonIcon = (type: string) => {
    switch (type) {
      case "article":
        return <FileText className="h-4 w-4" />
      case "video":
        return <Video className="h-4 w-4" />
      case "exercise":
        return <Code className="h-4 w-4" />
      case "quiz":
        return <BookOpen className="h-4 w-4" />
      default:
        return <FileText className="h-4 w-4" />
    }
  }

  return (
    <div className="container mx-auto py-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Sidebar */}
        <div className="md:col-span-1 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>React Developer Path</CardTitle>
              <CardDescription>Master React from basics to advanced concepts</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Progress</span>
                  <span>{progress}%</span>
                </div>
                <Progress value={progress} className="h-2" />
              </div>
            </CardContent>
            <CardFooter>
              <div className="text-sm text-muted-foreground">
                {completedLessons} of {totalLessons} lessons completed
              </div>
            </CardFooter>
          </Card>

          <div className="space-y-4">
            {modules.map((module) => (
              <Card
                key={module.id}
                className={`cursor-pointer transition-colors ${activeModule.id === module.id ? "border-primary" : ""}`}
                onClick={() => setActiveModule(module)}
              >
                <CardHeader className="p-4">
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-base">{module.title}</CardTitle>
                      <CardDescription className="text-xs mt-1">{module.description}</CardDescription>
                    </div>
                    {module.completed ? (
                      <CheckCircle className="h-5 w-5 text-green-500" />
                    ) : (
                      <Circle className="h-5 w-5 text-muted-foreground" />
                    )}
                  </div>
                </CardHeader>
                <CardFooter className="p-4 pt-0 flex justify-between text-xs text-muted-foreground">
                  <span>{module.duration}</span>
                  <span>
                    {module.lessons.filter((l) => l.completed).length}/{module.lessons.length} lessons
                  </span>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>

        {/* Main Content */}
        <div className="md:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>{activeModule.title}</CardTitle>
                  <CardDescription>{activeModule.description}</CardDescription>
                </div>
                <Badge variant={activeModule.completed ? "default" : "outline"}>
                  {activeModule.completed ? "Completed" : "In Progress"}
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {activeModule.lessons.map((lesson, index) => (
                  <div
                    key={lesson.id}
                    className={`flex items-center p-3 rounded-lg cursor-pointer transition-colors ${
                      activeLesson?.id === lesson.id
                        ? "bg-primary/10"
                        : lesson.completed
                          ? "bg-muted/50"
                          : "hover:bg-muted"
                    }`}
                    onClick={() => handleLessonClick(lesson)}
                  >
                    <div className="flex-shrink-0 mr-3 text-muted-foreground">
                      {lesson.completed ? (
                        <CheckCircle className="h-5 w-5 text-green-500" />
                      ) : (
                        <div className="flex h-5 w-5 items-center justify-center rounded-full border text-xs">
                          {index + 1}
                        </div>
                      )}
                    </div>
                    <div className="flex-grow min-w-0">
                      <div className="flex items-center">
                        <div className="mr-2">{getLessonIcon(lesson.type)}</div>
                        <div className="font-medium">{lesson.title}</div>
                      </div>
                      <div className="text-xs text-muted-foreground mt-1">
                        <Badge variant="outline" className="mr-2">
                          {lesson.type}
                        </Badge>
                        {lesson.duration}
                      </div>
                    </div>
                    <ChevronRight className="h-4 w-4 flex-shrink-0 text-muted-foreground" />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {activeLesson && (
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-xl">{activeLesson.title}</CardTitle>
                  <Badge variant="outline">{activeLesson.type}</Badge>
                </div>
              </CardHeader>
              <CardContent>
                <Tabs defaultValue="content">
                  <TabsList>
                    <TabsTrigger value="content">Content</TabsTrigger>
                    <TabsTrigger value="discussion">Discussion</TabsTrigger>
                    <TabsTrigger value="resources">Resources</TabsTrigger>
                  </TabsList>
                  <TabsContent value="content" className="space-y-4 py-4">
                    <div className="aspect-video bg-muted rounded-lg flex items-center justify-center">
                      {activeLesson.type === "video" ? (
                        <Video className="h-12 w-12 text-muted-foreground" />
                      ) : activeLesson.type === "article" ? (
                        <FileText className="h-12 w-12 text-muted-foreground" />
                      ) : activeLesson.type === "exercise" ? (
                        <Code className="h-12 w-12 text-muted-foreground" />
                      ) : (
                        <BookOpen className="h-12 w-12 text-muted-foreground" />
                      )}
                    </div>
                    <div className="prose max-w-none">
                      <p>
                        This is a placeholder for the lesson content. In a real application, this would contain the
                        actual lesson material, which could be text, embedded videos, interactive exercises, or quizzes.
                      </p>
                      <p>
                        The content would be tailored to the specific lesson type and would provide comprehensive
                        information on the topic being covered.
                      </p>
                    </div>
                  </TabsContent>
                  <TabsContent value="discussion">
                    <div className="py-4 space-y-4">
                      <div className="flex items-start space-x-4">
                        <Avatar>
                          <AvatarImage src="/placeholder.svg?height=40&width=40" alt="User" />
                          <AvatarFallback>JD</AvatarFallback>
                        </Avatar>
                        <div className="space-y-2">
                          <div className="flex items-center space-x-2">
                            <span className="font-medium">John Doe</span>
                            <span className="text-xs text-muted-foreground">2 days ago</span>
                          </div>
                          <p className="text-sm">
                            Great explanation! I was struggling with this concept but now it makes sense.
                          </p>
                        </div>
                      </div>
                      <div className="flex items-start space-x-4">
                        <Avatar>
                          <AvatarImage src="/placeholder.svg?height=40&width=40" alt="User" />
                          <AvatarFallback>SW</AvatarFallback>
                        </Avatar>
                        <div className="space-y-2">
                          <div className="flex items-center space-x-2">
                            <span className="font-medium">Sarah Wilson</span>
                            <span className="text-xs text-muted-foreground">1 day ago</span>
                          </div>
                          <p className="text-sm">
                            I have a question about the implementation. Would this approach work in a large-scale
                            application?
                          </p>
                        </div>
                      </div>
                    </div>
                  </TabsContent>
                  <TabsContent value="resources">
                    <div className="py-4 space-y-4">
                      <div className="flex items-center space-x-2">
                        <FileText className="h-4 w-4" />
                        <Link href="#" className="text-sm text-blue-600 hover:underline">
                          Lesson Slides (PDF)
                        </Link>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Code className="h-4 w-4" />
                        <Link href="#" className="text-sm text-blue-600 hover:underline">
                          Example Code Repository
                        </Link>
                      </div>
                      <div className="flex items-center space-x-2">
                        <BookOpen className="h-4 w-4" />
                        <Link href="#" className="text-sm text-blue-600 hover:underline">
                          Additional Reading Materials
                        </Link>
                      </div>
                    </div>
                  </TabsContent>
                </Tabs>
              </CardContent>
              <CardFooter className="flex justify-between">
                <Button variant="outline">Previous Lesson</Button>
                {activeLesson.completed ? (
                  <Button variant="outline" disabled>
                    <CheckCircle className="h-4 w-4 mr-2" />
                    Completed
                  </Button>
                ) : (
                  <Button onClick={() => handleLessonComplete(activeModule.id, activeLesson.id)}>
                    Mark as Complete
                  </Button>
                )}
                <Button>Next Lesson</Button>
              </CardFooter>
            </Card>
          )}

          {!activeLesson && (
            <Card>
              <CardContent className="flex flex-col items-center justify-center py-12">
                <Award className="h-12 w-12 text-muted-foreground mb-4" />
                <h3 className="text-lg font-medium mb-2">Select a lesson to begin</h3>
                <p className="text-muted-foreground text-center max-w-md">
                  Choose a lesson from the module to start learning. Track your progress and earn certificates as you
                  complete modules.
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}
