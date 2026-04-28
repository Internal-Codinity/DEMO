"use client"

import { useState } from "react"
import { TrendingUp } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"

export default function SmartDifficultyAdjustment() {
  const [currentLevel] = useState(3)
  const [performance] = useState(78)

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <TrendingUp className="h-6 w-6 text-orange-600" />
          Smart Difficulty Adjustment
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center justify-between">
          <span>Current Level</span>
          <Badge variant="default">Level {currentLevel}</Badge>
        </div>

        <div>
          <div className="flex justify-between text-sm mb-1">
            <span>Performance Score</span>
            <span>{performance}%</span>
          </div>
          <Progress value={performance} className="h-2" />
        </div>

        <div className="p-3 bg-green-50 rounded">
          <p className="text-sm">
            <strong>Recommendation:</strong> You're performing well! Ready for more challenging content.
          </p>
        </div>
      </CardContent>
    </Card>
  )
}
