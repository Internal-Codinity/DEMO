"use client"

import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Progress } from "@/components/ui/progress"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Terminal, RotateCcw, Copy, Check, Users, Clock, Trophy, Code, Zap, Download } from "lucide-react"

interface Command {
  id: string
  command: string
  description: string
  output: string
  isCompleted: boolean
}

interface Lesson {
  id: string
  title: string
  description: string
  duration: string
  difficulty: "beginner" | "intermediate" | "advanced"
  commands: Command[]
  isCompleted: boolean
  isUnlocked: boolean
}

interface Workshop {
  id: string
  title: string
  description: string
  instructor: {
    name: string
    avatar: string
    bio: string
  }
  totalDuration: string
  participants: number
  rating: number
  lessons: Lesson[]
  progress: number
}

const mockWorkshop: Workshop = {
  id: "1",
  title: "Mastering Git & GitHub CLI",
  description: "Learn essential Git commands and GitHub CLI tools through hands-on practice",
  instructor: {
    name: "Alex Rivera",
    avatar: "/placeholder.svg",
    bio: "Senior DevOps Engineer with 8+ years of experience",
  },
  totalDuration: "3 hours",
  participants: 1247,
  rating: 4.8,
  progress: 35,
  lessons: [
    {
      id: "1",
      title: "Git Basics",
      description: "Learn fundamental Git commands for version control",
      duration: "45 min",
      difficulty: "beginner",
      isCompleted: true,
      isUnlocked: true,
      commands: [
        {
          id: "1",
          command: "git init",
          description: "Initialize a new Git repository",
          output: "Initialized empty Git repository in /workspace/.git/",
          isCompleted: true,
        },
        {
          id: "2",
          command: "git add .",
          description: "Stage all changes for commit",
          output: "",
          isCompleted: true,
        },
        {
          id: "3",
          command: 'git commit -m "Initial commit"',
          description: "Create your first commit",
          output: "[main (root-commit) a1b2c3d] Initial commit\n 1 file changed, 1 insertion(+)",
          isCompleted: true,
        },
      ],
    },
    {
      id: "2",
      title: "Branching & Merging",
      description: "Master Git branching strategies and merge workflows",
      duration: "60 min",
      difficulty: "intermediate",
      isCompleted: false,
      isUnlocked: true,
      commands: [
        {
          id: "4",
          command: "git branch feature/new-feature",
          description: "Create a new feature branch",
          output: "",
          isCompleted: false,
        },
        {
          id: "5",
          command: "git checkout feature/new-feature",
          description: "Switch to the feature branch",
          output: "Switched to branch 'feature/new-feature'",
          isCompleted: false,
        },
        {
          id: "6",
          command: "git merge main",
          description: "Merge main branch into feature branch",
          output: "Already up to date.",
          isCompleted: false,
        },
      ],
    },
    {
      id: "3",
      title: "GitHub CLI Mastery",
      description: "Use GitHub CLI for repository management and collaboration",
      duration: "75 min",
      difficulty: "advanced",
      isCompleted: false,
      isUnlocked: false,
      commands: [
        {
          id: "7",
          command: "gh repo create my-project --public",
          description: "Create a new GitHub repository",
          output: "",
          isCompleted: false,
        },
        {
          id: "8",
          command: 'gh pr create --title "Add new feature"',
          description: "Create a pull request",
          output: "",
          isCompleted: false,
        },
      ],
    },
  ],
}

