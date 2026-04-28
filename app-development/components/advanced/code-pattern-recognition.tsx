"use client"

import { useState } from "react"
import { Search } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export default function CodePatternRecognition() {
  const [patterns] = useState([
    { name: "Singleton Pattern", confidence: 95, usage: "Database connections" },
    { name: "Observer Pattern", confidence: 87, usage: "Event handling" },
    { name: "Factory Pattern", confidence: 92, usage: "Object creation" },
  ])

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Search className="h-6 w-6 text-green-600" />
          Code Pattern Recognition
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {patterns.map((pattern, index) => (
            <div key={index} className="flex items-center justify-between p-3 border rounded">
              <div>
                <h3 className="font-medium">{pattern.name}</h3>
                <p className="text-sm text-gray-600">{pattern.usage}</p>
              </div>
              <Badge variant="outline">{pattern.confidence}%</Badge>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
