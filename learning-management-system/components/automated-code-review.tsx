"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Code, AlertTriangle, Info, Zap } from "lucide-react"

interface CodeIssue {
  id: string
  type: "error" | "warning" | "info" | "suggestion"
  severity: "high" | "medium" | "low"
  line: number
  column: number
  message: string
  rule: string
  suggestion?: string
}

interface CodeMetrics {
  complexity: number
  maintainability: number
  testCoverage: number
  duplicateLines: number
  linesOfCode: number
}

interface CodeReview {
  id: string
  fileName: string
  language: string
  issues: CodeIssue[]
  metrics: CodeMetrics
  overallScore: number
  reviewedAt: Date
}

export function AutomatedCodeReview() {
  const [reviews, setReviews] = useState<CodeReview[]>([])
  const [selectedReview, setSelectedReview] = useState<CodeReview | null>(null)
  const [isAnalyzing, setIsAnalyzing] = useState(false)

  useEffect(() => {
    // Mock data
    setReviews([
      {
        id: "1",
        fileName: "UserComponent.tsx",
        language: "typescript",
        issues: [
          {
            id: "1",
            type: "warning",
            severity: "medium",
            line: 15,
            column: 8,
            message: 'Variable "userData" is declared but never used',
            rule: "no-unused-vars",
            suggestion: "Remove unused variable or use it in the component",
          },
          {
            id: "2",
            type: "error",
            severity: "high",
            line: 23,
            column: 12,
            message: "Missing dependency in useEffect hook",
            rule: "react-hooks/exhaustive-deps",
            suggestion: 'Add "userId" to the dependency array',
          },
          {
            id: "3",
            type: "suggestion",
            severity: "low",
            line: 8,
            column: 1,
            message: "Consider using const assertion for better type inference",
            rule: "prefer-const-assertion",
          },
        ],
        metrics: {
          complexity: 7,
          maintainability: 85,
          testCoverage: 78,
          duplicateLines: 3,
          linesOfCode: 156,
        },
        overallScore: 82,
        reviewedAt: new Date(),
      },
    ])
    setSelectedReview(reviews[0])
  }, [])

  const analyzeCode = async () => {
    setIsAnalyzing(true)
    // Simulate analysis
    await new Promise((resolve) => setTimeout(resolve, 2000))
    setIsAnalyzing(false)
  }

  const getIssueIcon = (type: string) => {
    switch (type) {
      case "error":
        return <AlertTriangle className="h-4 w-4 text-red-500" />
      case "warning":
        return <AlertTriangle className="h-4 w-4 text-yellow-500" />
      case "info":
        return <Info className="h-4 w-4 text-blue-500" />
      case "suggestion":
        return <Zap className="h-4 w-4 text-purple-500" />
      default:
        return <Info className="h-4 w-4" />
    }
  }

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "high":
        return "destructive"
      case "medium":
        return "secondary"
      case "low":
        return "outline"
      default:
        return "outline"
    }
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Code className="h-5 w-5" />
            Automated Code Review
          </CardTitle>
          <CardDescription>AI-powered code quality assessment and suggestions</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex gap-4 mb-6">
            <Button onClick={analyzeCode} disabled={isAnalyzing}>
              {isAnalyzing ? "Analyzing..." : "Analyze Code"}
            </Button>
            <div className="flex gap-2">
              {reviews.map((review) => (
                <Button
                  key={review.id}
                  variant={selectedReview?.id === review.id ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedReview(review)}
                >
                  {review.fileName}
                </Button>
              ))}
            </div>
          </div>

          {selectedReview && (
            <Tabs defaultValue="issues" className="w-full">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="issues">Issues</TabsTrigger>
                <TabsTrigger value="metrics">Metrics</TabsTrigger>
                <TabsTrigger value="summary">Summary</TabsTrigger>
              </TabsList>

              <TabsContent value="issues" className="space-y-4">
                <div className="space-y-3">
                  {selectedReview.issues.map((issue) => (
                    <Card key={issue.id} className="p-4">
                      <div className="flex items-start gap-3">
                        {getIssueIcon(issue.type)}
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <span className="font-medium">{issue.message}</span>
                            <Badge variant={getSeverityColor(issue.severity) as any}>{issue.severity}</Badge>
                          </div>
                          <div className="text-sm text-muted-foreground mb-2">
                            Line {issue.line}, Column {issue.column} • Rule: {issue.rule}
                          </div>
                          {issue.suggestion && (
                            <div className="bg-muted p-3 rounded-lg">
                              <p className="text-sm">
                                <strong>Suggestion:</strong> {issue.suggestion}
                              </p>
                            </div>
                          )}
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="metrics" className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <Card className="p-4">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-blue-600">{selectedReview.metrics.complexity}</div>
                      <div className="text-sm text-muted-foreground">Complexity Score</div>
                    </div>
                  </Card>
                  <Card className="p-4">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-green-600">{selectedReview.metrics.maintainability}%</div>
                      <div className="text-sm text-muted-foreground">Maintainability</div>
                    </div>
                  </Card>
                  <Card className="p-4">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-purple-600">{selectedReview.metrics.testCoverage}%</div>
                      <div className="text-sm text-muted-foreground">Test Coverage</div>
                    </div>
                  </Card>
                  <Card className="p-4">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-orange-600">{selectedReview.metrics.linesOfCode}</div>
                      <div className="text-sm text-muted-foreground">Lines of Code</div>
                    </div>
                  </Card>
                </div>
              </TabsContent>

              <TabsContent value="summary" className="space-y-4">
                <Card className="p-6">
                  <div className="text-center mb-6">
                    <div className="text-4xl font-bold text-primary mb-2">{selectedReview.overallScore}/100</div>
                    <div className="text-lg text-muted-foreground">Overall Code Quality</div>
                  </div>

                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span>Issues Found</span>
                      <Badge variant="outline">{selectedReview.issues.length}</Badge>
                    </div>
                    <div className="flex justify-between items-center">
                      <span>High Severity</span>
                      <Badge variant="destructive">
                        {selectedReview.issues.filter((i) => i.severity === "high").length}
                      </Badge>
                    </div>
                    <div className="flex justify-between items-center">
                      <span>Medium Severity</span>
                      <Badge variant="secondary">
                        {selectedReview.issues.filter((i) => i.severity === "medium").length}
                      </Badge>
                    </div>
                    <div className="flex justify-between items-center">
                      <span>Reviewed At</span>
                      <span className="text-sm text-muted-foreground">
                        {selectedReview.reviewedAt.toLocaleString()}
                      </span>
                    </div>
                  </div>
                </Card>
              </TabsContent>
            </Tabs>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
