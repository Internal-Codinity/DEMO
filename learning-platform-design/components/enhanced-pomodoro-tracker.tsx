"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Slider } from "@/components/ui/slider"
import { Play, Pause, RotateCcw, Coffee, Trophy, Target, Zap, Star } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

interface PomodoroSession {
  id: string
  moduleId: string
  moduleName: string
  duration: number
  completedAt: Date
  focusScore: number
  distractions: number
}

interface ModuleProgress {
  moduleId: string
  moduleName: string
  totalTime: number
  sessions: number
  averageFocus: number
  level: number
  xp: number
}

export function EnhancedPomodoroTracker() {
  const { toast } = useToast()

  // Timer state
  const [mode, setMode] = useState<"work" | "break">("work")
  const [isActive, setIsActive] = useState(false)
  const [timeLeft, setTimeLeft] = useState(25 * 60)
  const [workDuration, setWorkDuration] = useState(25)
  const [breakDuration, setBreakDuration] = useState(5)

  // Progress tracking
  const [selectedModule, setSelectedModule] = useState("")
  const [currentSession, setCurrentSession] = useState<Partial<PomodoroSession>>({})
  const [sessions, setSessions] = useState<PomodoroSession[]>([])
  const [moduleProgress, setModuleProgress] = useState<ModuleProgress[]>([
    {
      moduleId: "module1",
      moduleName: "React Fundamentals",
      totalTime: 180,
      sessions: 8,
      averageFocus: 85,
      level: 3,
      xp: 750,
    },
    {
      moduleId: "module2",
      moduleName: "JavaScript Basics",
      totalTime: 240,
      sessions: 12,
      averageFocus: 78,
      level: 4,
      xp: 980,
    },
  ])

  // Gamification
  const [totalXP, setTotalXP] = useState(1730)
  const [currentLevel, setCurrentLevel] = useState(5)
  const [streakDays, setStreakDays] = useState(12)
  const [achievements, setAchievements] = useState([
    { id: "focus_master", name: "Focus Master", description: "Complete 10 sessions in a day", unlocked: true },
    { id: "consistency", name: "Consistency King", description: "7 day streak", unlocked: true },
    { id: "deep_work", name: "Deep Work", description: "2 hour session", unlocked: false },
  ])

  // Timer logic
  useEffect(() => {
    let interval: NodeJS.Timeout | null = null

    if (isActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prevTime) => prevTime - 1)
      }, 1000)
    } else if (isActive && timeLeft === 0) {
      handleSessionComplete()
    }

    return () => {
      if (interval) clearInterval(interval)
    }
  }, [isActive, timeLeft])

  // Handle session completion
  const handleSessionComplete = () => {
    if (mode === "work" && selectedModule) {
      const focusScore = Math.floor(Math.random() * 20) + 80 // Mock focus score
      const xpGained = Math.floor(workDuration * 2) // 2 XP per minute

      const newSession: PomodoroSession = {
        id: `session-${Date.now()}`,
        moduleId: selectedModule,
        moduleName: moduleProgress.find((m) => m.moduleId === selectedModule)?.moduleName || "Unknown",
        duration: workDuration,
        completedAt: new Date(),
        focusScore,
        distractions: Math.floor(Math.random() * 3),
      }

      setSessions((prev) => [newSession, ...prev])
      setTotalXP((prev) => prev + xpGained)

      // Update module progress
      setModuleProgress((prev) =>
        prev.map((module) => {
          if (module.moduleId === selectedModule) {
            const newTotalTime = module.totalTime + workDuration
            const newSessions = module.sessions + 1
            const newAverageFocus = Math.round((module.averageFocus * module.sessions + focusScore) / newSessions)
            const newXP = module.xp + xpGained
            const newLevel = Math.floor(newXP / 250) + 1

            return {
              ...module,
              totalTime: newTotalTime,
              sessions: newSessions,
              averageFocus: newAverageFocus,
              xp: newXP,
              level: newLevel,
            }
          }
          return module
        }),
      )

      toast({
        title: "Session Complete! 🎉",
        description: `Great work! You earned ${xpGained} XP with a ${focusScore}% focus score.`,
      })

      // Check for level up
      const newGlobalLevel = Math.floor(totalXP / 500) + 1
      if (newGlobalLevel > currentLevel) {
        setCurrentLevel(newGlobalLevel)
        toast({
          title: "Level Up! 🚀",
          description: `You've reached level ${newGlobalLevel}!`,
        })
      }
    }

    // Switch modes
    if (mode === "work") {
      setMode("break")
      setTimeLeft(breakDuration * 60)
    } else {
      setMode("work")
      setTimeLeft(workDuration * 60)
    }

    setIsActive(false)
  }

  const toggleTimer = () => {
    setIsActive(!isActive)
  }

  const resetTimer = () => {
    setIsActive(false)
    setMode("work")
    setTimeLeft(workDuration * 60)
  }

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`
  }

  const progress =
    mode === "work"
      ? ((workDuration * 60 - timeLeft) / (workDuration * 60)) * 100
      : ((breakDuration * 60 - timeLeft) / (breakDuration * 60)) * 100

  const getXPToNextLevel = () => {
    const currentLevelXP = (currentLevel - 1) * 500
    const nextLevelXP = currentLevel * 500
    return nextLevelXP - totalXP
  }

  return (
    <div className="grid gap-6 md:grid-cols-2">
      {/* Enhanced Timer */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Target className="h-5 w-5" />
            Focus Session
          </CardTitle>
          <CardDescription>Track your progress with gamified Pomodoro</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Module Selection */}
          <div className="space-y-2">
            <label className="text-sm font-medium">Working on:</label>
            <Select value={selectedModule} onValueChange={setSelectedModule}>
              <SelectTrigger>
                <SelectValue placeholder="Select a module" />
              </SelectTrigger>
              <SelectContent>
                {moduleProgress.map((module) => (
                  <SelectItem key={module.moduleId} value={module.moduleId}>
                    <div className="flex items-center gap-2">
                      <span>{module.moduleName}</span>
                      <Badge variant="outline">Lvl {module.level}</Badge>
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Timer Display */}
          <div className="flex items-center justify-center">
            <div className="relative flex items-center justify-center w-40 h-40">
              <svg className="w-full h-full" viewBox="0 0 100 100">
                <circle
                  className="text-muted stroke-current"
                  strokeWidth="4"
                  fill="transparent"
                  r="42"
                  cx="50"
                  cy="50"
                />
                <circle
                  className={`${mode === "work" ? "text-primary" : "text-green-500"} stroke-current`}
                  strokeWidth="4"
                  strokeLinecap="round"
                  fill="transparent"
                  r="42"
                  cx="50"
                  cy="50"
                  strokeDasharray="264"
                  strokeDashoffset={264 - (264 * progress) / 100}
                  transform="rotate(-90 50 50)"
                />
              </svg>
              <div className="absolute flex flex-col items-center justify-center">
                <span className="text-3xl font-bold">{formatTime(timeLeft)}</span>
                <span className="text-xs text-muted-foreground capitalize">{mode} mode</span>
              </div>
            </div>
          </div>

          {/* Timer Controls */}
          <div className="flex items-center justify-center gap-2">
            <Button variant="outline" size="icon" onClick={resetTimer}>
              <RotateCcw className="h-4 w-4" />
            </Button>
            <Button
              variant={mode === "work" ? "default" : "secondary"}
              size="lg"
              className="w-24"
              onClick={toggleTimer}
              disabled={!selectedModule && mode === "work"}
            >
              {isActive ? (
                <Pause className="h-4 w-4 mr-2" />
              ) : mode === "work" ? (
                <Play className="h-4 w-4 mr-2" />
              ) : (
                <Coffee className="h-4 w-4 mr-2" />
              )}
              {isActive ? "Pause" : "Start"}
            </Button>
            <Button
              variant="outline"
              size="icon"
              onClick={() => {
                setMode(mode === "work" ? "break" : "work")
                setTimeLeft(mode === "work" ? breakDuration * 60 : workDuration * 60)
                setIsActive(false)
              }}
            >
              {mode === "work" ? <Coffee className="h-4 w-4" /> : <Play className="h-4 w-4" />}
            </Button>
          </div>

          {/* Duration Settings */}
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Work: {workDuration} min</label>
                <Slider
                  value={[workDuration]}
                  min={15}
                  max={60}
                  step={5}
                  onValueChange={(value) => {
                    setWorkDuration(value[0])
                    if (mode === "work" && !isActive) {
                      setTimeLeft(value[0] * 60)
                    }
                  }}
                  disabled={isActive}
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Break: {breakDuration} min</label>
                <Slider
                  value={[breakDuration]}
                  min={5}
                  max={30}
                  step={5}
                  onValueChange={(value) => {
                    setBreakDuration(value[0])
                    if (mode === "break" && !isActive) {
                      setTimeLeft(value[0] * 60)
                    }
                  }}
                  disabled={isActive}
                />
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Progress & Gamification */}
      <div className="space-y-6">
        {/* Player Stats */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Trophy className="h-5 w-5" />
              Your Progress
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-2xl font-bold">Level {currentLevel}</div>
                <div className="text-sm text-muted-foreground">{totalXP} XP total</div>
              </div>
              <div className="text-right">
                <div className="text-sm font-medium">{getXPToNextLevel()} XP to next level</div>
                <Progress value={(totalXP % 500) / 5} className="w-24" />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="text-center p-3 border rounded-lg">
                <div className="text-2xl font-bold text-orange-500">{streakDays}</div>
                <div className="text-sm text-muted-foreground">Day Streak</div>
              </div>
              <div className="text-center p-3 border rounded-lg">
                <div className="text-2xl font-bold text-blue-500">{sessions.length}</div>
                <div className="text-sm text-muted-foreground">Sessions Today</div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Module Progress */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Zap className="h-5 w-5" />
              Module Progress
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {moduleProgress.map((module) => (
              <div key={module.moduleId} className="space-y-2">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-medium">{module.moduleName}</div>
                    <div className="text-sm text-muted-foreground">
                      {module.totalTime} min • {module.sessions} sessions
                    </div>
                  </div>
                  <div className="text-right">
                    <Badge variant="outline">Level {module.level}</Badge>
                    <div className="text-sm text-muted-foreground">{module.xp} XP</div>
                  </div>
                </div>
                <div className="space-y-1">
                  <div className="flex justify-between text-sm">
                    <span>Focus Score</span>
                    <span>{module.averageFocus}%</span>
                  </div>
                  <Progress value={module.averageFocus} />
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Achievements */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Star className="h-5 w-5" />
              Achievements
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {achievements.map((achievement) => (
                <div
                  key={achievement.id}
                  className={`flex items-center gap-3 p-2 rounded-lg ${
                    achievement.unlocked ? "bg-primary/10" : "bg-muted/50"
                  }`}
                >
                  <div
                    className={`p-2 rounded-full ${
                      achievement.unlocked ? "bg-primary text-primary-foreground" : "bg-muted"
                    }`}
                  >
                    <Trophy className="h-4 w-4" />
                  </div>
                  <div className="flex-1">
                    <div className={`font-medium ${!achievement.unlocked ? "text-muted-foreground" : ""}`}>
                      {achievement.name}
                    </div>
                    <div className="text-sm text-muted-foreground">{achievement.description}</div>
                  </div>
                  {achievement.unlocked && <Badge variant="default">Unlocked</Badge>}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
