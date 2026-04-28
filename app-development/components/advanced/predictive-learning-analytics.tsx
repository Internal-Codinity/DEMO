"use client"

import { useState } from "react"
import { BarChart } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"

export default function PredictiveLearningAnalytics() {
  const [predictions] = useState({
    completionDate: "March 15, 2024",
    successProbability: 87,
    recommendedPace: "3 hours/week",
  })

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <BarChart className="h-6 w-6 text-blue-600" />
          Predictive Learning Analytics
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <div className="flex justify-between text-sm mb-1">
            <span>Success Probability</span>
            <span>{predictions.successProbability}%</span>
          </div>
          <Progress value={predictions.successProbability} className="h-2" />
        </div>

        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <h4 className="font-medium">Predicted Completion</h4>
            <p className="text-gray-600">{predictions.completionDate}</p>
          </div>
          <div>
            <h4 className="font-medium">Recommended Pace</h4>
            <p className="text-gray-600">{predictions.recommendedPace}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
