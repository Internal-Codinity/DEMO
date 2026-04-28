"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { TreePine, Target, Award, TrendingUp } from "lucide-react"

interface SkillNode {
  id: string
  name: string
  description: string
  level: number
  maxLevel: number
  progress: number
  prerequisites: string[]
  unlocks: string[]
  category: string
  difficulty: number
  estimatedTime: number
  status: "locked" | "available" | "in_progress" | "completed" | "mastered"
  position: { x: number; y: number }
  children: string[]
  parent?: string
}

interface SkillTree {
  id: string
  name: string
  description: string
  rootNodes: string[]
  totalNodes: number
  completedNodes: number
  category: string
}

export function SkillProgressionModeling() {
  const [skillTrees, setSkillTrees] = useState<SkillTree[]>([])
  const [selectedTree, setSelectedTree] = useState<SkillTree | null>(null)
  const [skillNodes, setSkillNodes] = useState<SkillNode[]>([])
  const [selectedNode, setSelectedNode] = useState<SkillNode | null>(null)
  const [viewMode, setViewMode] = useState<"tree" | "list" | "progress">("tree")

  useEffect(() => {
    // Mock data
    setSkillTrees([
      {
        id: "frontend",
        name: "Frontend Development",
        description: "Complete frontend development skill tree",
        rootNodes: ["html-css", "javascript"],
        totalNodes: 12,
        completedNodes: 7,
        category: "Web Development",
      },
      {
        id: "backend",
        name: "Backend Development",
        description: "Server-side development skills",
        rootNodes: ["programming-fundamentals"],
        totalNodes: 10,
        completedNodes: 4,
        category: "Web Development",
      },
    ])

    setSkillNodes([
      {
        id: "html-css",
        name: "HTML & CSS Fundamentals",
        description: "Basic web markup and styling",
        level: 3,
        maxLevel: 5,
        progress: 100,
        prerequisites: [],
        unlocks: ["responsive-design", "css-frameworks"],
        category: "Frontend",
        difficulty: 2,
        estimatedTime: 40,
        status: "completed",
        position: { x: 100, y: 100 },
        children: ["responsive-design", "css-frameworks"],
      },
      {
        id: "javascript",
        name: "JavaScript Fundamentals",
        description: "Core JavaScript programming concepts",
        level: 4,
        maxLevel: 5,
        progress: 85,
        prerequisites: [],
        unlocks: ["dom-manipulation", "es6-features"],
        category: "Frontend",
        difficulty: 3,
        estimatedTime: 60,
        status: "in_progress",
        position: { x: 300, y: 100 },
        children: ["dom-manipulation", "es6-features"],
      },
      {
        id: "responsive-design",
        name: "Responsive Web Design",
        description: "Creating layouts that work on all devices",
        level: 2,
        maxLevel: 5,
        progress: 60,
        prerequisites: ["html-css"],
        unlocks: ["css-grid", "flexbox"],
        category: "Frontend",
        difficulty: 3,
        estimatedTime: 30,
        status: "in_progress",
        position: { x: 50, y: 200 },
        children: ["css-grid", "flexbox"],
        parent: "html-css",
      },
      {
        id: "css-frameworks",
        name: "CSS Frameworks",
        description: "Bootstrap, Tailwind CSS, and other frameworks",
        level: 1,
        maxLevel: 5,
        progress: 20,
        prerequisites: ["html-css"],
        unlocks: ["component-libraries"],
        category: "Frontend",
        difficulty: 2,
        estimatedTime: 25,
        status: "available",
        position: { x: 150, y: 200 },
        children: ["component-libraries"],
        parent: "html-css",
      },
      {
        id: "dom-manipulation",
        name: "DOM Manipulation",
        description: "Interacting with HTML elements using JavaScript",
        level: 3,
        maxLevel: 5,
        progress: 90,
        prerequisites: ["javascript"],
        unlocks: ["event-handling", "ajax"],
        category: "Frontend",
        difficulty: 3,
        estimatedTime: 35,
        status: "completed",
        position: { x: 250, y: 200 },
        children: ["event-handling", "ajax"],
        parent: "javascript",
      },
      {
        id: "es6-features",
        name: "ES6+ Features",
        description: "Modern JavaScript features and syntax",
        level: 2,
        maxLevel: 5,
        progress: 70,
        prerequisites: ["javascript"],
        unlocks: ["async-programming", "modules"],
        category: "Frontend",
        difficulty: 4,
        estimatedTime: 45,
        status: "in_progress",
        position: { x: 350, y: 200 },
        children: ["async-programming", "modules"],
        parent: "javascript",
      },
      {
        id: "react-basics",
        name: "React Fundamentals",
        description: "Component-based UI development",
        level: 1,
        maxLevel: 5,
        progress: 30,
        prerequisites: ["javascript", "dom-manipulation"],
        unlocks: ["react-hooks", "state-management"],
        category: "Frontend",
        difficulty: 4,
        estimatedTime: 50,
        status: "available",
        position: { x: 300, y: 300 },
        children: ["react-hooks", "state-management"],
      },
    ])

    setSelectedTree(skillTrees[0])
  }, [])

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "bg-green-500"
      case "mastered":
        return "bg-purple-500"
      case "in_progress":
        return "bg-blue-500"
      case "available":
        return "bg-yellow-500"
      case "locked":
        return "bg-gray-300"
      default:
        return "bg-gray-300"
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "completed":
        return "✅"
      case "mastered":
        return "🏆"
      case "in_progress":
        return "🔄"
      case "available":
        return "🔓"
      case "locked":
        return "🔒"
      default:
        return "⭕"
    }
  }

  const getDifficultyStars = (difficulty: number) => {
    return "★".repeat(difficulty) + "☆".repeat(5 - difficulty)
  }

  const calculateTreeProgress = (treeId: string) => {
    const treeNodes = skillNodes.filter((node) =>
      selectedTree?.rootNodes.some((rootId) => node.id === rootId || isDescendant(node.id, selectedTree.rootNodes)),
    )
    const completedNodes = treeNodes.filter((node) => node.status === "completed" || node.status === "mastered").length
    return treeNodes.length > 0 ? (completedNodes / treeNodes.length) * 100 : 0
  }

  const isDescendant = (nodeId: string, rootIds: string[]): boolean => {
    const node = skillNodes.find((n) => n.id === nodeId)
    if (!node || !node.parent) return false

    if (rootIds.includes(node.parent)) return true
    return isDescendant(node.parent, rootIds)
  }

  const getAvailableNodes = () => {
    return skillNodes.filter((node) => {
      if (node.status === "completed" || node.status === "mastered") return false
      return node.prerequisites.every((prereqId) => {
        const prereq = skillNodes.find((n) => n.id === prereqId)
        return prereq && (prereq.status === "completed" || prereq.status === "mastered")
      })
    })
  }

  const startSkill = (nodeId: string) => {
    setSkillNodes((prev) =>
      prev.map((node) => (node.id === nodeId ? { ...node, status: "in_progress" as const } : node)),
    )
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TreePine className="h-5 w-5" />
            Skill Progression Modeling
          </CardTitle>
          <CardDescription>Visual skill trees and competency tracking</CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs value={viewMode} onValueChange={(value) => setViewMode(value as any)} className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="tree">Skill Tree</TabsTrigger>
              <TabsTrigger value="list">Skills List</TabsTrigger>
              <TabsTrigger value="progress">Progress Overview</TabsTrigger>
            </TabsList>

            <TabsContent value="tree" className="space-y-6">
              <div className="flex gap-4 mb-6">
                {skillTrees.map((tree) => (
                  <Card
                    key={tree.id}
                    className={`p-4 cursor-pointer transition-colors ${
                      selectedTree?.id === tree.id ? "border-primary" : ""
                    }`}
                    onClick={() => setSelectedTree(tree)}
                  >
                    <h3 className="font-semibold">{tree.name}</h3>
                    <p className="text-sm text-gray-600 mb-2">{tree.description}</p>
                    <div className="flex justify-between items-center">
                      <Badge variant="outline">{tree.category}</Badge>
                      <span className="text-sm">
                        {tree.completedNodes}/{tree.totalNodes}
                      </span>
                    </div>
                    <Progress value={(tree.completedNodes / tree.totalNodes) * 100} className="mt-2 h-2" />
                  </Card>
                ))}
              </div>

              {selectedTree && (
                <Card className="p-6">
                  <h3 className="text-lg font-semibold mb-4">{selectedTree.name} - Skill Tree</h3>

                  <div className="relative h-96 bg-gray-50 rounded-lg overflow-auto">
                    <svg className="w-full h-full min-w-[600px] min-h-[400px]">
                      {/* Render connections */}
                      {skillNodes.map((node) =>
                        node.children.map((childId) => {
                          const childNode = skillNodes.find((n) => n.id === childId)
                          if (!childNode) return null

                          return (
                            <line
                              key={`${node.id}-${childId}`}
                              x1={node.position.x + 40}
                              y1={node.position.y + 20}
                              x2={childNode.position.x + 40}
                              y2={childNode.position.y + 20}
                              stroke="#CBD5E1"
                              strokeWidth="2"
                            />
                          )
                        }),
                      )}

                      {/* Render skill nodes */}
                      {skillNodes.map((node) => (
                        <g key={node.id}>
                          <rect
                            x={node.position.x}
                            y={node.position.y}
                            width="80"
                            height="40"
                            rx="8"
                            className={`${getStatusColor(node.status)} cursor-pointer hover:opacity-80 transition-opacity`}
                            onClick={() => setSelectedNode(node)}
                          />
                          <text
                            x={node.position.x + 40}
                            y={node.position.y + 15}
                            textAnchor="middle"
                            className="text-xs font-medium fill-white"
                          >
                            {getStatusIcon(node.status)}
                          </text>
                          <text
                            x={node.position.x + 40}
                            y={node.position.y + 30}
                            textAnchor="middle"
                            className="text-xs font-medium fill-white"
                          >
                            Lv.{node.level}
                          </text>
                          <text
                            x={node.position.x + 40}
                            y={node.position.y + 55}
                            textAnchor="middle"
                            className="text-xs font-medium fill-gray-700"
                          >
                            {node.name.length > 12 ? node.name.substring(0, 12) + "..." : node.name}
                          </text>
                        </g>
                      ))}
                    </svg>
                  </div>

                  {selectedNode && (
                    <Card className="mt-4 p-4">
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <h4 className="font-semibold flex items-center gap-2">
                            {getStatusIcon(selectedNode.status)} {selectedNode.name}
                          </h4>
                          <p className="text-sm text-gray-600">{selectedNode.description}</p>
                        </div>
                        <Badge variant="outline">
                          Level {selectedNode.level}/{selectedNode.maxLevel}
                        </Badge>
                      </div>

                      <div className="grid grid-cols-2 gap-4 mb-4">
                        <div>
                          <span className="text-sm font-medium">Progress:</span>
                          <Progress value={selectedNode.progress} className="mt-1 h-2" />
                          <span className="text-xs text-gray-500">{selectedNode.progress}%</span>
                        </div>
                        <div>
                          <span className="text-sm font-medium">Difficulty:</span>
                          <div className="text-yellow-500">{getDifficultyStars(selectedNode.difficulty)}</div>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <span className="text-sm font-medium">Prerequisites:</span>
                          <div className="flex flex-wrap gap-1 mt-1">
                            {selectedNode.prerequisites.map((prereqId) => {
                              const prereq = skillNodes.find((n) => n.id === prereqId)
                              return prereq ? (
                                <Badge key={prereqId} variant="secondary" className="text-xs">
                                  {prereq.name}
                                </Badge>
                              ) : null
                            })}
                            {selectedNode.prerequisites.length === 0 && (
                              <span className="text-xs text-gray-500">None</span>
                            )}
                          </div>
                        </div>
                        <div>
                          <span className="text-sm font-medium">Unlocks:</span>
                          <div className="flex flex-wrap gap-1 mt-1">
                            {selectedNode.unlocks.map((unlockId) => {
                              const unlock = skillNodes.find((n) => n.id === unlockId)
                              return unlock ? (
                                <Badge key={unlockId} variant="outline" className="text-xs">
                                  {unlock.name}
                                </Badge>
                              ) : null
                            })}
                          </div>
                        </div>
                      </div>

                      <div className="flex justify-between items-center mt-4">
                        <span className="text-sm text-gray-600">
                          Estimated time: {selectedNode.estimatedTime} hours
                        </span>
                        {selectedNode.status === "available" && (
                          <button
                            onClick={() => startSkill(selectedNode.id)}
                            className="px-4 py-2 bg-blue-500 text-white rounded-lg text-sm hover:bg-blue-600 transition-colors"
                          >
                            Start Learning
                          </button>
                        )}
                      </div>
                    </Card>
                  )}
                </Card>
              )}
            </TabsContent>

            <TabsContent value="list" className="space-y-4">
              <div className="grid gap-4">
                {skillNodes.map((node) => (
                  <Card key={node.id} className="p-4">
                    <div className="flex justify-between items-start mb-3">
                      <div className="flex items-center gap-3">
                        <span className="text-2xl">{getStatusIcon(node.status)}</span>
                        <div>
                          <h4 className="font-semibold">{node.name}</h4>
                          <p className="text-sm text-gray-600">{node.description}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <Badge variant="outline">
                          Level {node.level}/{node.maxLevel}
                        </Badge>
                        <div className="text-sm text-gray-500 mt-1">
                          {node.estimatedTime}h • {getDifficultyStars(node.difficulty)}
                        </div>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Progress</span>
                        <span>{node.progress}%</span>
                      </div>
                      <Progress value={node.progress} className="h-2" />
                    </div>

                    {node.prerequisites.length > 0 && (
                      <div className="mt-3">
                        <span className="text-sm font-medium">Prerequisites:</span>
                        <div className="flex flex-wrap gap-1 mt-1">
                          {node.prerequisites.map((prereqId) => {
                            const prereq = skillNodes.find((n) => n.id === prereqId)
                            return prereq ? (
                              <Badge key={prereqId} variant="secondary" className="text-xs">
                                {prereq.name}
                              </Badge>
                            ) : null
                          })}
                        </div>
                      </div>
                    )}
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="progress" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Card className="p-4 text-center">
                  <Target className="h-8 w-8 text-blue-500 mx-auto mb-2" />
                  <div className="text-2xl font-bold text-blue-600">
                    {skillNodes.filter((n) => n.status === "completed" || n.status === "mastered").length}
                  </div>
                  <div className="text-sm text-gray-600">Skills Completed</div>
                </Card>
                <Card className="p-4 text-center">
                  <TrendingUp className="h-8 w-8 text-green-500 mx-auto mb-2" />
                  <div className="text-2xl font-bold text-green-600">
                    {skillNodes.filter((n) => n.status === "in_progress").length}
                  </div>
                  <div className="text-sm text-gray-600">In Progress</div>
                </Card>
                <Card className="p-4 text-center">
                  <Award className="h-8 w-8 text-purple-500 mx-auto mb-2" />
                  <div className="text-2xl font-bold text-purple-600">
                    {skillNodes.filter((n) => n.status === "mastered").length}
                  </div>
                  <div className="text-sm text-gray-600">Mastered</div>
                </Card>
              </div>

              <Card className="p-6">
                <h3 className="text-lg font-semibold mb-4">Available Skills</h3>
                <div className="grid gap-3">
                  {getAvailableNodes().map((node) => (
                    <div key={node.id} className="flex justify-between items-center p-3 border rounded-lg">
                      <div>
                        <h4 className="font-medium">{node.name}</h4>
                        <p className="text-sm text-gray-600">{node.description}</p>
                        <div className="flex items-center gap-2 mt-1">
                          <Badge variant="outline" className="text-xs">
                            {node.estimatedTime}h
                          </Badge>
                          <span className="text-xs text-yellow-500">{getDifficultyStars(node.difficulty)}</span>
                        </div>
                      </div>
                      <button
                        onClick={() => startSkill(node.id)}
                        className="px-4 py-2 bg-blue-500 text-white rounded-lg text-sm hover:bg-blue-600 transition-colors"
                      >
                        Start
                      </button>
                    </div>
                  ))}
                </div>
              </Card>

              <Card className="p-6">
                <h3 className="text-lg font-semibold mb-4">Skill Tree Progress</h3>
                <div className="space-y-4">
                  {skillTrees.map((tree) => (
                    <div key={tree.id} className="space-y-2">
                      <div className="flex justify-between">
                        <span className="font-medium">{tree.name}</span>
                        <span className="text-sm text-gray-600">
                          {tree.completedNodes}/{tree.totalNodes} completed
                        </span>
                      </div>
                      <Progress value={(tree.completedNodes / tree.totalNodes) * 100} className="h-3" />
                    </div>
                  ))}
                </div>
              </Card>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  )
}
