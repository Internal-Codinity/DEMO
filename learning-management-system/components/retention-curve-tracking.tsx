"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from "recharts"
import { Brain, TrendingDown, RefreshCw, AlertTriangle } from "lucide-react"

interface RetentionData {
  topicId: string
  topicName: string
  initialScore: number
  retentionCurve: RetentionPoint[]
  forgettingRate: number
  halfLife: number
  lastReview: Date
  nextReview: Date
  reviewCount: number
  difficulty: number
}

interface RetentionPoint {
  daysAfterLearning: number
  retentionPercentage: number
  confidence: number
}

interface ReviewSession {
  id: string
  topicId: string
  date: Date
  scoreBefore: number
  scoreAfter: number
  timeSpent: number
  reviewType: "active" | "passive" | "test"
}

export function RetentionCurveTracking() {
  const [retentionData, setRetentionData] = useState<RetentionData[]>([])
  const [selectedTopic, setSelectedTopic] = useState<RetentionData | null>(null)
  const [reviewSessions, setReviewSessions] = useState<ReviewSession[]>([])
  const [showPredictions, setShowPredictions] = useState(true)

  useEffect(() => {
    // Mock data
    setRetentionData([
      {
        topicId: "react-hooks",
        topicName: "React Hooks",
        initialScore: 85,
        retentionCurve: [
          { daysAfterLearning: 0, retentionPercentage: 100, confidence: 95 },
          { daysAfterLearning: 1, retentionPercentage: 75, confidence: 90 },
          { daysAfterLearning: 3, retentionPercentage: 65, confidence: 85 },
          { daysAfterLearning: 7, retentionPercentage: 55, confidence: 80 },
          { daysAfterLearning: 14, retentionPercentage: 45, confidence: 75 },
          { daysAfterLearning: 30, retentionPercentage: 35, confidence: 70 },
          { daysAfterLearning: 60, retentionPercentage: 25, confidence: 65 },
        ],
        forgettingRate: 0.15,
        halfLife: 12,
        lastReview: new Date("2024-01-20"),
        nextReview: new Date("2024-01-27"),
        reviewCount: 3,
        difficulty: 4,
      },
      {
        topicId: "javascript-es6",
        topicName: "JavaScript ES6",
        initialScore: 92,
        retentionCurve: [
          { daysAfterLearning: 0, retentionPercentage: 100, confidence: 95 },
          { daysAfterLearning: 1, retentionPercentage: 85, confidence: 92 },
          { daysAfterLearning: 3, retentionPercentage: 78, confidence: 88 },
          { daysAfterLearning: 7, retentionPercentage: 70, confidence: 85 },
          { daysAfterLearning: 14, retentionPercentage: 62, confidence: 80 },
          { daysAfterLearning: 30, retentionPercentage: 55, confidence: 75 },
          { daysAfterLearning: 60, retentionPercentage: 48, confidence: 70 },
        ],
        forgettingRate: 0.12,
        halfLife: 18,
        lastReview: new Date("2024-01-18"),
        nextReview: new Date("2024-01-25"),
        reviewCount: 2,
        difficulty: 3,
      },
    ])

    setReviewSessions([
      {
        id: "1",
        topicId: "react-hooks",
        date: new Date("2024-01-20"),
        scoreBefore: 45,
        scoreAfter: 75,
        timeSpent: 25,
        reviewType: "active",
      },
      {
        id: "2",
        topicId: "javascript-es6",
        date: new Date("2024-01-18"),
        scoreBefore: 62,
        scoreAfter: 85,
        timeSpent: 20,
        reviewType: "test",
      },
    ])

    if (retentionData.length > 0) {
      setSelectedTopic(retentionData[0])
    }
  }, [])

  const getRetentionColor = (percentage: number) => {
    if (percentage >= 70) return "text-green-600"
    if (percentage >= 50) return "text-yellow-600"
    return "text-red-600"
  }

  const getUrgencyLevel = (topic: RetentionData) => {
    const daysSinceReview = Math.floor((Date.now() - topic.lastReview.getTime()) / (1000 * 60 * 60 * 24))
    const currentRetention = getCurrentRetention(topic, daysSinceReview)

    if (currentRetention < 30) return "critical"
    if (currentRetention < 50) return "high"
    if (currentRetention < 70) return "medium"
    return "low"
  }

  const getCurrentRetention = (topic: RetentionData, daysAfterLearning: number) => {
    // Simple exponential decay model
    return topic.initialScore * Math.exp(-topic.forgettingRate * daysAfterLearning)
  }

  const scheduleReview = (topicId: string) => {
    setRetentionData((prev) =>
      prev.map((topic) => {
        if (topic.topicId === topicId) {
          const nextReview = new Date()
          nextReview.setDate(nextReview.getDate() + Math.ceil(topic.halfLife * 0.8))
          return { ...topic, nextReview }
        }
        return topic
      }),
    )
  }

  const getUrgencyColor = (urgency: string) => {
    switch (urgency) {
      case "critical":
        return "bg-red-100 text-red-800 border-red-200"
      case "high":
        return "bg-orange-100 text-orange-800 border-orange-200"
      case "medium":
        return "bg-yellow-100 text-yellow-800 border-yellow-200"
      case "low":
        return "bg-green-100 text-green-800 border-green-200"
      default:
        return "bg-gray-100 text-gray-800 border-gray-200"
    }
  }

  const averageRetention =
    retentionData.length > 0
      ? retentionData.reduce((sum, topic) => {
          const daysSinceReview = Math.floor((Date.now() - topic.lastReview.getTime()) / (1000 * 60 * 60 * 24))
          return sum + getCurrentRetention(topic, daysSinceReview)
        }, 0) / retentionData.length
      : 0

  const topicsNeedingReview = retentionData.filter((topic) => {
    const daysSinceReview = Math.floor((Date.now() - topic.lastReview.getTime()) / (1000 * 60 * 60 * 24))
    return getCurrentRetention(topic, daysSinceReview) < 50
  })

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Brain className="h-5 w-5" />
            Retention Curve Tracking
          </CardTitle>
          <CardDescription>Monitor knowledge retention over time</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
            <Card className="p-4 text-center">
              <TrendingDown className="h-8 w-8 text-blue-500 mx-auto mb-2" />
              <div className="text-2xl font-bold text-blue-600">{Math.round(averageRetention)}%</div>
              <div className="text-sm text-gray-600">Avg Retention</div>
            </Card>
            <Card className="p-4 text-center">
              <AlertTriangle className="h-8 w-8 text-red-500 mx-auto mb-2" />
              <div className="text-2xl font-bold text-red-600">{topicsNeedingReview.length}</div>
              <div className="text-sm text-gray-600">Need Review</div>
            </Card>
            <Card className="p-4 text-center">
              <RefreshCw className="h-8 w-8 text-green-500 mx-auto mb-2" />
              <div className="text-2xl font-bold text-green-600">{reviewSessions.length}</div>
              <div className="text-sm text-gray-600">Reviews This Week</div>
            </Card>
            <Card className="p-4 text-center">
              <Brain className="h-8 w-8 text-purple-500 mx-auto mb-2" />
              <div className="text-2xl font-bold text-purple-600">
                {retentionData.length > 0
                  ? Math.round(retentionData.reduce((sum, t) => sum + t.halfLife, 0) / retentionData.length)
                  : 0}
              </div>
              <div className="text-sm text-gray-600">Avg Half-Life (days)</div>
            </Card>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Topics List */}
            <Card className="p-4">
              <h3 className="text-lg font-semibold mb-4">Knowledge Topics</h3>
              <div className="space-y-3 max-h-96 overflow-y-auto">
                {retentionData.map((topic) => {
                  const daysSinceReview = Math.floor((Date.now() - topic.lastReview.getTime()) / (1000 * 60 * 60 * 24))
                  const currentRetention = getCurrentRetention(topic, daysSinceReview)
                  const urgency = getUrgencyLevel(topic)

                  return (
                    <div
                      key={topic.topicId}
                      className={`p-3 border rounded-lg cursor-pointer transition-colors ${
                        selectedTopic?.topicId === topic.topicId ? "border-primary bg-primary/5" : "hover:bg-gray-50"
                      }`}
                      onClick={() => setSelectedTopic(topic)}
                    >
                      <div className="flex justify-between items-start mb-2">
                        <h4 className="font-medium">{topic.topicName}</h4>
                        <Badge className={getUrgencyColor(urgency)}>{urgency}</Badge>
                      </div>

                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span>Current Retention:</span>
                          <span className={getRetentionColor(currentRetention)}>{Math.round(currentRetention)}%</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div
                            className={`h-2 rounded-full ${
                              currentRetention >= 70
                                ? "bg-green-500"
                                : currentRetention >= 50
                                  ? "bg-yellow-500"
                                  : "bg-red-500"
                            }`}
                            style={{ width: `${Math.max(currentRetention, 5)}%` }}
                          />
                        </div>
                        <div className="flex justify-between text-xs text-gray-500">
                          <span>Last review: {topic.lastReview.toLocaleDateString()}</span>
                          <span>Reviews: {topic.reviewCount}</span>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </Card>

            {/* Retention Curve */}
            <div className="lg:col-span-2">
              {selectedTopic && (
                <Card className="p-4">
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="text-lg font-semibold">{selectedTopic.topicName} - Retention Curve</h3>
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline" onClick={() => setShowPredictions(!showPredictions)}>
                        {showPredictions ? "Hide" : "Show"} Predictions
                      </Button>
                      <Button size="sm" onClick={() => scheduleReview(selectedTopic.topicId)}>
                        Schedule Review
                      </Button>
                    </div>
                  </div>

                  <ResponsiveContainer width="100%" height={300}>
                    <AreaChart data={selectedTopic.retentionCurve}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="daysAfterLearning" />
                      <YAxis domain={[0, 100]} />
                      <Tooltip
                        formatter={(value, name) => [
                          `${Math.round(value as number)}%`,
                          name === "retentionPercentage" ? "Retention" : "Confidence",
                        ]}
                      />
                      <Area
                        type="monotone"
                        dataKey="retentionPercentage"
                        stroke="#3B82F6"
                        fill="#3B82F6"
                        fillOpacity={0.3}
                        name="Retention"
                      />
                    </AreaChart>
                  </ResponsiveContainer>

                  <div className="grid grid-cols-2 gap-4 mt-4">
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span className="text-sm">Initial Score:</span>
                        <span className="text-sm font-medium">{selectedTopic.initialScore}%</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm">Forgetting Rate:</span>
                        <span className="text-sm font-medium">{selectedTopic.forgettingRate}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm">Half-Life:</span>
                        <span className="text-sm font-medium">{selectedTopic.halfLife} days</span>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span className="text-sm">Review Count:</span>
                        <span className="text-sm font-medium">{selectedTopic.reviewCount}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm">Difficulty:</span>
                        <span className="text-sm font-medium">
                          {"★".repeat(selectedTopic.difficulty)}
                          {"☆".repeat(5 - selectedTopic.difficulty)}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm">Next Review:</span>
                        <span className="text-sm font-medium">{selectedTopic.nextReview.toLocaleDateString()}</span>
                      </div>
                    </div>
                  </div>
                </Card>
              )}

              {/* Review History */}
              <Card className="p-4 mt-4">
                <h3 className="text-lg font-semibold mb-4">Review History</h3>
                <div className="space-y-3">
                  {reviewSessions
                    .filter((session) => !selectedTopic || session.topicId === selectedTopic.topicId)
                    .map((session) => (
                      <div key={session.id} className="p-3 border rounded-lg">
                        <div className="flex justify-between items-center">
                          <div>
                            <div className="font-medium">{session.reviewType} Review</div>
                            <div className="text-sm text-gray-600">
                              {session.date.toLocaleDateString()} • {session.timeSpent} minutes
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="text-sm">
                              {session.scoreBefore}% → {session.scoreAfter}%
                            </div>
                            <div className="text-xs text-green-600">+{session.scoreAfter - session.scoreBefore}%</div>
                          </div>
                        </div>
                      </div>
                    ))}
                </div>
              </Card>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
