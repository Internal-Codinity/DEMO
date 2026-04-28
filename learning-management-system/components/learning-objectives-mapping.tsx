"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Plus, X, Search, Trash2 } from "lucide-react"

interface LearningObjective {
  id: string
  title: string
  description: string
  category: string
  level: "beginner" | "intermediate" | "advanced"
  tags: string[]
  contentMappings: ContentMapping[]
  assessmentMappings: AssessmentMapping[]
}

interface ContentMapping {
  id: string
  contentId: string
  contentTitle: string
  contentType: string
  relevanceScore: number
}

interface AssessmentMapping {
  id: string
  assessmentId: string
  assessmentTitle: string
  assessmentType: string
  weight: number
}

export function LearningObjectivesMapping() {
  const [objectives, setObjectives] = useState<LearningObjective[]>([
    {
      id: "1",
      title: "Understand JavaScript Closures",
      description: "Comprehend how closures work in JavaScript and their practical applications",
      category: "Programming",
      level: "intermediate",
      tags: ["JavaScript", "Functions", "Scope"],
      contentMappings: [
        {
          id: "c1",
          contentId: "content1",
          contentTitle: "JavaScript Closures Explained",
          contentType: "video",
          relevanceScore: 5,
        },
        {
          id: "c2",
          contentId: "content2",
          contentTitle: "Practical Applications of Closures",
          contentType: "article",
          relevanceScore: 4,
        },
        {
          id: "c3",
          contentId: "content3",
          contentTitle: "Common Closure Patterns",
          contentType: "interactive",
          relevanceScore: 4,
        },
      ],
      assessmentMappings: [
        { id: "a1", assessmentId: "assessment1", assessmentTitle: "Closure Quiz", assessmentType: "quiz", weight: 30 },
        {
          id: "a2",
          assessmentId: "assessment2",
          assessmentTitle: "Closure Coding Challenge",
          assessmentType: "coding",
          weight: 70,
        },
      ],
    },
    {
      id: "2",
      title: "Apply CSS Grid Layout",
      description: "Create responsive layouts using CSS Grid",
      category: "Web Design",
      level: "intermediate",
      tags: ["CSS", "Layout", "Responsive Design"],
      contentMappings: [
        {
          id: "c4",
          contentId: "content4",
          contentTitle: "CSS Grid Fundamentals",
          contentType: "video",
          relevanceScore: 5,
        },
        {
          id: "c5",
          contentId: "content5",
          contentTitle: "Building Complex Layouts",
          contentType: "tutorial",
          relevanceScore: 5,
        },
      ],
      assessmentMappings: [
        {
          id: "a3",
          assessmentId: "assessment3",
          assessmentTitle: "Grid Layout Quiz",
          assessmentType: "quiz",
          weight: 20,
        },
        {
          id: "a4",
          assessmentId: "assessment4",
          assessmentTitle: "Portfolio Layout Project",
          assessmentType: "project",
          weight: 80,
        },
      ],
    },
  ])

  const [searchTerm, setSearchTerm] = useState("")
  const [selectedObjective, setSelectedObjective] = useState<LearningObjective | null>(null)
  const [isAddObjectiveOpen, setIsAddObjectiveOpen] = useState(false)
  const [isAddContentOpen, setIsAddContentOpen] = useState(false)
  const [isAddAssessmentOpen, setIsAddAssessmentOpen] = useState(false)

  const [newObjective, setNewObjective] = useState({
    title: "",
    description: "",
    category: "",
    level: "beginner" as const,
    tags: [""],
  })

  const [newContent, setNewContent] = useState({
    contentTitle: "",
    contentType: "video",
    relevanceScore: 5,
  })

  const [newAssessment, setNewAssessment] = useState({
    assessmentTitle: "",
    assessmentType: "quiz",
    weight: 50,
  })

  const filteredObjectives = objectives.filter(
    (obj) =>
      obj.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      obj.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      obj.tags.some((tag) => tag.toLowerCase().includes(searchTerm.toLowerCase())),
  )

  const handleAddObjective = () => {
    if (newObjective.title && newObjective.description) {
      const objective: LearningObjective = {
        id: Date.now().toString(),
        title: newObjective.title,
        description: newObjective.description,
        category: newObjective.category,
        level: newObjective.level,
        tags: newObjective.tags.filter((tag) => tag.trim() !== ""),
        contentMappings: [],
        assessmentMappings: [],
      }

      setObjectives([...objectives, objective])
      setNewObjective({
        title: "",
        description: "",
        category: "",
        level: "beginner",
        tags: [""],
      })
      setIsAddObjectiveOpen(false)
    }
  }

  const handleAddContent = () => {
    if (selectedObjective && newContent.contentTitle) {
      const content: ContentMapping = {
        id: Date.now().toString(),
        contentId: Date.now().toString(),
        contentTitle: newContent.contentTitle,
        contentType: newContent.contentType,
        relevanceScore: newContent.relevanceScore,
      }

      const updatedObjectives = objectives.map((obj) => {
        if (obj.id === selectedObjective.id) {
          return {
            ...obj,
            contentMappings: [...obj.contentMappings, content],
          }
        }
        return obj
      })

      setObjectives(updatedObjectives)
      setSelectedObjective({
        ...selectedObjective,
        contentMappings: [...selectedObjective.contentMappings, content],
      })
      setNewContent({
        contentTitle: "",
        contentType: "video",
        relevanceScore: 5,
      })
      setIsAddContentOpen(false)
    }
  }

  const handleAddAssessment = () => {
    if (selectedObjective && newAssessment.assessmentTitle) {
      const assessment: AssessmentMapping = {
        id: Date.now().toString(),
        assessmentId: Date.now().toString(),
        assessmentTitle: newAssessment.assessmentTitle,
        assessmentType: newAssessment.assessmentType,
        weight: newAssessment.weight,
      }

      const updatedObjectives = objectives.map((obj) => {
        if (obj.id === selectedObjective.id) {
          return {
            ...obj,
            assessmentMappings: [...obj.assessmentMappings, assessment],
          }
        }
        return obj
      })

      setObjectives(updatedObjectives)
      setSelectedObjective({
        ...selectedObjective,
        assessmentMappings: [...selectedObjective.assessmentMappings, assessment],
      })
      setNewAssessment({
        assessmentTitle: "",
        assessmentType: "quiz",
        weight: 50,
      })
      setIsAddAssessmentOpen(false)
    }
  }

  const addTag = () => {
    setNewObjective({
      ...newObjective,
      tags: [...newObjective.tags, ""],
    })
  }

  const updateTag = (index: number, value: string) => {
    const updatedTags = [...newObjective.tags]
    updatedTags[index] = value
    setNewObjective({ ...newObjective, tags: updatedTags })
  }

  const removeTag = (index: number) => {
    const updatedTags = [...newObjective.tags]
    updatedTags.splice(index, 1)
    setNewObjective({ ...newObjective, tags: updatedTags })
  }

  const removeContentMapping = (contentId: string) => {
    if (!selectedObjective) return

    const updatedMappings = selectedObjective.contentMappings.filter((mapping) => mapping.id !== contentId)

    const updatedObjectives = objectives.map((obj) => {
      if (obj.id === selectedObjective.id) {
        return {
          ...obj,
          contentMappings: updatedMappings,
        }
      }
      return obj
    })

    setObjectives(updatedObjectives)
    setSelectedObjective({
      ...selectedObjective,
      contentMappings: updatedMappings,
    })
  }

  const removeAssessmentMapping = (assessmentId: string) => {
    if (!selectedObjective) return

    const updatedMappings = selectedObjective.assessmentMappings.filter((mapping) => mapping.id !== assessmentId)

    const updatedObjectives = objectives.map((obj) => {
      if (obj.id === selectedObjective.id) {
        return {
          ...obj,
          assessmentMappings: updatedMappings,
        }
      }
      return obj
    })

    setObjectives(updatedObjectives)
    setSelectedObjective({
      ...selectedObjective,
      assessmentMappings: updatedMappings,
    })
  }

  const getLevelBadgeColor = (level: string) => {
    switch (level) {
      case "beginner":
        return "bg-green-500"
      case "intermediate":
        return "bg-yellow-500"
      case "advanced":
        return "bg-red-500"
      default:
        return "bg-gray-500"
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Learning Objectives</h2>
          <p className="text-muted-foreground">Map content and assessments to specific learning outcomes</p>
        </div>
        <Dialog open={isAddObjectiveOpen} onOpenChange={setIsAddObjectiveOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Add Objective
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Create Learning Objective</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 max-h-96 overflow-y-auto">
              <div>
                <Label htmlFor="objective-title">Title</Label>
                <Input
                  id="objective-title"
                  value={newObjective.title}
                  onChange={(e) => setNewObjective({ ...newObjective, title: e.target.value })}
                  placeholder="Enter objective title"
                />
              </div>

              <div>
                <Label htmlFor="objective-description">Description</Label>
                <Input
                  id="objective-description"
                  value={newObjective.description}
                  onChange={(e) => setNewObjective({ ...newObjective, description: e.target.value })}
                  placeholder="Describe the learning objective"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Category</Label>
                  <Input
                    value={newObjective.category}
                    onChange={(e) => setNewObjective({ ...newObjective, category: e.target.value })}
                    placeholder="Enter category"
                  />
                </div>

                <div>
                  <Label>Level</Label>
                  <Select
                    value={newObjective.level}
                    onValueChange={(value: any) => setNewObjective({ ...newObjective, level: value })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="beginner">Beginner</SelectItem>
                      <SelectItem value="intermediate">Intermediate</SelectItem>
                      <SelectItem value="advanced">Advanced</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div>
                <Label>Tags</Label>
                <div className="space-y-2 mt-2">
                  {newObjective.tags.map((tag, index) => (
                    <div key={index} className="flex items-center gap-2">
                      <Input value={tag} onChange={(e) => updateTag(index, e.target.value)} placeholder="Enter tag" />
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        onClick={() => removeTag(index)}
                        disabled={newObjective.tags.length === 1}
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    </div>
                  ))}
                  <Button type="button" variant="outline" size="sm" onClick={addTag}>
                    <Plus className="h-4 w-4 mr-2" />
                    Add Tag
                  </Button>
                </div>
              </div>

              <Button onClick={handleAddObjective} className="w-full">
                Create Objective
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="flex items-center space-x-2">
        <div className="relative flex-1">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search objectives..."
            className="pl-8"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredObjectives.map((objective) => (
          <Card
            key={objective.id}
            className="hover:shadow-md transition-shadow cursor-pointer"
            onClick={() => setSelectedObjective(objective)}
          >
            <CardHeader>
              <div className="flex items-start justify-between">
                <CardTitle className="text-lg">{objective.title}</CardTitle>
                <Badge className={getLevelBadgeColor(objective.level)}>{objective.level}</Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm text-muted-foreground">{objective.description}</p>

              <div className="flex flex-wrap gap-2">
                {objective.tags.map((tag, index) => (
                  <Badge key={index} variant="secondary" className="text-xs">
                    {tag}
                  </Badge>
                ))}
              </div>

              <div className="flex items-center justify-between text-sm">
                <span>{objective.contentMappings.length} content items</span>
                <span>{objective.assessmentMappings.length} assessments</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {selectedObjective && (
        <Card>
          <CardHeader>
            <div className="flex items-start justify-between">
              <div>
                <CardTitle>{selectedObjective.title}</CardTitle>
                <p className="text-sm text-muted-foreground mt-1">{selectedObjective.description}</p>
              </div>
              <div className="flex items-center gap-2">
                <Badge className={getLevelBadgeColor(selectedObjective.level)}>{selectedObjective.level}</Badge>
                <Badge variant="outline">{selectedObjective.category}</Badge>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="content" className="space-y-4">
              <TabsList>
                <TabsTrigger value="content">Content Mappings</TabsTrigger>
                <TabsTrigger value="assessments">Assessment Mappings</TabsTrigger>
              </TabsList>

              <TabsContent value="content" className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-medium">Content Mapped to This Objective</h3>
                  <Dialog open={isAddContentOpen} onOpenChange={setIsAddContentOpen}>
                    <DialogTrigger asChild>
                      <Button size="sm">
                        <Plus className="h-4 w-4 mr-2" />
                        Add Content
                      </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Map Content to Objective</DialogTitle>
                      </DialogHeader>
                      <div className="space-y-4">
                        <div>
                          <Label>Content Title</Label>
                          <Input
                            value={newContent.contentTitle}
                            onChange={(e) => setNewContent({ ...newContent, contentTitle: e.target.value })}
                            placeholder="Enter content title"
                          />
                        </div>

                        <div>
                          <Label>Content Type</Label>
                          <Select
                            value={newContent.contentType}
                            onValueChange={(value) => setNewContent({ ...newContent, contentType: value })}
                          >
                            <SelectTrigger>
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="video">Video</SelectItem>
                              <SelectItem value="article">Article</SelectItem>
                              <SelectItem value="tutorial">Tutorial</SelectItem>
                              <SelectItem value="interactive">Interactive</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>

                        <div>
                          <Label>Relevance Score (1-5)</Label>
                          <Select
                            value={newContent.relevanceScore.toString()}
                            onValueChange={(value) =>
                              setNewContent({ ...newContent, relevanceScore: Number.parseInt(value) })
                            }
                          >
                            <SelectTrigger>
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="1">1 - Slightly Relevant</SelectItem>
                              <SelectItem value="2">2 - Somewhat Relevant</SelectItem>
                              <SelectItem value="3">3 - Relevant</SelectItem>
                              <SelectItem value="4">4 - Very Relevant</SelectItem>
                              <SelectItem value="5">5 - Essential</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>

                        <Button onClick={handleAddContent} className="w-full">
                          Add Content Mapping
                        </Button>
                      </div>
                    </DialogContent>
                  </Dialog>
                </div>

                {selectedObjective.contentMappings.length > 0 ? (
                  <div className="rounded-md border">
                    <div className="grid grid-cols-12 p-4 font-medium border-b">
                      <div className="col-span-6">Content</div>
                      <div className="col-span-3 text-center">Type</div>
                      <div className="col-span-2 text-center">Relevance</div>
                      <div className="col-span-1"></div>
                    </div>
                    {selectedObjective.contentMappings.map((content) => (
                      <div key={content.id} className="grid grid-cols-12 p-4 border-b last:border-0 items-center">
                        <div className="col-span-6 font-medium">{content.contentTitle}</div>
                        <div className="col-span-3 text-center capitalize">{content.contentType}</div>
                        <div className="col-span-2 text-center">
                          <div className="flex items-center justify-center">
                            {Array.from({ length: 5 }).map((_, i) => (
                              <div
                                key={i}
                                className={`w-2 h-2 rounded-full mx-0.5 ${
                                  i < content.relevanceScore ? "bg-primary" : "bg-muted"
                                }`}
                              />
                            ))}
                          </div>
                        </div>
                        <div className="col-span-1 flex justify-end">
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={(e) => {
                              e.stopPropagation()
                              removeContentMapping(content.id)
                            }}
                          >
                            <Trash2 className="h-4 w-4 text-muted-foreground" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center p-8 border rounded-md">
                    <p className="text-muted-foreground">No content mapped to this objective yet</p>
                    <Button variant="outline" className="mt-4" onClick={() => setIsAddContentOpen(true)}>
                      <Plus className="h-4 w-4 mr-2" />
                      Add First Content
                    </Button>
                  </div>
                )}
              </TabsContent>

              <TabsContent value="assessments" className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-medium">Assessments for This Objective</h3>
                  <Dialog open={isAddAssessmentOpen} onOpenChange={setIsAddAssessmentOpen}>
                    <DialogTrigger asChild>
                      <Button size="sm">
                        <Plus className="h-4 w-4 mr-2" />
                        Add Assessment
                      </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Map Assessment to Objective</DialogTitle>
                      </DialogHeader>
                      <div className="space-y-4">
                        <div>
                          <Label>Assessment Title</Label>
                          <Input
                            value={newAssessment.assessmentTitle}
                            onChange={(e) => setNewAssessment({ ...newAssessment, assessmentTitle: e.target.value })}
                            placeholder="Enter assessment title"
                          />
                        </div>

                        <div>
                          <Label>Assessment Type</Label>
                          <Select
                            value={newAssessment.assessmentType}
                            onValueChange={(value) => setNewAssessment({ ...newAssessment, assessmentType: value })}
                          >
                            <SelectTrigger>
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="quiz">Quiz</SelectItem>
                              <SelectItem value="coding">Coding Challenge</SelectItem>
                              <SelectItem value="project">Project</SelectItem>
                              <SelectItem value="essay">Essay</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>

                        <div>
                          <Label>Weight (%)</Label>
                          <Input
                            type="number"
                            min="0"
                            max="100"
                            value={newAssessment.weight}
                            onChange={(e) =>
                              setNewAssessment({ ...newAssessment, weight: Number.parseInt(e.target.value) || 0 })
                            }
                            placeholder="Enter weight percentage"
                          />
                        </div>

                        <Button onClick={handleAddAssessment} className="w-full">
                          Add Assessment Mapping
                        </Button>
                      </div>
                    </DialogContent>
                  </Dialog>
                </div>

                {selectedObjective.assessmentMappings.length > 0 ? (
                  <div className="rounded-md border">
                    <div className="grid grid-cols-12 p-4 font-medium border-b">
                      <div className="col-span-6">Assessment</div>
                      <div className="col-span-3 text-center">Type</div>
                      <div className="col-span-2 text-center">Weight</div>
                      <div className="col-span-1"></div>
                    </div>
                    {selectedObjective.assessmentMappings.map((assessment) => (
                      <div key={assessment.id} className="grid grid-cols-12 p-4 border-b last:border-0 items-center">
                        <div className="col-span-6 font-medium">{assessment.assessmentTitle}</div>
                        <div className="col-span-3 text-center capitalize">{assessment.assessmentType}</div>
                        <div className="col-span-2 text-center">{assessment.weight}%</div>
                        <div className="col-span-1 flex justify-end">
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={(e) => {
                              e.stopPropagation()
                              removeAssessmentMapping(assessment.id)
                            }}
                          >
                            <Trash2 className="h-4 w-4 text-muted-foreground" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center p-8 border rounded-md">
                    <p className="text-muted-foreground">No assessments mapped to this objective yet</p>
                    <Button variant="outline" className="mt-4" onClick={() => setIsAddAssessmentOpen(true)}>
                      <Plus className="h-4 w-4 mr-2" />
                      Add First Assessment
                    </Button>
                  </div>
                )}
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
