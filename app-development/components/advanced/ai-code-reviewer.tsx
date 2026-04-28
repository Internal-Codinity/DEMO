"use client"

import { useState } from "react"
import { Bot, AlertTriangle, Info, Lightbulb, Zap } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

interface CodeReview {
  id: string
  type: "error" | "warning" | "suggestion" | "optimization"
  line: number
  column: number
  message: string
  suggestion?: string
  severity: "low" | "medium" | "high" | "critical"
  category: "performance" | "security" | "style" | "logic" | "best-practice"
}

interface AICodeReviewerProps {
  code: string
  language: string
  onApplySuggestion?: (line: number, suggestion: string) => void
}

export default function AICodeReviewer({ code, language, onApplySuggestion }: AICodeReviewerProps) {
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [reviews, setReviews] = useState<CodeReview[]>([])
  const [selectedReview, setSelectedReview] = useState<CodeReview | null>(null)

  // Mock AI analysis - in real implementation, this would call an AI service
  const analyzeCode = async () => {
    setIsAnalyzing(true)

    // Simulate AI analysis delay
    await new Promise((resolve) => setTimeout(resolve, 2000))

    // Mock reviews based on common patterns
    const mockReviews: CodeReview[] = [
      {
        id: "1",
        type: "error",
        line: 15,
        column: 10,
        message: "Potential null pointer exception",
        suggestion: "Add null check before accessing property",
        severity: "high",
        category: "logic",
      },
      {
        id: "2",
        type: "optimization",
        line: 23,
        column: 5,
        message: "Inefficient loop - consider using map() instead",
        suggestion: "const result = items.map(item => item.value)",
        severity: "medium",
        category: "performance",
      },
      {
        id: "3",
        type: "suggestion",
        line: 8,
        column: 1,
        message: "Consider using const instead of let for immutable variables",
        suggestion: "const API_URL = 'https://api.example.com'",
        severity: "low",
        category: "best-practice",
      },
      {
        id: "4",
        type: "warning",
        line: 31,
        column: 15,
        message: "Potential security vulnerability - user input not sanitized",
        suggestion: "Use DOMPurify.sanitize() before rendering user content",
        severity: "critical",
        category: "security",
      },
    ]

    setReviews(mockReviews)
    setIsAnalyzing(false)
  }

  const getIconForType = (type: CodeReview["type"]) => {
    switch (type) {
      case "error":
        return <AlertTriangle className="h-4 w-4 text-red-500" />
      case "warning":
        return <AlertTriangle className="h-4 w-4 text-yellow-500" />
      case "suggestion":
        return <Lightbulb className="h-4 w-4 text-blue-500" />
      case "optimization":
        return <Zap className="h-4 w-4 text-green-500" />
      default:
        return <Info className="h-4 w-4 text-gray-500" />
    }
  }

  const getSeverityColor = (severity: CodeReview["severity"]) => {
    switch (severity) {
      case "critical":
        return "bg-red-100 text-red-800 border-red-200"
      case "high":
        return "bg-orange-100 text-orange-800 border-orange-200"
      case "medium":
        return "bg-yellow-100 text-yellow-800 border-yellow-200"
      case "low":
        return "bg-blue-100 text-blue-800 border-blue-200"
      default:
        return "bg-gray-100 text-gray-800 border-gray-200"
    }
  }

  const groupedReviews = reviews.reduce(
    (acc, review) => {
      if (!acc[review.category]) {
        acc[review.category] = []
      }
      acc[review.category].push(review)
      return acc
    },
    {} as Record<string, CodeReview[]>,
  )

  const stats = {
    total: reviews.length,
    critical: reviews.filter((r) => r.severity === "critical").length,
    high: reviews.filter((r) => r.severity === "high").length,
    medium: reviews.filter((r) => r.severity === "medium").length,
    low: reviews.filter((r) => r.severity === "low").length,
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Bot className="h-5 w-5" />
            AI Code Reviewer
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Badge variant="outline">{language}</Badge>
              <span className="text-sm text-gray-600">{code.split("\n").length} lines</span>
            </div>
            <Button onClick={analyzeCode} disabled={isAnalyzing}>
              {isAnalyzing ? "Analyzing..." : "Analyze Code"}
            </Button>
          </div>

          {reviews.length > 0 && (
            <div className="mt-4 grid grid-cols-5 gap-4">
              <div className="text-center">
                <div className="text-2xl font-bold">{stats.total}</div>
                <div className="text-sm text-gray-600">Total Issues</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-red-600">{stats.critical}</div>
                <div className="text-sm text-gray-600">Critical</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-orange-600">{stats.high}</div>
                <div className="text-sm text-gray-600">High</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-yellow-600">{stats.medium}</div>
                <div className="text-sm text-gray-600">Medium</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600">{stats.low}</div>
                <div className="text-sm text-gray-600">Low</div>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Reviews */}
      {reviews.length > 0 && (
        <Tabs defaultValue="all" className="w-full">
          <TabsList className="grid w-full grid-cols-6">
            <TabsTrigger value="all">All ({reviews.length})</TabsTrigger>
            <TabsTrigger value="performance">Performance</TabsTrigger>
            <TabsTrigger value="security">Security</TabsTrigger>
            <TabsTrigger value="style">Style</TabsTrigger>
            <TabsTrigger value="logic">Logic</TabsTrigger>
            <TabsTrigger value="best-practice">Best Practices</TabsTrigger>
          </TabsList>

          <TabsContent value="all" className="space-y-4">
            {reviews.map((review) => (
              <Card key={review.id} className="cursor-pointer hover:shadow-md transition-shadow">
                <CardContent className="p-4">
                  <div className="flex items-start gap-3">
                    {getIconForType(review.type)}
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="font-medium">
                          Line {review.line}:{review.column}
                        </span>
                        <Badge className={getSeverityColor(review.severity)}>{review.severity}</Badge>
                        <Badge variant="outline">{review.category}</Badge>
                      </div>
                      <p className="text-gray-700 mb-2">{review.message}</p>
                      {review.suggestion && (
                        <div className="bg-gray-50 p-3 rounded-lg">
                          <div className="flex items-center justify-between">
                            <div>
                              <div className="text-sm font-medium text-gray-700 mb-1">Suggested fix:</div>
                              <code className="text-sm bg-white px-2 py-1 rounded border">{review.suggestion}</code>
                            </div>
                            <Button size="sm" onClick={() => onApplySuggestion?.(review.line, review.suggestion)}>
                              Apply Fix
                            </Button>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </TabsContent>

          {Object.entries(groupedReviews).map(([category, categoryReviews]) => (
            <TabsContent key={category} value={category} className="space-y-4">
              {categoryReviews.map((review) => (
                <Card key={review.id} className="cursor-pointer hover:shadow-md transition-shadow">
                  <CardContent className="p-4">
                    <div className="flex items-start gap-3">
                      {getIconForType(review.type)}
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <span className="font-medium">
                            Line {review.line}:{review.column}
                          </span>
                          <Badge className={getSeverityColor(review.severity)}>{review.severity}</Badge>
                        </div>
                        <p className="text-gray-700 mb-2">{review.message}</p>
                        {review.suggestion && (
                          <div className="bg-gray-50 p-3 rounded-lg">
                            <div className="flex items-center justify-between">
                              <div>
                                <div className="text-sm font-medium text-gray-700 mb-1">Suggested fix:</div>
                                <code className="text-sm bg-white px-2 py-1 rounded border">{review.suggestion}</code>
                              </div>
                              <Button size="sm" onClick={() => onApplySuggestion?.(review.line, review.suggestion)}>
                                Apply Fix
                              </Button>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </TabsContent>
          ))}
        </Tabs>
      )}
    </div>
  )
}
