import type { LucideIcon } from "lucide-react"

export interface User {
  id: string
  name: string
  email: string
  title: string
  bio: string
  website?: string
  github?: string
  settings: {
    publicPortfolio: boolean
    emailNotifications: boolean
    darkMode: boolean
  }
  recentActivity: {
    id: string
    title: string
    time: string
    icon: LucideIcon
  }[]
}

export interface Roadmap {
  id: string
  title: string
  description: string
  type: string
  progress?: number
  modules: Module[]
  skills: string[]
  creator?: {
    id: string
    name: string
  }
  createdAt?: string
}

export interface Module {
  id: string
  title: string
  description?: string
  status: "not-started" | "in-progress" | "completed"
  type: "skill" | "project"
  steps?: {
    id: string
    title: string
    completed: boolean
  }[]
}

export interface Goal {
  id: string
  text: string
  status: "not-started" | "in-progress" | "completed"
  priority?: "low" | "medium" | "high"
  dueDate?: string
  completedAt?: string
  moduleRef?: {
    id: string
    title: string
  }
  roadmapRef?: {
    id: string
    title: string
  }
  estimatedTime?: number
}

export interface Project {
  id: string
  title: string
  description: string
  image?: string
  technologies: string[]
  github?: string
  liveUrl?: string
  completedAt: string
}

export interface Skill {
  name: string
  level: number
  category: string
}

export interface TimelineItem {
  id: string
  date: string
  title: string
  description: string
  link?: string
}

export interface StreakData {
  currentStreak: number
  longestStreak: number
  lastActive: string
}

export interface FocusData {
  totalFocusTime: number
  weeklyAverage: number
  achievements: {
    id: string
    name: string
    icon: LucideIcon
  }[]
}
