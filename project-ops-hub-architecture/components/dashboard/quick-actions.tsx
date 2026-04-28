"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { quickActions } from "@/mock-data/quick-actions"

interface QuickActionsProps {
  className?: string
}

export function QuickActions({ className }: QuickActionsProps) {
  return (
    <Card className={className}>
      <CardHeader>
        <CardTitle>Quick Actions</CardTitle>
        <CardDescription>Common operations and shortcuts</CardDescription>
      </CardHeader>
      <CardContent className="grid gap-2">
        {quickActions.map((action, index) => (
          <Button key={index} variant="outline" className="justify-start h-auto py-3">
            <div className="flex items-center">
              <div className="mr-3">{action.icon}</div>
              <div className="text-left">
                <div className="font-medium">{action.title}</div>
                <div className="text-xs text-muted-foreground">{action.description}</div>
              </div>
            </div>
          </Button>
        ))}
      </CardContent>
    </Card>
  )
}
