"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { BookOpen, Clock, Users, Star, Plus } from "lucide-react"

interface CurriculumTemplate {
  id: string
  title: string
  description: string
  category: string
  difficulty: "beginner" | "intermediate" | "advanced"
  duration: number // in weeks
  totalLessons: number
  estimatedHours: number
  prerequisites: string[]
  learningOutcomes: string[]
  modules: Module[]
  rating: number
  enrollments: number
  lastUpdated: string
  author: string
  tags: string[]
  isPublic: boolean
  customizable: boolean
}

interface Module {
  id: string
  title: string
  description: string
  lessons: Lesson[]
  duration: number
  order: number
}

interface Lesson {
  id: string
  title: string
  type: "video" | "article" | "quiz" | "exercise" | "project"
  duration: number
  difficulty: number
  order: number
}

export function CurriculumTemplates() {
  const [templates, setTemplates] = useState<CurriculumTemplate[]>([
    {
      id: "1",
      title: "Full-Stack Web Developer",
      description: "Complete path from beginner to full-stack developer with modern technologies",
      category: "Web Development",
      difficulty: "beginner",
      duration: 24,
      totalLessons: 120,
      estimatedHours: 240,
      prerequisites: ["Basic computer skills"],
      learningOutcomes: [
        "Build responsive web applications",
        "Master frontend and backend development",
        "Deploy applications to production",
        "Work with databases and APIs",
      ],
      modules: [
        {
          id: "m1",
          title: "HTML & CSS Fundamentals",
          description: "Learn the building blocks of web development",
          duration: 3,
          order: 1,
          lessons: [
            { id: "l1", title: "HTML Basics", type: "video", duration: 45, difficulty: 1, order: 1 },
            { id: "l2", title: "CSS Styling", type: "video", duration: 60, difficulty: 1, order: 2 },
            { id: "l3", title: "Responsive Design", type: "exercise", duration: 90, difficulty: 2, order: 3 },
          ],
        },
        {
          id: "m2",
          title: "JavaScript Programming",
          description: "Master JavaScript fundamentals and ES6+ features",
          duration: 6,
          order: 2,
          lessons: [
            { id: "l4", title: "Variables and Functions", type: "video", duration: 50, difficulty: 1, order: 1 },
            { id: "l5", title: "DOM Manipulation", type: "exercise", duration: 75, difficulty: 2, order: 2 },
            { id: "l6", title: "Async Programming", type: "video", duration: 80, difficulty: 3, order: 3 },
          ],
        },
      ],
      rating: 4.8,
      enrollments: 15420,
      lastUpdated: "2024-01-15",
      author: "Tech Academy",
      tags: ["JavaScript", "React", "Node.js", "Full Stack"],
      isPublic: true,
      customizable: true,
    },
    {
      id: "2",
      title: "Data Science with Python",
      description: "Learn data analysis, machine learning, and visualization with Python",
      category: "Data Science",
      difficulty: "intermediate",
      duration: 16,
      totalLessons: 80,
      estimatedHours: 160,
      prerequisites: ["Basic Python", "Statistics fundamentals"],
      learningOutcomes: [
        "Analyze data with pandas and numpy",
        "Create visualizations with matplotlib",
        "Build machine learning models",
        "Work with real-world datasets",
      ],
      modules: [
        {
          id: "m3",
          title: "Data Analysis with Pandas",
          description: "Master data manipulation and analysis",
          duration: 4,
          order: 1,
          lessons: [
            { id: "l7", title: "Pandas Basics", type: "video", duration: 60, difficulty: 2, order: 1 },
            { id: "l8", title: "Data Cleaning", type: "exercise", duration: 90, difficulty: 3, order: 2 },
          ],
        },
      ],
      rating: 4.6,
      enrollments: 8930,
      lastUpdated: "2024-01-10",
      author: "Data Institute",
      tags: ["Python", "Data Science", "Machine Learning", "Analytics"],
      isPublic: true,
      customizable: true,
    },
    {
      id: "3",
      title: "Mobile App Development",
      description: "Build native mobile apps for iOS and Android using React Native",
      category: "Mobile Development",
      difficulty: "intermediate",
      duration: 12,
      totalLessons: 60,
      estimatedHours: 120,
      prerequisites: ["JavaScript", "React basics"],
      learningOutcomes: [
        "Build cross-platform mobile apps",
        "Implement navigation and state management",
        "Integrate with device APIs",
        "Publish apps to app stores",
      ],
      modules: [
        {
          id: "m4",
          title: "React Native Fundamentals",
          description: "Learn the basics of React Native development",
          duration: 4,
          order: 1,
          lessons: [
            { id: "l9", title: "Setup and Components", type: "video", duration: 45, difficulty: 2, order: 1 },
            { id: "l10", title: "Navigation", type: "exercise", duration: 60, difficulty: 2, order: 2 },
          ],
        },
      ],
      rating: 4.7,
      enrollments: 6750,
      lastUpdated: "2024-01-08",
      author: "Mobile Masters",
      tags: ["React Native", "Mobile", "iOS", "Android"],
      isPublic: true,
      customizable: true,
    },
  ])

  const [selectedCategory, setSelectedCategory] = useState<string>("all")
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>("all")
  const [isCreateTemplateOpen, setIsCreateTemplateOpen] = useState(false)
  const [selectedTemplate, setSelectedTemplate] = useState<CurriculumTemplate | null>(null)

  const [newTemplate, setNewTemplate] = useState({
    title: "",
    description: "",
    category: "",
    difficulty: "beginner" as const,
    duration: 12,
    prerequisites: [""],
    learningOutcomes: [""],
  })

  const categories = ["Web Development", "Data Science", "Mobile Development", "DevOps", "AI/ML", "Cybersecurity"]
  const difficulties = ["beginner", "intermediate", "advanced"]

  const getDifficultyColor = (difficulty: string): string => {
    switch (difficulty) {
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

  const filteredTemplates = templates.filter((template) => {
    const matchesCategory = selectedCategory === "all" || template.category === selectedCategory
    const matchesDifficulty = selectedDifficulty === "all" || template.difficulty === selectedDifficulty
    return matchesCategory && matchesDifficulty
  })

  const handleCreateTemplate = () => {
    if (newTemplate.title && newTemplate.description) {
      const template: CurriculumTemplate = {
        id: Date.now().toString(),
        title: newTemplate.title,
        description: newTemplate.description,
        category: newTemplate.category,
        difficulty: newTemplate.difficulty,
        duration: newTemplate.duration,
        totalLessons: 0,
        estimatedHours: newTemplate.duration * 10,
        prerequisites: newTemplate.prerequisites.filter((p) => p.trim() !== ""),
        learningOutcomes: newTemplate.learningOutcomes.filter((o) => o.trim() !== ""),
        modules: [],
        rating: 0,
        enrollments: 0,
        lastUpdated: new Date().toISOString().split("T")[0],
        author: "You",
        tags: [],
        isPublic: false,
        customizable: true,
      }

      setTemplates([...templates, template])
      setNewTemplate({
        title: "",
        description: "",
        category: "",
        difficulty: "beginner",
        duration: 12,
        prerequisites: [""],
        learningOutcomes: [""],
      })
      setIsCreateTemplateOpen(false)
    }
  }

  const addPrerequisite = () => {
    setNewTemplate({
      ...newTemplate,
      prerequisites: [...newTemplate.prerequisites, ""],
    })
  }

  const updatePrerequisite = (index: number, value: string) => {
    const updated = [...newTemplate.prerequisites]
    updated[index] = value
    setNewTemplate({ ...newTemplate, prerequisites: updated })
  }

  const addLearningOutcome = () => {
    setNewTemplate({
      ...newTemplate,
      learningOutcomes: [...newTemplate.learningOutcomes, ""],
    })
  }

  const updateLearningOutcome = (index: number, value: string) => {
    const updated = [...newTemplate.learningOutcomes]
    updated[index] = value
    setNewTemplate({ ...newTemplate, learningOutcomes: updated })
  }

  const duplicateTemplate = (template: CurriculumTemplate) => {
    const duplicated = {
      ...template,
      id: Date.now().toString(),
      title: `${template.title} (Copy)`,
      author: "You",
      isPublic: false,
      enrollments: 0,
      lastUpdated: new Date().toISOString().split("T")[0],
    }
    setTemplates([...templates, duplicated])
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Curriculum Templates</h2>
          <p className="text-muted-foreground">Pre-built learning tracks for different roles and skills</p>
        </div>
        <Dialog open={isCreateTemplateOpen} onOpenChange={setIsCreateTemplateOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Create Template
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Create Curriculum Template</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 max-h-96 overflow-y-auto">
              <div>
                <Label htmlFor="template-title">Title</Label>
                <Input
                  id="template-title"
                  value={newTemplate.title}
                  onChange={(e) => setNewTemplate({ ...newTemplate, title: e.target.value })}
                  placeholder="Enter template title"
                />
              </div>

              <div>
                <Label htmlFor="template-description">Description</Label>
                <Textarea
                  id="template-description"
                  value={newTemplate.description}
                  onChange={(e) => setNewTemplate({ ...newTemplate, description: e.target.value })}
                  placeholder="Describe the curriculum"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Category</Label>
                  <Select
                    value={newTemplate.category}
                    onValueChange={(value) => setNewTemplate({ ...newTemplate, category: value })}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent>
                      {categories.map((category) => (
                        <SelectItem key={category} value={category}>
                          {category}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label>Difficulty</Label>
                  <Select
                    value={newTemplate.difficulty}
                    onValueChange={(value: any) => setNewTemplate({ ...newTemplate, difficulty: value })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {difficulties.map((difficulty) => (
                        <SelectItem key={difficulty} value={difficulty}>
                          {difficulty}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div>
                <Label htmlFor="duration">Duration (weeks)</Label>
                <Input
                  id="duration"
                  type="number"
                  value={newTemplate.duration}
                  onChange={(e) => setNewTemplate({ ...newTemplate, duration: Number.parseInt(e.target.value) || 12 })}
                  min="1"
                  max="52"
                />
              </div>

              <div>
                <Label>Prerequisites</Label>
                <div className="space-y-2 mt-2">
                  {newTemplate.prerequisites.map((prereq, index) => (
                    <Input
                      key={index}
                      value={prereq}
                      onChange={(e) => updatePrerequisite(index, e.target.value)}
                      placeholder="Enter prerequisite"
                    />
                  ))}
                  <Button type="button" variant="outline" size="sm" onClick={addPrerequisite}>
                    <Plus className="h-4 w-4 mr-2" />
                    Add Prerequisite
                  </Button>
                </div>
              </div>

              <div>
                <Label>Learning Outcomes</Label>
                <div className="space-y-2 mt-2">
                  {newTemplate.learningOutcomes.map((outcome, index) => (
                    <Input
                      key={index}
                      value={outcome}
                      onChange={(e) => updateLearningOutcome(index, e.target.value)}
                      placeholder="Enter learning outcome"
                    />
                  ))}
                  <Button type="button" variant="outline" size="sm" onClick={addLearningOutcome}>
                    <Plus className="h-4 w-4 mr-2" />
                    Add Outcome
                  </Button>
                </div>
              </div>

              <Button onClick={handleCreateTemplate} className="w-full">
                Create Template
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <Tabs defaultValue="browse" className="space-y-4">
        <TabsList>
          <TabsTrigger value="browse">Browse Templates</TabsTrigger>
          <TabsTrigger value="my-templates">My Templates</TabsTrigger>
          <TabsTrigger value="popular">Popular</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
        </TabsList>

        <TabsContent value="browse" className="space-y-4">
          {/* Filters */}
          <div className="flex items-center gap-4">
            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="All Categories" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                {categories.map((category) => (
                  <SelectItem key={category} value={category}>
                    {category}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={selectedDifficulty} onValueChange={setSelectedDifficulty}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="All Difficulties" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Difficulties</SelectItem>
                {difficulties.map((difficulty) => (
                  <SelectItem key={difficulty} value={difficulty}>
                    {difficulty}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Templates Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {filteredTemplates.map((template) => (
              <Card key={template.id} className="hover:shadow-md transition-shadow">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-lg">{template.title}</CardTitle>
                      <p className="text-sm text-muted-foreground mt-1">{template.description}</p>
                    </div>
                    <div className="flex items-center gap-1">
                      <Star className="h-4 w-4 text-yellow-500 fill-current" />
                      <span className="text-sm font-medium">{template.rating}</span>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center gap-4 text-sm">
                    <Badge className={getDifficultyColor(template.difficulty)}>{template.difficulty}</Badge>
                    <Badge variant="outline">{template.category}</Badge>
                    <span className="flex items-center gap-1">
                      <Clock className="h-4 w-4" />
                      {template.duration} weeks
                    </span>
                    <span className="flex items-center gap-1">
                      <BookOpen className="h-4 w-4" />
                      {template.totalLessons} lessons
                    </span>
                  </div>

                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Users className="h-4 w-4" />
                      {template.enrollments.toLocaleString()} enrolled
                    </span>
                    <span>Updated {template.lastUpdated}</span>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {template.tags.map((tag) => (
                      <Badge key={tag} variant="secondary" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>

                  <div className="flex items-center gap-2 pt-2">
                    <Button>Use Template</Button>
                    <Button variant="outline" onClick={() => duplicateTemplate(template)}>
                      Duplicate
                    </Button>
                    <Button variant="ghost" size="icon" onClick={() => setSelectedTemplate(template)}>
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="h-4 w-4"
                      >
                        <circle cx="12" cy="12" r="1" />
                        <circle cx="19" cy="12" r="1" />
                        <circle cx="5" cy="12" r="1" />
                      </svg>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="my-templates">
          <div className="p-8 text-center">
            <h3 className="text-lg font-medium">Your Custom Templates</h3>
            <p className="text-muted-foreground mt-2">
              Create your own curriculum templates or customize existing ones
            </p>
            <Button className="mt-4" onClick={() => setIsCreateTemplateOpen(true)}>
              <Plus className="h-4 w-4 mr-2" />
              Create New Template
            </Button>
          </div>
        </TabsContent>

        <TabsContent value="popular">
          <div className="p-8 text-center">
            <h3 className="text-lg font-medium">Popular Templates</h3>
            <p className="text-muted-foreground mt-2">Discover trending curriculum templates used by other educators</p>
          </div>
        </TabsContent>

        <TabsContent value="analytics">
          <div className="p-8 text-center">
            <h3 className="text-lg font-medium">Template Analytics</h3>
            <p className="text-muted-foreground mt-2">
              Track the performance and adoption of your curriculum templates
            </p>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