export default function CLIWorkshopTemplate() {
  const [workshop, setWorkshop] = useState<Workshop>(mockWorkshop)
  const [currentLesson, setCurrentLesson] = useState<Lesson>(workshop.lessons[0])
  const [terminalInput, setTerminalInput] = useState("")
  const [terminalHistory, setTerminalHistory] = useState<Array<{ command: string; output: string }>>([])
  const [currentCommandIndex, setCurrentCommandIndex] = useState(0)
  const terminalRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight
    }
  }, [terminalHistory])

  const executeCommand = (command: string) => {
    const currentCommand = currentLesson.commands[currentCommandIndex]

    if (command.trim() === currentCommand?.command) {
      // Correct command
      setTerminalHistory((prev) => [
        ...prev,
        {
          command: command,
          output: currentCommand.output,
        },
      ])

      // Mark command as completed
      setWorkshop((prev) => ({
        ...prev,
        lessons: prev.lessons.map((lesson) =>
          lesson.id === currentLesson.id
            ? {
                ...lesson,
                commands: lesson.commands.map((cmd) =>
                  cmd.id === currentCommand.id ? { ...cmd, isCompleted: true } : cmd,
                ),
              }
            : lesson,
        ),
      }))

      setCurrentCommandIndex((prev) => prev + 1)

      // Check if lesson is completed
      if (currentCommandIndex + 1 >= currentLesson.commands.length) {
        setWorkshop((prev) => ({
          ...prev,
          lessons: prev.lessons.map((lesson) =>
            lesson.id === currentLesson.id ? { ...lesson, isCompleted: true } : lesson,
          ),
        }))
      }
    } else {
      // Incorrect command
      setTerminalHistory((prev) => [
        ...prev,
        {
          command: command,
          output: `Command not recognized. Expected: ${currentCommand?.command}`,
        },
      ])
    }

    setTerminalInput("")
  }

  const resetTerminal = () => {
    setTerminalHistory([])
    setCurrentCommandIndex(0)
    setWorkshop((prev) => ({
      ...prev,
      lessons: prev.lessons.map((lesson) =>
        lesson.id === currentLesson.id
          ? {
              ...lesson,
              commands: lesson.commands.map((cmd) => ({ ...cmd, isCompleted: false })),
            }
          : lesson,
      ),
    }))
  }

  const copyCommand = (command: string) => {
    navigator.clipboard.writeText(command)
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

  const completedCommands = currentLesson.commands.filter((cmd) => cmd.isCompleted).length
  const lessonProgress = (completedCommands / currentLesson.commands.length) * 100

  return (
    <div className="container py-6 space-y-8">
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold tracking-tight">{workshop.title}</h1>
            <p className="text-muted-foreground mt-2">{workshop.description}</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline">
              <Download className="h-4 w-4 mr-2" />
              Download Resources
            </Button>
            <Button variant="outline">
              <Users className="h-4 w-4 mr-2" />
              Join Discussion
            </Button>
          </div>
        </div>

        <div className="flex items-center gap-6 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <Avatar className="h-8 w-8">
              <AvatarImage src={workshop.instructor.avatar || "/placeholder.svg"} />
              <AvatarFallback>{workshop.instructor.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <span>{workshop.instructor.name}</span>
          </div>
          <span className="flex items-center gap-1">
            <Clock className="h-4 w-4" />
            {workshop.totalDuration}
          </span>
          <span className="flex items-center gap-1">
            <Users className="h-4 w-4" />
            {workshop.participants} participants
          </span>
          <span className="flex items-center gap-1">
            <Trophy className="h-4 w-4" />
            {workshop.rating} rating
          </span>
        </div>

        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span>Overall Progress</span>
            <span>{Math.round(workshop.progress)}%</span>
          </div>
          <Progress value={workshop.progress} className="h-2" />
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Lesson Sidebar */}
        <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Workshop Lessons</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {workshop.lessons.map((lesson, index) => (
                <div
                  key={lesson.id}
                  className={`p-3 rounded-lg border cursor-pointer transition-colors ${
                    currentLesson.id === lesson.id
                      ? "border-primary bg-primary/5"
                      : lesson.isUnlocked
                        ? "hover:bg-muted/50"
                        : "opacity-50 cursor-not-allowed"
                  }`}
                  onClick={() => lesson.isUnlocked && setCurrentLesson(lesson)}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div
                        className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-medium ${
                          lesson.isCompleted
                            ? "bg-green-500 text-white"
                            : lesson.isUnlocked
                              ? "bg-primary text-primary-foreground"
                              : "bg-muted text-muted-foreground"
                        }`}
                      >
                        {lesson.isCompleted ? <Check className="h-3 w-3" /> : index + 1}
                      </div>
                      <div>
                        <h4 className="font-medium text-sm">{lesson.title}</h4>
                        <p className="text-xs text-muted-foreground">{lesson.duration}</p>
                      </div>
                    </div>
                    <Badge className={getDifficultyColor(lesson.difficulty)}>{lesson.difficulty}</Badge>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Quick Reference</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-sm">
              <div className="flex items-center gap-2">
                <Code className="h-4 w-4" />
                <span>Type commands exactly as shown</span>
              </div>
              <div className="flex items-center gap-2">
                <Terminal className="h-4 w-4" />
                <span>Press Enter to execute</span>
              </div>
              <div className="flex items-center gap-2">
                <Copy className="h-4 w-4" />
                <span>Click to copy commands</span>
              </div>
              <div className="flex items-center gap-2">
                <RotateCcw className="h-4 w-4" />
                <span>Reset to start over</span>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Current Lesson */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-xl">{currentLesson.title}</CardTitle>
                  <CardDescription>{currentLesson.description}</CardDescription>
                </div>
                <Badge className={getDifficultyColor(currentLesson.difficulty)}>{currentLesson.difficulty}</Badge>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Lesson Progress</span>
                  <span>
                    {completedCommands}/{currentLesson.commands.length} commands
                  </span>
                </div>
                <Progress value={lessonProgress} className="h-2" />
              </div>
            </CardHeader>
          </Card>

          {/* Commands List */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Commands to Practice</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {currentLesson.commands.map((command, index) => (
                <div
                  key={command.id}
                  className={`p-4 rounded-lg border ${
                    command.isCompleted
                      ? "border-green-200 bg-green-50"
                      : index === currentCommandIndex
                        ? "border-primary bg-primary/5"
                        : "border-muted"
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <div
                        className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-medium ${
                          command.isCompleted
                            ? "bg-green-500 text-white"
                            : index === currentCommandIndex
                              ? "bg-primary text-primary-foreground"
                              : "bg-muted text-muted-foreground"
                        }`}
                      >
                        {command.isCompleted ? <Check className="h-3 w-3" /> : index + 1}
                      </div>
                      <span className="font-medium">Step {index + 1}</span>
                    </div>
                    <Button variant="ghost" size="sm" onClick={() => copyCommand(command.command)}>
                      <Copy className="h-3 w-3" />
                    </Button>
                  </div>
                  <p className="text-sm text-muted-foreground mb-2">{command.description}</p>
                  <code className="block p-2 bg-muted rounded text-sm font-mono">{command.command}</code>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Terminal */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Terminal className="h-5 w-5" />
                  Interactive Terminal
                </CardTitle>
                <Button variant="outline" size="sm" onClick={resetTerminal}>
                  <RotateCcw className="h-4 w-4 mr-2" />
                  Reset
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="bg-black text-green-400 rounded-lg p-4 font-mono text-sm">
                <ScrollArea className="h-64" ref={terminalRef}>
                  <div className="space-y-1">
                    <div>$ Welcome to CLI Workshop Terminal</div>
                    <div>$ Type the commands from the lesson above</div>
                    <div>$ </div>
                    {terminalHistory.map((entry, index) => (
                      <div key={index}>
                        <div className="text-blue-400">$ {entry.command}</div>
                        {entry.output && <div className="text-gray-300 whitespace-pre-line">{entry.output}</div>}
                      </div>
                    ))}
                    <div className="flex items-center">
                      <span className="text-blue-400">$ </span>
                      <Input
                        value={terminalInput}
                        onChange={(e) => setTerminalInput(e.target.value)}
                        onKeyPress={(e) => {
                          if (e.key === "Enter") {
                            executeCommand(terminalInput)
                          }
                        }}
                        className="bg-transparent border-none text-green-400 font-mono focus:ring-0 focus:outline-none"
                        placeholder="Type your command here..."
                      />
                    </div>
                  </div>
                </ScrollArea>
              </div>

              {currentCommandIndex < currentLesson.commands.length && (
                <div className="mt-4 p-3 bg-blue-50 rounded-lg">
                  <div className="flex items-center gap-2 text-sm">
                    <Zap className="h-4 w-4 text-blue-500" />
                    <span className="font-medium">Next Command:</span>
                    <code className="bg-white px-2 py-1 rounded text-xs">
                      {currentLesson.commands[currentCommandIndex]?.command}
                    </code>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
