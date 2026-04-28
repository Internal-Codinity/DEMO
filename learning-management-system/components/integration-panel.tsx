"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Briefcase, Calendar, Target, Clock, PlusCircle, LinkIcon, Share2, Zap } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"

interface IntegrationPanelProps {
  contentType: "lesson" | "quiz" | "note" | "article"
  contentId: string
  contentTitle: string
}

export function IntegrationPanel({ contentType, contentId, contentTitle }: IntegrationPanelProps) {
  const [isTracking, setIsTracking] = useState(true)
  const [isLogging, setIsLogging] = useState(true)

  return (
    <Card className="border-none shadow-none">
      <CardHeader className="pb-2 pt-0">
        <CardTitle className="text-sm flex items-center gap-2">
          <Share2 className="h-4 w-4" />
          Integrations
        </CardTitle>
      </CardHeader>
      <CardContent className="px-2">
        <Tabs defaultValue="connect">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="connect">Connect</TabsTrigger>
            <TabsTrigger value="track">Track</TabsTrigger>
            <TabsTrigger value="automate">Automate</TabsTrigger>
          </TabsList>

          <TabsContent value="connect" className="space-y-3 mt-2">
            <div className="border rounded-md p-2">
              <div className="flex items-center gap-2">
                <Briefcase className="h-4 w-4 text-primary" />
                <span className="text-sm font-medium">Projects</span>
              </div>
              <div className="mt-2 flex gap-2">
                <Button size="sm" variant="outline" className="text-xs h-7">
                  <PlusCircle className="h-3 w-3 mr-1" />
                  Create Task
                </Button>
                <Button size="sm" variant="outline" className="text-xs h-7">
                  <LinkIcon className="h-3 w-3 mr-1" />
                  Link to Project
                </Button>
              </div>
            </div>

            <div className="border rounded-md p-2">
              <div className="flex items-center gap-2">
                <Target className="h-4 w-4 text-primary" />
                <span className="text-sm font-medium">Habits</span>
              </div>
              <div className="mt-2 flex gap-2">
                <Button size="sm" variant="outline" className="text-xs h-7">
                  <PlusCircle className="h-3 w-3 mr-1" />
                  Add to Habit
                </Button>
              </div>
            </div>

            <div className="border rounded-md p-2">
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4 text-primary" />
                <span className="text-sm font-medium">Schedule</span>
              </div>
              <div className="mt-2 flex gap-2">
                <Button size="sm" variant="outline" className="text-xs h-7">
                  <Clock className="h-3 w-3 mr-1" />
                  Schedule Time
                </Button>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="track" className="space-y-3 mt-2">
            <div className="flex items-center justify-between space-x-2">
              <Label htmlFor="track-time" className="flex items-center gap-2 text-sm">
                <Clock className="h-4 w-4 text-primary" />
                Track time spent
              </Label>
              <Switch id="track-time" checked={isTracking} onCheckedChange={setIsTracking} />
            </div>

            <div className="flex items-center justify-between space-x-2">
              <Label htmlFor="log-timeline" className="flex items-center gap-2 text-sm">
                <Calendar className="h-4 w-4 text-primary" />
                Log to timeline
              </Label>
              <Switch id="log-timeline" checked={isLogging} onCheckedChange={setIsLogging} />
            </div>

            <div className="border rounded-md p-2">
              <div className="flex items-center gap-2">
                <Zap className="h-4 w-4 text-primary" />
                <span className="text-sm font-medium">XP & Achievements</span>
              </div>
              <div className="mt-2 text-xs text-muted-foreground">
                <div className="flex items-center justify-between">
                  <span>Completion XP</span>
                  <Badge variant="secondary">+25 XP</Badge>
                </div>
                <div className="flex items-center justify-between mt-1">
                  <span>Contributes to</span>
                  <Badge variant="outline" className="text-xs">
                    Learning Streak
                  </Badge>
                </div>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="automate" className="space-y-3 mt-2">
            <div className="border rounded-md p-2">
              <div className="flex items-center gap-2">
                <span className="text-sm font-medium">When completed</span>
              </div>
              <div className="mt-2 space-y-2">
                <div className="flex items-center gap-2 text-xs">
                  <Switch id="auto-mark" checked />
                  <Label htmlFor="auto-mark">Mark as done in habit tracker</Label>
                </div>
                <div className="flex items-center gap-2 text-xs">
                  <Switch id="auto-journal" />
                  <Label htmlFor="auto-journal">Add summary to journal</Label>
                </div>
                <div className="flex items-center gap-2 text-xs">
                  <Switch id="auto-suggest" />
                  <Label htmlFor="auto-suggest">Suggest next lesson</Label>
                </div>
              </div>
            </div>

            <Button size="sm" variant="outline" className="w-full text-xs">
              <PlusCircle className="h-3 w-3 mr-1" />
              Create Custom Automation
            </Button>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  )
}
