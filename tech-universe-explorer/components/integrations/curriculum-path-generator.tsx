"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Slider } from "@/components/ui/slider"
import { Clock, BookOpen, Target, Star, ExternalLink, Play, CheckCircle } from "lucide-react"
import type { Node } from "@/lib/types"

interface CurriculumPathGeneratorProps {
  nodes: Node[]
}

interface Resource {
  id: string
  title: string
  type: "article" | "video" | "course" | "book" | "tutorial" | "documentation" | "project"
  url: string
  duration: number // in minutes
  difficulty: "beginner" | "intermediate" | "advanced"
  provider?: string
  free: boolean
  rating: number // 1-5
  description: string
}

interface Module {
  id: string
  title: string
  description: string
  duration: number // in hours
  topics: string[]
  resources: Resource[]
  skills: string[]
  prerequisites: string[]
}

interface LearningPath {
  id: string
  title: string
  description: string
  level: "beginner" | "intermediate" | "advanced" | "all-levels"
  duration: number // in hours
  technologies: string[]
  modules: Module[]
  outcomes: string[]
}

export function CurriculumPathGenerator({ nodes }: CurriculumPathGeneratorProps) {
  const [selectedTech, setSelectedTech] = useState<string[]>([])
  const [selectedLevel, setSelectedLevel] = useState<string>("beginner")
  const [timeCommitment, setTimeCommitment] = useState<number>(10) // hours per week
  const [includeProjects, setIncludeProjects] = useState<boolean>(true)
  const [includeAssessments, setIncludeAssessments] = useState<boolean>(true)
  const [generatedPath, setGeneratedPath] = useState<LearningPath | null>(null)
  const [activeModule, setActiveModule] = useState<string>("")
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")

  // Filter nodes to get technologies
  const techNodes = nodes.filter(
    (node) => node.type === "tech" || node.type === "language" || node.type === "framework" || node.type === "tool",
  )

  // Generate a learning path based on selected options
  const generatePath = () => {
    if (selectedTech.length === 0) return

    // Find the selected tech nodes
    const selectedNodes = techNodes.filter((node) => selectedTech.includes(node.id))

    // Generate a title based on selected technologies
    const pathTitle =
      selectedTech.length === 1
        ? `Complete ${selectedNodes[0]?.label} Development Path`
        : `${selectedNodes.map((n) => n.label).join(" & ")} Stack Development`

    // Generate modules based on selected technologies
    const modules: Module[] = []
    let totalDuration = 0

    // Add fundamentals module if beginner
    if (selectedLevel === "beginner") {
      const fundamentalsModule: Module = {
        id: "module-fundamentals",
        title: "Programming Fundamentals",
        description: "Learn the core concepts of programming that apply across all languages and frameworks.",
        duration: 20,
        topics: [
          "Variables & Data Types",
          "Control Flow",
          "Functions",
          "Data Structures",
          "Algorithms",
          "Problem Solving",
        ],
        skills: ["Logical Thinking", "Problem Decomposition", "Debugging", "Code Organization"],
        prerequisites: [],
        resources: [
          {
            id: "resource-1",
            title: "Introduction to Programming",
            type: "course",
            url: "#",
            duration: 480,
            difficulty: "beginner",
            provider: "Codecademy",
            free: true,
            rating: 4.7,
            description: "A comprehensive introduction to programming concepts and problem-solving.",
          },
          {
            id: "resource-2",
            title: "Data Structures and Algorithms",
            type: "video",
            url: "#",
            duration: 120,
            difficulty: "beginner",
            provider: "YouTube",
            free: true,
            rating: 4.5,
            description: "Visual explanations of fundamental data structures and algorithms.",
          },
        ],
      }

      modules.push(fundamentalsModule)
      totalDuration += fundamentalsModule.duration
    }

    // Generate technology-specific modules
    selectedNodes.forEach((node, index) => {
      const isLanguage = node.type === "language"
      const isFramework = node.type === "framework"

      // Determine module duration based on complexity and level
      const complexityFactor = node.attributes?.learning_curve ? node.attributes.learning_curve / 5 : 1
      let moduleDuration = Math.round(isLanguage ? 40 : isFramework ? 30 : 20)
      moduleDuration = Math.round(moduleDuration * complexityFactor)

      if (selectedLevel === "intermediate") moduleDuration = Math.round(moduleDuration * 0.8)
      if (selectedLevel === "advanced") moduleDuration = Math.round(moduleDuration * 0.6)

      // Create the main module for this technology
      const mainModule: Module = {
        id: `module-${node.id}`,
        title: `${node.label} ${isLanguage ? "Fundamentals" : isFramework ? "Framework" : "Essentials"}`,
        description: node.description || `Learn the core concepts and features of ${node.label}.`,
        duration: moduleDuration,
        topics: generateTopics(node),
        skills: generateSkills(node),
        prerequisites: index > 0 ? [selectedNodes[index - 1].label] : [],
        resources: generateResources(node, "main"),
      }

      modules.push(mainModule)
      totalDuration += mainModule.duration

      // Add project module if includeProjects is true
      if (includeProjects) {
        const projectModule: Module = {
          id: `module-${node.id}-project`,
          title: `${node.label} Project`,
          description: `Apply your ${node.label} skills by building a real-world project.`,
          duration: Math.round(moduleDuration * 0.5),
          topics: ["Project Planning", "Implementation", "Testing", "Deployment"],
          skills: ["Problem Solving", "Code Organization", "Debugging", "Documentation"],
          prerequisites: [node.label],
          resources: [
            {
              id: `resource-project-${node.id}`,
              title: `Build a ${generateProjectTitle(node)}`,
              type: "project",
              url: "#",
              duration: moduleDuration * 30,
              difficulty: selectedLevel as "beginner" | "intermediate" | "advanced",
              free: true,
              rating: 4.9,
              description: `A comprehensive project to apply your ${node.label} skills in a real-world scenario.`,
            },
          ],
        }

        modules.push(projectModule)
        totalDuration += projectModule.duration
      }
    })

    // Create the learning path
    const learningPath: LearningPath = {
      id: `path-${Date.now()}`,
      title: pathTitle,
      description: `A comprehensive learning path for ${selectedLevel} developers to master ${selectedNodes.map((n) => n.label).join(", ")}.`,
      level: selectedLevel as "beginner" | "intermediate" | "advanced" | "all-levels",
      duration: totalDuration,
      technologies: selectedNodes.map((n) => n.label),
      modules: modules,
      outcomes: generateOutcomes(selectedNodes, selectedLevel),
    }

    setGeneratedPath(learningPath)
    if (modules.length > 0) {
      setActiveModule(modules[0].id)
    }
  }

  // Helper functions to generate content
  const generateTopics = (node: Node): string[] => {
    const baseTopics = [
      `${node.label} Introduction`,
      `${node.label} Syntax`,
      `${node.label} Core Concepts`,
      `Working with ${node.label}`,
    ]

    if (node.type === "language") {
      return [...baseTopics, "Variables & Data Types", "Control Structures", "Functions", "Error Handling"]
    } else if (node.type === "framework") {
      return [...baseTopics, "Component Architecture", "State Management", "Routing", "API Integration"]
    } else {
      return [...baseTopics, "Configuration", "Best Practices", "Common Use Cases", "Troubleshooting"]
    }
  }

  const generateSkills = (node: Node): string[] => {
    const baseSkills = ["Problem Solving", "Debugging", "Code Organization"]

    if (node.type === "language") {
      return [...baseSkills, "Syntax Mastery", "Algorithm Implementation", "Data Manipulation"]
    } else if (node.type === "framework") {
      return [...baseSkills, "Component Design", "State Management", "UI Development"]
    } else {
      return [...baseSkills, "Tool Configuration", "Workflow Optimization", "Automation"]
    }
  }

  const generateResources = (node: Node, level: "main" | "advanced"): Resource[] => {
    return [
      {
        id: `resource-${node.id}-course-${level}`,
        title: level === "main" ? `${node.label} Fundamentals` : `Advanced ${node.label}`,
        type: "course",
        url: "#",
        duration: level === "main" ? 480 : 360,
        difficulty: level === "main" ? "beginner" : "advanced",
        provider: "Udemy",
        free: false,
        rating: 4.7,
        description: `A comprehensive ${level === "main" ? "introduction" : "deep dive"} to ${node.label}.`,
      },
      {
        id: `resource-${node.id}-docs-${level}`,
        title: `${node.label} Official Documentation`,
        type: "documentation",
        url: "#",
        duration: 120,
        difficulty: level === "main" ? "beginner" : "intermediate",
        free: true,
        rating: 4.5,
        description: `The official ${node.label} documentation with comprehensive guides and references.`,
      },
    ]
  }

  const generateProjectTitle = (node: Node): string => {
    if (node.type === "language") {
      if (node.label.includes("JavaScript") || node.label.includes("TypeScript")) {
        return "Interactive Web Application"
      } else if (node.label.includes("Python")) {
        return "Data Analysis Tool"
      } else if (node.label.includes("Java")) {
        return "Enterprise Application"
      } else {
        return "Software Application"
      }
    } else if (node.type === "framework") {
      if (node.label.includes("React")) {
        return "Single Page Application"
      } else if (node.label.includes("Angular")) {
        return "Enterprise Dashboard"
      } else if (node.label.includes("Vue")) {
        return "Interactive Web Application"
      } else if (node.label.includes("Node")) {
        return "RESTful API Service"
      } else {
        return "Web Application"
      }
    } else {
      return "Technical Solution"
    }
  }

  const generateOutcomes = (nodes: Node[], level: string): string[] => {
    const baseOutcomes = [
      `Proficiency in ${nodes.map((n) => n.label).join(", ")}`,
      "Ability to build real-world applications",
      "Problem-solving skills in software development",
    ]

    if (level === "beginner") {
      return [
        ...baseOutcomes,
        "Understanding of fundamental programming concepts",
        "Basic application development skills",
        "Foundation for further learning",
      ]
    } else if (level === "intermediate") {
      return [
        ...baseOutcomes,
        "Deeper understanding of software architecture",
        "Ability to implement complex features",
        "Practical experience with industry tools and practices",
      ]
    } else {
      return [
        ...baseOutcomes,
        "Mastery of advanced concepts and patterns",
        "Ability to architect complex systems",
        "Skills to lead technical implementations",
        "Knowledge to optimize for performance and scale",
      ]
    }
  }

  // Calculate estimated completion time
  const calculateCompletionTime = (path: LearningPath) => {
    const weeksToComplete = Math.ceil(path.duration / timeCommitment)
    return weeksToComplete
  }

  const toggleTechSelection = (techId: string) => {
    setSelectedTech((prev) => (prev.includes(techId) ? prev.filter((id) => id !== techId) : [...prev, techId]))
  }

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "beginner":
        return "bg-green-100 text-green-800"
      case "intermediate":
        return "bg-yellow-100 text-yellow-800"
      case "advanced":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "course":
        return <BookOpen className="h-4 w-4" />
      case "video":
        return <Play className="h-4 w-4" />
      case "project":
        return <Target className="h-4 w-4" />
      case "documentation":
        return <BookOpen className="h-4 w-4" />
      default:
        return <BookOpen className="h-4 w-4" />
    }
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Target className="h-5 w-5" />
            Curriculum Path Generator
          </CardTitle>
          <CardDescription>
            Generate personalized learning paths based on your technology choices and skill level
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Technology Selection */}
          <div>
            <h3 className="text-lg font-semibold mb-3">Select Technologies</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2">
              {techNodes.slice(0, 20).map((node) => (
                <div
                  key={node.id}
                  className={`p-3 border rounded-lg cursor-pointer transition-colors ${
                    selectedTech.includes(node.id)
                      ? "border-blue-500 bg-blue-50"
                      : "border-gray-200 hover:border-gray-300"
                  }`}
                  onClick={() => toggleTechSelection(node.id)}
                >
                  <div className="text-sm font-medium">{node.label}</div>
                  <div className="text-xs text-gray-500 capitalize">{node.type}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Configuration Options */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="text-sm font-medium mb-2 block">Skill Level</label>
              <Select value={selectedLevel} onValueChange={setSelectedLevel}>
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

            <div>
              <label className="text-sm font-medium mb-2 block">Time Commitment: {timeCommitment} hours/week</label>
              <Slider
                value={[timeCommitment]}
                onValueChange={(value) => setTimeCommitment(value[0])}
                max={40}
                min={5}
                step={5}
                className="w-full"
              />
            </div>
          </div>

          {/* Additional Options */}
          <div className="flex flex-wrap gap-4">
            <div className="flex items-center space-x-2">
              <Checkbox id="projects" checked={includeProjects} onCheckedChange={setIncludeProjects} />
              <label htmlFor="projects" className="text-sm">
                Include Projects
              </label>
            </div>
            <div className="flex items-center space-x-2">
              <Checkbox id="assessments" checked={includeAssessments} onCheckedChange={setIncludeAssessments} />
              <label htmlFor="assessments" className="text-sm">
                Include Assessments
              </label>
            </div>
          </div>

          {/* Generate Button */}
          <Button onClick={generatePath} disabled={selectedTech.length === 0} className="w-full">
            Generate Learning Path
          </Button>
        </CardContent>
      </Card>

      {/* Generated Path Display */}
      {generatedPath && (
        <Card>
          <CardHeader>
            <CardTitle>{generatedPath.title}</CardTitle>
            <CardDescription>{generatedPath.description}</CardDescription>
            <div className="flex flex-wrap gap-2 mt-2">
              <Badge variant="outline" className="flex items-center gap-1">
                <Clock className="h-3 w-3" />
                {generatedPath.duration} hours
              </Badge>
              <Badge variant="outline" className="flex items-center gap-1">
                <Target className="h-3 w-3" />
                {calculateCompletionTime(generatedPath)} weeks
              </Badge>
              <Badge variant="outline" className={getDifficultyColor(generatedPath.level)}>
                {generatedPath.level}
              </Badge>
            </div>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="modules" className="w-full">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="modules">Modules</TabsTrigger>
                <TabsTrigger value="outcomes">Outcomes</TabsTrigger>
                <TabsTrigger value="timeline">Timeline</TabsTrigger>
              </TabsList>

              <TabsContent value="modules" className="space-y-4">
                {generatedPath.modules.map((module, index) => (
                  <Card key={module.id} className="border-l-4 border-l-blue-500">
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <CardTitle className="text-lg">{module.title}</CardTitle>
                        <Badge variant="outline">{module.duration}h</Badge>
                      </div>
                      <CardDescription>{module.description}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {/* Topics */}
                        <div>
                          <h4 className="font-medium mb-2">Topics Covered</h4>
                          <div className="flex flex-wrap gap-1">
                            {module.topics.map((topic) => (
                              <Badge key={topic} variant="secondary" className="text-xs">
                                {topic}
                              </Badge>
                            ))}
                          </div>
                        </div>

                        {/* Skills */}
                        <div>
                          <h4 className="font-medium mb-2">Skills Developed</h4>
                          <div className="flex flex-wrap gap-1">
                            {module.skills.map((skill) => (
                              <Badge key={skill} variant="outline" className="text-xs">
                                {skill}
                              </Badge>
                            ))}
                          </div>
                        </div>

                        {/* Resources */}
                        <div>
                          <h4 className="font-medium mb-2">Learning Resources</h4>
                          <div className="space-y-2">
                            {module.resources.map((resource) => (
                              <div key={resource.id} className="flex items-center justify-between p-2 border rounded">
                                <div className="flex items-center gap-2">
                                  {getTypeIcon(resource.type)}
                                  <div>
                                    <div className="font-medium text-sm">{resource.title}</div>
                                    <div className="text-xs text-gray-500">
                                      {resource.provider} • {Math.round(resource.duration / 60)}h •
                                      <span className={`ml-1 px-1 rounded ${getDifficultyColor(resource.difficulty)}`}>
                                        {resource.difficulty}
                                      </span>
                                    </div>
                                  </div>
                                </div>
                                <div className="flex items-center gap-2">
                                  <div className="flex items-center gap-1">
                                    <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                                    <span className="text-xs">{resource.rating}</span>
                                  </div>
                                  {resource.free && (
                                    <Badge variant="secondary" className="text-xs">
                                      Free
                                    </Badge>
                                  )}
                                  <Button size="sm" variant="ghost">
                                    <ExternalLink className="h-3 w-3" />
                                  </Button>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </TabsContent>

              <TabsContent value="outcomes" className="space-y-4">
                <div className="grid gap-4">
                  {generatedPath.outcomes.map((outcome, index) => (
                    <div key={index} className="flex items-center gap-3 p-3 border rounded-lg">
                      <CheckCircle className="h-5 w-5 text-green-500" />
                      <span>{outcome}</span>
                    </div>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="timeline" className="space-y-4">
                <div className="space-y-4">
                  {generatedPath.modules.map((module, index) => {
                    const startWeek =
                      Math.floor(
                        generatedPath.modules.slice(0, index).reduce((acc, m) => acc + m.duration, 0) / timeCommitment,
                      ) + 1
                    const endWeek =
                      Math.floor(
                        generatedPath.modules.slice(0, index + 1).reduce((acc, m) => acc + m.duration, 0) /
                          timeCommitment,
                      ) + 1

                    return (
                      <div key={module.id} className="flex items-center gap-4 p-3 border rounded-lg">
                        <div className="text-sm font-medium min-w-[100px]">
                          Week {startWeek}
                          {endWeek > startWeek ? `-${endWeek}` : ""}
                        </div>
                        <div className="flex-1">
                          <div className="font-medium">{module.title}</div>
                          <div className="text-sm text-gray-500">{module.duration} hours</div>
                        </div>
                        <Progress value={((index + 1) / generatedPath.modules.length) * 100} className="w-20" />
                      </div>
                    )
                  })}
                </div>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
