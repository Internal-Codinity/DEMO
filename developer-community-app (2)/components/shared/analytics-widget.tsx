"use client"

import type React from "react"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { TrendingUp, TrendingDown } from "lucide-react"

interface AnalyticsWidgetProps {
  title: string
  value: string | number
  change?: string
  trend?: "up" | "down" | "neutral"
  description?: string
  type?: "metric" | "progress" | "list"
  data?: any[]
  icon?: React.ComponentType<{ className?: string }>
}

export function AnalyticsWidget({
  title,
  value,
  change,
  trend = "neutral",
  description,
  type = "metric",
  data = [],
  icon: Icon,
}: AnalyticsWidgetProps) {
  const getTrendIcon = () => {
    if (trend === "up") return <TrendingUp className="w-4 h-4 text-green-600" />
    if (trend === "down") return <TrendingDown className="w-4 h-4 text-red-600" />
    return null
  }

  const getTrendColor = () => {
    if (trend === "up") return "text-green-600"
    if (trend === "down") return "text-red-600"
    return "text-muted-foreground"
  }

  if (type === "progress") {
    return (
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium">{title}</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span>{description}</span>
              <span>{value}%</span>
            </div>
            <Progress value={Number(value)} />
          </div>
        </CardContent>
      </Card>
    )
  }

  if (type === "list") {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="text-sm font-medium">{title}</CardTitle>
          {description && <CardDescription>{description}</CardDescription>}
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {data.map((item, index) => (
              <div key={index} className="flex justify-between items-center">
                <span className="text-sm">{item.name}</span>
                <Badge variant="secondary">{item.value}</Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
        {Icon && <Icon className="h-4 w-4 text-muted-foreground" />}
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{value}</div>
        {(change || description) && (
          <p className="text-xs text-muted-foreground">
            {change && (
              <span className={`inline-flex items-center gap-1 ${getTrendColor()}`}>
                {getTrendIcon()}
                {change}
              </span>
            )}
            {change && description && " "}
            {description}
          </p>
        )}
      </CardContent>
    </Card>
  )
}
