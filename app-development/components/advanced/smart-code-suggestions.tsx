"use client"

import { useState, useEffect } from "react"
import { Lightbulb, CheckCircle, XCircle } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

interface CodeSuggestion {
  id: string
  type: "optimization" | "refactor" | "bug-fix" | "best-practice"
  title: string
  description: string
  before: string
  after: string
  impact: "low" | "medium" | "high"
  confidence: number
}

export default function SmartCodeSuggestions() {
  const [suggestions, setSuggestions] = useState<CodeSuggestion[]>([])
  const [appliedSuggestions, setAppliedSuggestions] = useState<string[]>([])

  const mockSuggestions: CodeSuggestion[] = [
    {
      id: "1",
      type: "optimization",
      title: "Use Array.map() instead of forEach",
      description: "More functional approach with better readability",
      before: "const results = [];\nitems.forEach(item => {\n  results.push(item.name);\n});",
      after: "const results = items.map(item => item.name);",
      impact: "medium",
      confidence: 95,
    },
    {
      id: "2",
      type: "bug-fix",
      title: "Add null check to prevent runtime error",
      description: "Potential null reference exception",
      before: "const length = user.name.length;",
      after: "const length = user?.name?.length || 0;",
      impact: "high",
      confidence: 98,
    },
  ]

  useEffect(() => {
    setSuggestions(mockSuggestions)
  }, [])

  const applySuggestion = (id: string) => {
    setAppliedSuggestions([...appliedSuggestions, id])
  }

  const dismissSuggestion = (id: string) => {
    setSuggestions(suggestions.filter((s) => s.id !== id))
  }

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Lightbulb className="h-6 w-6 text-yellow-600" />
            Smart Code Suggestions
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {suggestions.map((suggestion) => (
              <Card key={suggestion.id} className="border-l-4 border-l-blue-500">
                <CardContent className="p-4">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="font-semibold">{suggestion.title}</h3>
                      <p className="text-sm text-gray-600">{suggestion.description}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge
                        variant={
                          suggestion.impact === "high"
                            ? "destructive"
                            : suggestion.impact === "medium"
                              ? "default"
                              : "secondary"
                        }
                      >
                        {suggestion.impact} impact
                      </Badge>
                      <Badge variant="outline">{suggestion.confidence}% confident</Badge>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                    <div>
                      <h4 className="text-sm font-medium mb-2 text-red-600">Before:</h4>
                      <pre className="bg-red-50 p-3 rounded text-sm overflow-x-auto">
                        <code>{suggestion.before}</code>
                      </pre>
                    </div>
                    <div>
                      <h4 className="text-sm font-medium mb-2 text-green-600">After:</h4>
                      <pre className="bg-green-50 p-3 rounded text-sm overflow-x-auto">
                        <code>{suggestion.after}</code>
                      </pre>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      onClick={() => applySuggestion(suggestion.id)}
                      disabled={appliedSuggestions.includes(suggestion.id)}
                    >
                      <CheckCircle className="h-4 w-4 mr-2" />
                      {appliedSuggestions.includes(suggestion.id) ? "Applied" : "Apply"}
                    </Button>
                    <Button size="sm" variant="outline" onClick={() => dismissSuggestion(suggestion.id)}>
                      <XCircle className="h-4 w-4 mr-2" />
                      Dismiss
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
