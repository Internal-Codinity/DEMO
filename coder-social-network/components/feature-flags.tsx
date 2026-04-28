"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Switch } from "@/components/ui/switch"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import {
  Zap,
  Flag,
  Eye,
  EyeOff,
  Beaker,
  Shield,
  Palette,
  Code,
  Users,
  Bell,
  MessageSquare,
  BarChart3,
} from "lucide-react"
import { showNotification } from "@/lib/utils/notifications"

interface FeatureFlag {
  id: string
  name: string
  description: string
  category: "ui" | "feature" | "experiment" | "performance" | "security"
  enabled: boolean
  icon: React.ElementType
  impact: "low" | "medium" | "high"
  rollout: number // percentage
  dependencies?: string[]
}

const initialFlags: FeatureFlag[] = [
  {
    id: "new-dashboard",
    name: "New Dashboard Layout",
    description: "Enable the redesigned dashboard with improved widgets and layout",
    category: "ui",
    enabled: true,
    icon: BarChart3,
    impact: "medium",
    rollout: 85,
  },
  {
    id: "ai-code-suggestions",
    name: "AI Code Suggestions",
    description: "Show AI-powered code completion and suggestions in the editor",
    category: "feature",
    enabled: false,
    icon: Beaker,
    impact: "high",
    rollout: 15,
    dependencies: ["premium-features"],
  },
  {
    id: "dark-mode-auto",
    name: "Auto Dark Mode",
    description: "Automatically switch between light and dark themes based on time",
    category: "ui",
    enabled: true,
    icon: Palette,
    impact: "low",
    rollout: 100,
  },
  {
    id: "real-time-collaboration",
    name: "Real-time Collaboration",
    description: "Enable live editing and presence indicators for shared documents",
    category: "feature",
    enabled: false,
    icon: Users,
    impact: "high",
    rollout: 5,
    dependencies: ["websocket-support"],
  },
  {
    id: "enhanced-notifications",
    name: "Enhanced Notifications",
    description: "Rich notifications with actions and better grouping",
    category: "feature",
    enabled: true,
    icon: Bell,
    impact: "medium",
    rollout: 60,
  },
  {
    id: "performance-monitoring",
    name: "Performance Monitoring",
    description: "Track and report application performance metrics",
    category: "performance",
    enabled: false,
    icon: BarChart3,
    impact: "low",
    rollout: 25,
  },
  {
    id: "advanced-security",
    name: "Advanced Security",
    description: "Enhanced security features including 2FA and session management",
    category: "security",
    enabled: true,
    icon: Shield,
    impact: "high",
    rollout: 90,
  },
  {
    id: "code-review-ai",
    name: "AI Code Review",
    description: "Automated code review suggestions and quality checks",
    category: "experiment",
    enabled: false,
    icon: Code,
    impact: "medium",
    rollout: 10,
    dependencies: ["ai-code-suggestions"],
  },
  {
    id: "instant-messaging",
    name: "Instant Messaging",
    description: "Built-in chat system for team communication",
    category: "feature",
    enabled: false,
    icon: MessageSquare,
    impact: "medium",
    rollout: 30,
  },
]

const categoryColors = {
  ui: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300",
  feature: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300",
  experiment: "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-300",
  performance: "bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-300",
  security: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300",
}

const impactColors = {
  low: "text-green-600",
  medium: "text-yellow-600",
  high: "text-red-600",
}

