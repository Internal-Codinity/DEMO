"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Slider } from "@/components/ui/slider"
import { Play, Pause, RotateCcw, Coffee } from "lucide-react"

export function PomodoroTimer() {
  const [mode, setMode] = useState<"work" | "break">("work")
  const [isActive, setIsActive] = useState(false)
  const [timeLeft, setTimeLeft] = useState(25 * 60) // 25 minutes in seconds
  const [workDuration, setWorkDuration] = useState(25)
  const [breakDuration, setBreakDuration] = useState(5)

  useEffect(() => {
    let interval: NodeJS.Timeout | null = null

    if (isActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prevTime) => prevTime - 1)
      }, 1000)
    } else if (isActive && timeLeft === 0) {
      // Switch modes when timer ends
      if (mode === "work") {
        setMode("break")
        setTimeLeft(breakDuration * 60)
      } else {
        setMode("work")
        setTimeLeft(workDuration * 60)
      }
    }

    return () => {
      if (interval) clearInterval(interval)
    }
  }, [isActive, timeLeft, mode, workDuration, breakDuration])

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

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-center">
        <div className="relative flex items-center justify-center w-32 h-32">
          <svg className="w-full h-full" viewBox="0 0 100 100">
            <circle className="text-muted stroke-current" strokeWidth="4" fill="transparent" r="42" cx="50" cy="50" />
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
            <span className="text-2xl font-bold">{formatTime(timeLeft)}</span>
            <span className="text-xs text-muted-foreground capitalize">{mode} mode</span>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-center gap-2">
        <Button
          variant="outline"
          size="icon"
          onClick={resetTimer}
          disabled={!isActive && timeLeft === workDuration * 60}
        >
          <RotateCcw className="h-4 w-4" />
        </Button>
        <Button variant={mode === "work" ? "default" : "secondary"} size="lg" className="w-24" onClick={toggleTimer}>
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

      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-sm">Work: {workDuration} min</span>
          <span className="text-sm">Break: {breakDuration} min</span>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <Slider
              value={[workDuration]}
              min={5}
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
          <div>
            <Slider
              value={[breakDuration]}
              min={1}
              max={15}
              step={1}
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
    </div>
  )
}
