"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Star, Users } from "lucide-react"

interface PeerAssessment {
  id: string
  assignmentId: string
  reviewerId: string
  revieweeId: string
  criteria: AssessmentCriteria[]
  feedback: string
  overallScore: number
  status: "pending" | "completed" | "disputed"
  submittedAt?: Date
}

interface AssessmentCriteria {
  id: string
  name: string
  description: string
  score: number
  maxScore: number
  feedback: string
}

export function PeerAssessmentSystem() {
  const [assessments, setAssessments] = useState<PeerAssessment[]>([])
  const [currentAssessment, setCurrentAssessment] = useState<PeerAssessment | null>(null)
  const [feedback, setFeedback] = useState("")

  useEffect(() => {
    // Mock data
    setAssessments([
      {
        id: "1",
        assignmentId: "react-project",
        reviewerId: "user1",
        revieweeId: "user2",
        criteria: [
          {
            id: "1",
            name: "Code Quality",
            description: "Clean, readable code",
            score: 8,
            maxScore: 10,
            feedback: "Good structure",
          },
          {
            id: "2",
            name: "Functionality",
            description: "Features work as expected",
            score: 9,
            maxScore: 10,
            feedback: "All features working",
          },
        ],
        feedback: "Great work overall!",
        overallScore: 8.5,
        status: "completed",
        submittedAt: new Date(),
      },
    ])
  }, [])

  const submitAssessment = (assessment: PeerAssessment) => {
    setAssessments((prev) => [...prev, { ...assessment, status: "completed", submittedAt: new Date() }])
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Users className="h-5 w-5" />
            Peer Assessment System
          </CardTitle>
          <CardDescription>Collaborative evaluation and feedback from peers</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4">
            {assessments.map((assessment) => (
              <Card key={assessment.id} className="p-4">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h4 className="font-semibold">Assignment: {assessment.assignmentId}</h4>
                    <p className="text-sm text-muted-foreground">
                      Reviewer: {assessment.reviewerId} → Reviewee: {assessment.revieweeId}
                    </p>
                  </div>
                  <Badge variant={assessment.status === "completed" ? "default" : "secondary"}>
                    {assessment.status}
                  </Badge>
                </div>

                <div className="space-y-2 mb-3">
                  {assessment.criteria.map((criterion) => (
                    <div key={criterion.id} className="flex justify-between items-center">
                      <span className="text-sm">{criterion.name}</span>
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-medium">
                          {criterion.score}/{criterion.maxScore}
                        </span>
                        <div className="flex">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              className={`h-4 w-4 ${
                                i < (criterion.score / criterion.maxScore) * 5
                                  ? "fill-yellow-400 text-yellow-400"
                                  : "text-gray-300"
                              }`}
                            />
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="bg-muted p-3 rounded-lg">
                  <p className="text-sm">{assessment.feedback}</p>
                </div>

                <div className="flex justify-between items-center mt-3">
                  <span className="text-sm font-medium">Overall Score: {assessment.overallScore}/10</span>
                  {assessment.submittedAt && (
                    <span className="text-xs text-muted-foreground">
                      Submitted: {assessment.submittedAt.toLocaleDateString()}
                    </span>
                  )}
                </div>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
