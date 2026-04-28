import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Briefcase, Target, Clock, LinkIcon } from "lucide-react"

export function SystemConnections() {
  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="text-lg">Connected Units</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="border rounded-md p-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Briefcase className="h-4 w-4 text-primary" />
              <span className="font-medium">Projects</span>
            </div>
            <Badge>3 linked</Badge>
          </div>
          <div className="mt-2 space-y-2">
            <div className="flex items-center justify-between text-sm">
              <div className="flex items-center gap-1">
                <LinkIcon className="h-3 w-3 text-muted-foreground" />
                <span>Database Schema Project</span>
              </div>
              <span className="text-xs text-muted-foreground">2 tasks</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <div className="flex items-center gap-1">
                <LinkIcon className="h-3 w-3 text-muted-foreground" />
                <span>JavaScript App</span>
              </div>
              <span className="text-xs text-muted-foreground">1 task</span>
            </div>
          </div>
          <Button variant="ghost" size="sm" className="w-full mt-2 text-xs">
            View All Projects
          </Button>
        </div>

        <div className="border rounded-md p-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Target className="h-4 w-4 text-primary" />
              <span className="font-medium">Habits</span>
            </div>
            <Badge>2 active</Badge>
          </div>
          <div className="mt-2 space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span>Daily Coding Practice</span>
              <span className="text-xs text-muted-foreground">5 day streak</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span>Database Learning</span>
              <span className="text-xs text-muted-foreground">3 day streak</span>
            </div>
          </div>
          <Button variant="ghost" size="sm" className="w-full mt-2 text-xs">
            View All Habits
          </Button>
        </div>

        <div className="border rounded-md p-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4 text-primary" />
              <span className="font-medium">Time Blocks</span>
            </div>
            <Badge>Today</Badge>
          </div>
          <div className="mt-2 space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span>Database Study</span>
              <span className="text-xs text-muted-foreground">2:00 - 3:30 PM</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span>JavaScript Practice</span>
              <span className="text-xs text-muted-foreground">4:00 - 5:00 PM</span>
            </div>
          </div>
          <Button variant="ghost" size="sm" className="w-full mt-2 text-xs">
            View Schedule
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
