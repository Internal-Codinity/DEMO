"use client"

import { useState } from "react"
import { Bug, AlertTriangle, Search } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Textarea } from "@/components/ui/textarea"

interface BugReport {
  id: string
  severity: "critical" | "high" | "medium" | "low"
  type: string
  line: number
  description: string
  suggestion: string
  confidence: number
}

export default function AIBugDetector() {
  const [code, setCode] = useState("")
  const [bugs, setBugs] = useState<BugReport[]>([])
  const [isAnalyzing, setIsAnalyzing] = useState(false)

  const analyzeCode = async () => {
    setIsAnalyzing(true)

    // Simulate AI analysis
    await new Promise((resolve) => setTimeout(resolve, 2000))

    const mockBugs: BugReport[] = [
      {
        id: "1",
        severity: "high",
        type: "Null Reference",
        line: 5,
        description: "Potential null reference exception",
        suggestion: "Add null check before accessing property",
        confidence: 92,
      },
      {
        id: "2",
        severity: "medium",
        type: "Memory Leak",
        line: 12,
        description: "Event listener not removed",
        suggestion: "Add cleanup in useEffect return",
        confidence: 87,
      },
    ]

    setBugs(mockBugs)
    setIsAnalyzing(false)
  }

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Bug className="h-6 w-6 text-red-600" />
            AI Bug Detector
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Textarea
              placeholder="Paste your code here for analysis..."
              value={code}
              onChange={(e) => setCode(e.target.value)}
              className="min-h-[200px] font-mono"
            />
          </div>

          <Button onClick={analyzeCode} disabled={!code || isAnalyzing}>
            <Search className="h-4 w-4 mr-2" />
            {isAnalyzing ? "Analyzing..." : "Analyze Code"}
          </Button>

          {bugs.length > 0 && (
            <div className="space-y-3">
              <h3 className="font-semibold">Found {bugs.length} potential issues:</h3>
              {bugs.map((bug) => (
                <Card key={bug.id} className="border-l-4 border-l-red-500">
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <AlertTriangle className="h-4 w-4 text-red-500" />
                        <span className="font-medium">{bug.type}</span>
                        <Badge variant="outline">Line {bug.line}</Badge>
                      </div>
                      <Badge
                        variant={
                          bug.severity === "critical"
                            ? "destructive"
                            : bug.severity === "high"
                              ? "destructive"
                              : bug.severity === "medium"
                                ? "default"
                                : "secondary"
                        }
                      >
                        {bug.severity}
                      </Badge>
                    </div>
                    <p className="text-sm text-gray-600 mb-2">{bug.description}</p>
                    <div className="bg-blue-50 p-3 rounded">
                      <p className="text-sm">
                        <strong>Suggestion:</strong> {bug.suggestion}
                      </p>
                    </div>
                    <div className="mt-2 text-xs text-gray-500">Confidence: {bug.confidence}%</div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