export function FeatureFlags() {
  const [flags, setFlags] = useState<FeatureFlag[]>(initialFlags)
  const [filter, setFilter] = useState<string>("all")

  useEffect(() => {
    // Load flags from localStorage
    const savedFlags = localStorage.getItem("feature-flags")
    if (savedFlags) {
      try {
        const parsed = JSON.parse(savedFlags)
        setFlags(parsed)
      } catch (error) {
        console.error("Failed to parse saved feature flags:", error)
      }
    }
  }, [])

  const saveFlags = (newFlags: FeatureFlag[]) => {
    setFlags(newFlags)
    localStorage.setItem("feature-flags", JSON.stringify(newFlags))
  }

  const toggleFlag = (flagId: string) => {
    const newFlags = flags.map((flag) => {
      if (flag.id === flagId) {
        const newEnabled = !flag.enabled

        // Check dependencies
        if (newEnabled && flag.dependencies) {
          const missingDeps = flag.dependencies.filter((depId) => !flags.find((f) => f.id === depId)?.enabled)
          if (missingDeps.length > 0) {
            showNotification({
              title: "Dependencies Required",
              description: `This feature requires: ${missingDeps.join(", ")}`,
              type: "warning",
            })
            return flag
          }
        }

        // Check if other flags depend on this one
        if (!newEnabled) {
          const dependentFlags = flags.filter((f) => f.dependencies?.includes(flagId) && f.enabled)
          if (dependentFlags.length > 0) {
            showNotification({
              title: "Cannot Disable",
              description: `Other features depend on this: ${dependentFlags.map((f) => f.name).join(", ")}`,
              type: "warning",
            })
            return flag
          }
        }

        showNotification({
          title: `Feature ${newEnabled ? "Enabled" : "Disabled"}`,
          description: flag.name,
          type: newEnabled ? "success" : "info",
        })

        return { ...flag, enabled: newEnabled }
      }
      return flag
    })

    saveFlags(newFlags)
  }

  const resetAllFlags = () => {
    saveFlags(initialFlags)
    showNotification({
      title: "Flags Reset",
      description: "All feature flags have been reset to defaults",
      type: "info",
    })
  }

  const enableAllStable = () => {
    const newFlags = flags.map((flag) => ({
      ...flag,
      enabled: flag.category !== "experiment" && flag.rollout >= 50,
    }))
    saveFlags(newFlags)
    showNotification({
      title: "Stable Features Enabled",
      description: "All stable features have been enabled",
      type: "success",
    })
  }

  const filteredFlags = flags.filter((flag) => {
    if (filter === "all") return true
    if (filter === "enabled") return flag.enabled
    if (filter === "disabled") return !flag.enabled
    return flag.category === filter
  })

  const categories = ["all", "enabled", "disabled", "ui", "feature", "experiment", "performance", "security"]

  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="outline" size="icon">
          <Flag className="h-4 w-4" />
          <span className="sr-only">Feature flags</span>
        </Button>
      </SheetTrigger>
      <SheetContent className="w-[500px] sm:w-[600px] overflow-y-auto">
        <SheetHeader>
          <SheetTitle className="flex items-center gap-2">
            <Zap className="h-5 w-5" />
            Feature Flags
          </SheetTitle>
          <SheetDescription>Toggle experimental features and control application behavior</SheetDescription>
        </SheetHeader>

        <div className="mt-6 space-y-6">
          {/* Controls */}
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <Button
                key={category}
                variant={filter === category ? "default" : "outline"}
                size="sm"
                onClick={() => setFilter(category)}
                className="capitalize"
              >
                {category}
              </Button>
            ))}
          </div>

          <div className="flex gap-2">
            <Button variant="outline" size="sm" onClick={enableAllStable}>
              Enable Stable
            </Button>
            <Button variant="outline" size="sm" onClick={resetAllFlags}>
              Reset All
            </Button>
          </div>

          <Separator />

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <div className="text-2xl font-bold text-green-600">{flags.filter((f) => f.enabled).length}</div>
              <div className="text-xs text-muted-foreground">Enabled</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-gray-600">{flags.filter((f) => !f.enabled).length}</div>
              <div className="text-xs text-muted-foreground">Disabled</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-purple-600">
                {flags.filter((f) => f.category === "experiment").length}
              </div>
              <div className="text-xs text-muted-foreground">Experiments</div>
            </div>
          </div>

          <Separator />

          {/* Feature Flags List */}
          <div className="space-y-4">
            {filteredFlags.map((flag) => {
              const Icon = flag.icon
              const hasUnmetDependencies = flag.dependencies?.some(
                (depId) => !flags.find((f) => f.id === depId)?.enabled,
              )

              return (
                <Card key={flag.id} className={flag.enabled ? "ring-1 ring-green-200" : ""}>
                  <CardHeader className="pb-3">
                    <div className="flex items-start justify-between">
                      <div className="flex items-start gap-3">
                        <Icon className="h-5 w-5 mt-0.5 text-muted-foreground" />
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <CardTitle className="text-sm">{flag.name}</CardTitle>
                            <Badge className={categoryColors[flag.category]} variant="secondary">
                              {flag.category}
                            </Badge>
                            <Badge variant="outline" className={impactColors[flag.impact]}>
                              {flag.impact} impact
                            </Badge>
                          </div>
                          <CardDescription className="text-xs">{flag.description}</CardDescription>
                        </div>
                      </div>
                      <Switch
                        checked={flag.enabled}
                        onCheckedChange={() => toggleFlag(flag.id)}
                        disabled={hasUnmetDependencies}
                      />
                    </div>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                      <div className="flex items-center gap-4">
                        <div>Rollout: {flag.rollout}%</div>
                        {flag.dependencies && (
                          <div className="flex items-center gap-1">
                            <span>Requires:</span>
                            {flag.dependencies.map((depId) => {
                              const dep = flags.find((f) => f.id === depId)
                              const isEnabled = dep?.enabled
                              return (
                                <Badge
                                  key={depId}
                                  variant={isEnabled ? "secondary" : "destructive"}
                                  className="text-xs"
                                >
                                  {dep?.name || depId}
                                </Badge>
                              )
                            })}
                          </div>
                        )}
                      </div>
                      <div className="flex items-center gap-1">
                        {flag.enabled ? (
                          <Eye className="h-3 w-3 text-green-600" />
                        ) : (
                          <EyeOff className="h-3 w-3 text-gray-400" />
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>

          {filteredFlags.length === 0 && (
            <div className="text-center py-8 text-muted-foreground">
              <Flag className="h-8 w-8 mx-auto mb-2 opacity-50" />
              <div>No flags match the current filter</div>
            </div>
          )}
        </div>
      </SheetContent>
    </Sheet>
  )
}
