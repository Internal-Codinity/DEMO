"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Textarea } from "@/components/ui/textarea"
import { CheckSquare, Square, FileText, Award } from "lucide-react"

interface RubricCriterion {
  id: string
  name: string
  description: string
  levels: RubricLevel[]
  weight: number
  selectedLevel?: string
  feedback?: string
}

interface RubricLevel {
  id: string
  name: string
  description: string
  points: number
}

interface Rubric {
  id: string
  name: string
  description: string
  criteria: RubricCriterion[]
  totalPoints: number
}

export function RubricBasedGrading() {
  const [rubrics, setRubrics] = useState<Rubric[]>([
    {
      id: "1",
      name: "React Project Rubric",
      description: "Assessment criteria for React development projects",
      totalPoints: 100,
      criteria: [
        {
          id: "1",
          name: "Code Quality",
          description: "Clean, readable, and well-structured code",
          weight: 30,
          levels: [
            { id: "1", name: "Excellent", description: "Exceptional code quality", points: 30 },
            { id: "2", name: "Good", description: "Good code quality", points: 24 },
            { id: "3", name: "Satisfactory", description: "Adequate code quality", points: 18 },
            { id: "4", name: "Needs Improvement", description: "Poor code quality", points: 12 },
          ],
        },
        {
          id: "2",
          name: "Functionality",
          description: "Features work as expected and meet requirements",
          weight: 40,
          levels: [
            { id: "1", name: "Excellent", description: "All features working perfectly", points: 40 },
            { id: "2", name: "Good", description: "Most features working", points: 32 },
            { id: "3", name: "Satisfactory", description: "Basic features working", points: 24 },
            { id: "4", name: "Needs Improvement", description: "Many features not working", points: 16 },
          ],
        },
        {
          id: "3",
          name: "Documentation",
          description: "Clear documentation and comments",
          weight: 30,
          levels: [
            { id: "1", name: "Excellent", description: "Comprehensive documentation", points: 30 },
            { id: "2", name: "Good", description: "Good documentation", points: 24 },
            { id: "3", name: "Satisfactory", description: "Basic documentation", points: 18 },
            { id: "4", name: "Needs Improvement", description: "Poor documentation", points: 12 },
          ],
        },
      ],
    },
  ])

  const [selectedRubric, setSelectedRubric] = useState<Rubric | null>(rubrics[0])
  const [grading, setGrading] = useState<Record<string, { levelId: string; feedback: string }>>({})

  const selectLevel = (criterionId: string, levelId: string) => {
    setGrading((prev) => ({
      ...prev,
      [criterionId]: { ...prev[criterionId], levelId },
    }))
  }

  const updateFeedback = (criterionId: string, feedback: string) => {
    setGrading((prev) => ({
      ...prev,
      [criterionId]: { ...prev[criterionId], feedback },
    }))
  }

  const calculateTotalScore = () => {
    if (!selectedRubric) return 0
    return selectedRubric.criteria.reduce((total, criterion) => {
      const selected = grading[criterion.id]
      if (selected) {
        const level = criterion.levels.find((l) => l.id === selected.levelId)
        return total + (level?.points || 0)
      }
      return total
    }, 0)
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileText className="h-5 w-5" />
            Rubric-Based Grading
          </CardTitle>
          <CardDescription>Structured assessment using detailed rubrics</CardDescription>
        </CardHeader>
        <CardContent>
          {selectedRubric && (
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold mb-2">{selectedRubric.name}</h3>
                <p className="text-muted-foreground mb-4">{selectedRubric.description}</p>
                <div className="flex items-center gap-4">
                  <Badge variant="outline">Total Points: {selectedRubric.totalPoints}</Badge>
                  <Badge variant="secondary">Current Score: {calculateTotalScore()}</Badge>
                </div>
              </div>

              <div className="space-y-6">
                {selectedRubric.criteria.map((criterion) => (
                  <Card key={criterion.id} className="p-4">
                    <div className="mb-4">
                      <h4 className="font-semibold flex items-center gap-2">
                        {criterion.name}
                        <Badge variant="outline">{criterion.weight} pts</Badge>
                      </h4>
                      <p className="text-sm text-muted-foreground">{criterion.description}</p>
                    </div>

                    <div className="grid gap-3 mb-4">
                      {criterion.levels.map((level) => (
                        <div
                          key={level.id}
                          className={`p-3 border rounded-lg cursor-pointer transition-colors ${
                            grading[criterion.id]?.levelId === level.id
                              ? "border-primary bg-primary/5"
                              : "border-border hover:border-primary/50"
                          }`}
                          onClick={() => selectLevel(criterion.id, level.id)}
                        >
                          <div className="flex items-center justify-between mb-2">
                            <div className="flex items-center gap-2">
                              {grading[criterion.id]?.levelId === level.id ? (
                                <CheckSquare className="h-4 w-4 text-primary" />
                              ) : (
                                <Square className="h-4 w-4" />
                              )}
                              <span className="font-medium">{level.name}</span>
                            </div>
                            <Badge variant="secondary">{level.points} pts</Badge>
                          </div>
                          <p className="text-sm text-muted-foreground">{level.description}</p>
                        </div>
                      ))}
                    </div>

                    <Textarea
                      placeholder="Additional feedback for this criterion..."
                      value={grading[criterion.id]?.feedback || ""}
                      onChange={(e) => updateFeedback(criterion.id, e.target.value)}
                      className="mt-3"
                    />
                  </Card>
                ))}
              </div>

              <Card className="p-4 bg-primary/5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Award className="h-5 w-5 text-primary" />
                    <span className="font-semibold">Final Score</span>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-primary">
                      {calculateTotalScore()}/{selectedRubric.totalPoints}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {((calculateTotalScore() / selectedRubric.totalPoints) * 100).toFixed(1)}%
                    </div>
                  </div>
                </div>
              </Card>

              <Button className="w-full">Submit Grade</Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
