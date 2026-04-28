"use client"

import { useState, useEffect, useCallback } from "react"

export interface ProgressEvent {
  id: string
  type: "goal_completed" | "module_started" | "session_completed" | "skill_improved"
  timestamp: Date
  data: any
  userId: string
}

export interface ProgressMetrics {
  totalTime: number
  sessionsCompleted: number
  goalsAchieved: number
  streakDays: number
  averageFocusScore: number
  skillsImproved: number
  projectsCompleted: number
}

export interface ProgressInsight {
  type: "strength" | "improvement" | "recommendation"
  title: string
  description: string
  actionable: boolean
  priority: "low" | "medium" | "high"
}

class ProgressTracker {
  private events: ProgressEvent[] = []
  private metrics: ProgressMetrics = {
    totalTime: 0,
    sessionsCompleted: 0,
    goalsAchieved: 0,
    streakDays: 0,
    averageFocusScore: 0,
    skillsImproved: 0,
    projectsCompleted: 0,
  }

  trackEvent(event: Omit<ProgressEvent, "id" | "timestamp">) {
    const progressEvent: ProgressEvent = {
      ...event,
      id: `event-${Date.now()}-${Math.random()}`,
      timestamp: new Date(),
    }

    this.events.push(progressEvent)
    this.updateMetrics(progressEvent)
    this.triggerAnalysis()
  }

  private updateMetrics(event: ProgressEvent) {
    switch (event.type) {
      case "goal_completed":
        this.metrics.goalsAchieved++
        break
      case "session_completed":
        this.metrics.sessionsCompleted++
        this.metrics.totalTime += event.data.duration || 0
        if (event.data.focusScore) {
          this.metrics.averageFocusScore = this.calculateAverageFocus()
        }
        break
      case "skill_improved":
        this.metrics.skillsImproved++
        break
      case "module_started":
        if (event.data.type === "project") {
          this.metrics.projectsCompleted++
        }
        break
    }

    this.metrics.streakDays = this.calculateStreak()
  }

  private calculateAverageFocus(): number {
    const focusEvents = this.events.filter((e) => e.type === "session_completed" && e.data.focusScore)
    if (focusEvents.length === 0) return 0

    const totalFocus = focusEvents.reduce((sum, e) => sum + e.data.focusScore, 0)
    return Math.round(totalFocus / focusEvents.length)
  }

  private calculateStreak(): number {
    const today = new Date()
    const dailyEvents = new Map<string, boolean>()

    this.events.forEach((event) => {
      const dateKey = event.timestamp.toDateString()
      dailyEvents.set(dateKey, true)
    })

    let streak = 0
    const currentDate = new Date(today)

    while (dailyEvents.has(currentDate.toDateString())) {
      streak++
      currentDate.setDate(currentDate.getDate() - 1)
    }

    return streak
  }

  private triggerAnalysis() {
    // Trigger real-time analysis and insights generation
    this.generateInsights()
  }

  generateInsights(): ProgressInsight[] {
    const insights: ProgressInsight[] = []

    // Streak analysis
    if (this.metrics.streakDays >= 7) {
      insights.push({
        type: "strength",
        title: "Excellent Consistency",
        description: `You've maintained a ${this.metrics.streakDays}-day learning streak!`,
        actionable: false,
        priority: "low",
      })
    } else if (this.metrics.streakDays < 3) {
      insights.push({
        type: "improvement",
        title: "Build Consistency",
        description: "Try to maintain daily learning habits for better progress",
        actionable: true,
        priority: "high",
      })
    }

    // Focus score analysis
    if (this.metrics.averageFocusScore < 70) {
      insights.push({
        type: "recommendation",
        title: "Improve Focus",
        description: "Consider using the Pomodoro technique to increase focus during sessions",
        actionable: true,
        priority: "medium",
      })
    }

    // Goal completion rate
    const recentGoals = this.events.filter(
      (e) => e.type === "goal_completed" && Date.now() - e.timestamp.getTime() < 7 * 24 * 60 * 60 * 1000,
    ).length

    if (recentGoals < 3) {
      insights.push({
        type: "recommendation",
        title: "Set More Goals",
        description: "Setting and achieving small daily goals can boost motivation",
        actionable: true,
        priority: "medium",
      })
    }

    return insights
  }

  getMetrics(): ProgressMetrics {
    return { ...this.metrics }
  }

  getRecentEvents(limit = 10): ProgressEvent[] {
    return this.events.sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime()).slice(0, limit)
  }

  exportData(): { events: ProgressEvent[]; metrics: ProgressMetrics } {
    return {
      events: [...this.events],
      metrics: { ...this.metrics },
    }
  }

  importData(data: { events: ProgressEvent[]; metrics: ProgressMetrics }) {
    this.events = data.events
    this.metrics = data.metrics
  }
}

export const progressTracker = new ProgressTracker()

export function useProgressTracking() {
  const [metrics, setMetrics] = useState<ProgressMetrics>(progressTracker.getMetrics())
  const [insights, setInsights] = useState<ProgressInsight[]>([])

  const trackProgress = useCallback((event: Omit<ProgressEvent, "id" | "timestamp">) => {
    progressTracker.trackEvent(event)
    setMetrics(progressTracker.getMetrics())
    setInsights(progressTracker.generateInsights())
  }, [])

  const refreshInsights = useCallback(() => {
    setInsights(progressTracker.generateInsights())
  }, [])

  useEffect(() => {
    // Set up real-time updates
    const interval = setInterval(() => {
      setMetrics(progressTracker.getMetrics())
    }, 5000)

    return () => clearInterval(interval)
  }, [])

  return {
    metrics,
    insights,
    trackProgress,
    refreshInsights,
    recentEvents: progressTracker.getRecentEvents(),
  }
}
