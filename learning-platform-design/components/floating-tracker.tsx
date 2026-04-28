"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Play, X, CheckCircle, Clock, ChevronUp, ChevronDown } from "lucide-react"
import { cn } from "@/lib/utils"

export function FloatingTracker() {
  const [isExpanded, setIsExpanded] = useState(false)
  const [isMinimized, setIsMinimized] = useState(false)

  const todayGoal = {
    text: "Complete React Hooks tutorial",
    timeEstimate: 60,
  }

  return (
    <div className={cn("fixed bottom-4 right-4 z-50 transition-all duration-200", isMinimized ? "w-12 h-12" : "w-72")}>
      {isMinimized ? (
        <Button size="icon" className="h-12 w-12 rounded-full shadow-lg" onClick={() => setIsMinimized(false)}>
          <Clock className="h-6 w-6" />
        </Button>
      ) : (
        <Card className="shadow-lg border-primary/20">
          <div className="flex items-center justify-between p-3 border-b">
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4 text-primary" />
              <h3 className="text-sm font-medium">Today's Focus</h3>
            </div>
            <div className="flex items-center gap-1">
              <Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => setIsExpanded(!isExpanded)}>
                {isExpanded ? <ChevronDown className="h-4 w-4" /> : <ChevronUp className="h-4 w-4" />}
              </Button>
              <Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => setIsMinimized(true)}>
                <X className="h-4 w-4" />
              </Button>
            </div>
          </div>
          <CardContent className="p-3">
            <div className="text-sm mb-3">{todayGoal.text}</div>
            {isExpanded && (
              <div className="space-y-3 pt-2 border-t">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Estimated time:</span>
                  <span>{todayGoal.timeEstimate} min</span>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <Button size="sm" className="w-full gap-1">
                    <Play className="h-3 w-3" />
                    Start Focus
                  </Button>
                  <Button size="sm" variant="outline" className="w-full gap-1">
                    <CheckCircle className="h-3 w-3" />
                    Check In
                  </Button>
                </div>
              </div>
            )}
            {!isExpanded && (
              <div className="flex items-center justify-between">
                <Button size="sm" className="gap-1">
                  <Play className="h-3 w-3" />
                  Start Focus
                </Button>
                <Button size="sm" variant="outline" className="gap-1">
                  <CheckCircle className="h-3 w-3" />
                  Check In
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  )
}
