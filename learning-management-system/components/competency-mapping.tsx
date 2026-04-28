"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Brain, Star } from "lucide-react"

interface Competency {
  id: string
  name: string
  description: string
  category: string
  level: number
  maxLevel: number
  progress: number
  skills: Skill[]
  prerequisites: string[]
  assessments: Assessment[]
  lastUpdated: Date
}

interface Skill {
  id: string
  name: string
  proficiency: number
  maxProficiency: number
  evidences: Evidence[]
}

interface Evidence {
  id: string
  type: "project" | "quiz" | "assignment" | "certification"
  title: string
  score: number
  date: Date
}

interface Assessment {
  id: string
  name: string
  type: "self" | "peer" | "instructor" | "automated"
  score: number
  date: Date
}

export function CompetencyMapping() {
  const [competencies, setCompetencies] = useState<Competency[]>([])
  const [selectedCompetency, setSelectedCompetency] = useState<Competency | null>(null)
  const [viewMode, setViewMode] = useState<"grid" | "tree">("grid")

  useEffect(() => {
    // Mock data
    setCompetencies([
      {
        id: "1",
        name: "React Development",
        description: "Proficiency in building React applications",
        category: "Frontend Development",
        level: 3,
        maxLevel: 5,
        progress: 75,
        skills: [
          {
            id: "1",
            name: "Component Design",
            proficiency: 4,
            maxProficiency: 5,
            evidences: [
              { id: "1", type: "project", title: "E-commerce App", score: 85, date: new Date("2024-01-15") },
              { id: "2", type: "quiz", title: "Component Quiz", score: 90, date: new Date("2024-01-10") },
            ],
          },
          {
            id: "2",
            name: "State Management",
            proficiency: 3,
            maxProficiency: 5,
            evidences: [
              { id: "3", type: "assignment", title: "Redux Implementation", score: 78, date: new Date("2024-01-20") },
            ],
          },
          {
            id: "3",
            name: "Testing",
            proficiency: 2,
            maxProficiency: 5,
            evidences: [
              { id: "4", type: "quiz", title: "Testing Fundamentals", score: 65, date: new Date("2024-01-25") },
            ],
          },
        ],
        prerequisites: [],
        assessments: [
          { id: "1", name: "Self Assessment", type: "self", score: 75, date: new Date("2024-01-30") },
          { id: "2", name: "Instructor Review", type: "instructor", score: 80, date: new Date("2024-01-28") },
        ],
        lastUpdated: new Date("2024-01-30"),
      },
      {
        id: "2",
        name: "JavaScript Fundamentals",
        description: "Core JavaScript programming skills",
        category: "Programming Languages",
        level: 4,
        maxLevel: 5,
        progress: 85,
        skills: [
          {
            id: "4",
            name: "ES6+ Features",
            proficiency: 4,
            maxProficiency: 5,
            evidences: [
              {
                id: "5",
                type: "certification",
                title: "JavaScript Certification",
                score: 92,
                date: new Date("2024-01-05"),
              },
            ],
          },
          {
            id: "5",
            name: "Async Programming",
            proficiency: 4,
            maxProficiency: 5,
            evidences: [
              { id: "6", type: "project", title: "API Integration", score: 88, date: new Date("2024-01-12") },
            ],
          },
        ],
        prerequisites: [],
        assessments: [
          { id: "3", name: "Automated Assessment", type: "automated", score: 85, date: new Date("2024-01-15") },
        ],
        lastUpdated: new Date("2024-01-15"),
      },
    ])
    setSelectedCompetency(competencies[0])
  }, [])

  const getLevelColor = (level: number, maxLevel: number) => {
    const percentage = (level / maxLevel) * 100
    if (percentage >= 80) return "text-green-600"
    if (percentage >= 60) return "text-blue-600"
    if (percentage >= 40) return "text-yellow-600"
    return "text-red-600"
  }

  const getLevelBadge = (level: number, maxLevel: number) => {
    const percentage = (level / maxLevel) * 100
    if (percentage >= 80) return "Expert"
    if (percentage >= 60) return "Advanced"
    if (percentage >= 40) return "Intermediate"
    return "Beginner"
  }

  const getEvidenceIcon = (type: string) => {
    switch (type) {
      case "project":
        return "🚀"
      case "quiz":
        return "📝"
      case "assignment":
        return "📋"
      case "certification":
        return "🏆"
      default:
        return "📄"
    }
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Brain className="h-5 w-5" />
            Competency Mapping
          </CardTitle>
          <CardDescription>Track skill development across multiple dimensions</CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="overview" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="details">Details</TabsTrigger>
              <TabsTrigger value="progress">Progress</TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="space-y-4">
              <div className="grid gap-4">
                {competencies.map((competency) => (
                  <Card
                    key={competency.id}
                    className={`p-4 cursor-pointer transition-colors ${
                      selectedCompetency?.id === competency.id ? "border-primary" : ""
                    }`}
                    onClick={() => setSelectedCompetency(competency)}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <div>
                        <h4 className="font-semibold">{competency.name}</h4>
                        <p className="text-sm text-muted-foreground">{competency.category}</p>
                      </div>
                      <div className="text-right">
                        <Badge variant="outline">{getLevelBadge(competency.level, competency.maxLevel)}</Badge>
                        <div className={`text-lg font-bold ${getLevelColor(competency.level, competency.maxLevel)}`}>
                          Level {competency.level}/{competency.maxLevel}
                        </div>
                      </div>
                    </div>

                    <p className="text-sm text-muted-foreground mb-3">{competency.description}</p>

                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Progress</span>
                        <span>{competency.progress}%</span>
                      </div>
                      <Progress value={competency.progress} className="h-2" />
                    </div>

                    <div className="flex justify-between items-center mt-3">
                      <div className="flex gap-2">
                        {competency.skills.slice(0, 3).map((skill) => (
                          <Badge key={skill.id} variant="secondary" className="text-xs">
                            {skill.name}
                          </Badge>
                        ))}
                        {competency.skills.length > 3 && (
                          <Badge variant="outline" className="text-xs">
                            +{competency.skills.length - 3} more
                          </Badge>
                        )}
                      </div>
                      <span className="text-xs text-muted-foreground">
                        Updated {competency.lastUpdated.toLocaleDateString()}
                      </span>
                    </div>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="details" className="space-y-4">
              {selectedCompetency && (
                <div className="space-y-6">
                  <Card className="p-4">
                    <h3 className="text-lg font-semibold mb-4">{selectedCompetency.name}</h3>

                    <div className="space-y-4">
                      <h4 className="font-medium">Skills Breakdown</h4>
                      {selectedCompetency.skills.map((skill) => (
                        <Card key={skill.id} className="p-3">
                          <div className="flex justify-between items-center mb-2">
                            <span className="font-medium">{skill.name}</span>
                            <div className="flex items-center gap-2">
                              {[...Array(skill.maxProficiency)].map((_, i) => (
                                <Star
                                  key={i}
                                  className={`h-4 w-4 ${
                                    i < skill.proficiency ? "fill-yellow-400 text-yellow-400" : "text-gray-300"
                                  }`}
                                />
                              ))}
                            </div>
                          </div>

                          <div className="space-y-2">
                            <h5 className="text-sm font-medium">Evidence:</h5>
                            {skill.evidences.map((evidence) => (
                              <div key={evidence.id} className="flex items-center justify-between text-sm">
                                <div className="flex items-center gap-2">
                                  <span>{getEvidenceIcon(evidence.type)}</span>
                                  <span>{evidence.title}</span>
                                </div>
                                <div className="flex items-center gap-2">
                                  <Badge variant="outline">{evidence.score}%</Badge>
                                  <span className="text-muted-foreground">{evidence.date.toLocaleDateString()}</span>
                                </div>
                              </div>
                            ))}
                          </div>
                        </Card>
                      ))}
                    </div>
                  </Card>
                </div>
              )}
            </TabsContent>

            <TabsContent value="progress" className="space-y-4">
              <div className="grid gap-4">
                <Card className="p-4">
                  <h3 className="text-lg font-semibold mb-4">Overall Progress</h3>
                  <div className="space-y-4">
                    {competencies.map((competency) => (
                      <div key={competency.id} className="space-y-2">
                        <div className="flex justify-between">
                          <span className="text-sm font-medium">{competency.name}</span>
                          <span className="text-sm text-muted-foreground">{competency.progress}%</span>
                        </div>
                        <Progress value={competency.progress} className="h-2" />
                      </div>
                    ))}
                  </div>
                </Card>

                <Card className="p-4">
                  <h3 className="text-lg font-semibold mb-4">Recent Assessments</h3>
                  <div className="space-y-3">
                    {competencies
                      .flatMap((c) => c.assessments)
                      .map((assessment) => (
                        <div key={assessment.id} className="flex justify-between items-center">
                          <div>
                            <span className="font-medium">{assessment.name}</span>
                            <Badge variant="outline" className="ml-2">
                              {assessment.type}
                            </Badge>
                          </div>
                          <div className="text-right">
                            <div className="font-medium">{assessment.score}%</div>
                            <div className="text-sm text-muted-foreground">{assessment.date.toLocaleDateString()}</div>
                          </div>
                        </div>
                      ))}
                  </div>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  )
}
