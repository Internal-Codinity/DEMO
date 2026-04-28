"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Network, Search, Filter, Maximize } from "lucide-react"

interface KnowledgeNode {
  id: string
  label: string
  type: "concept" | "topic" | "skill" | "resource"
  category: string
  importance: number
  connections: string[]
  position: { x: number; y: number }
  color: string
  size: number
  metadata: {
    description: string
    difficulty: number
    completionRate: number
    lastAccessed: Date
  }
}

interface KnowledgeEdge {
  id: string
  source: string
  target: string
  type: "prerequisite" | "related" | "builds_on" | "example_of"
  strength: number
  bidirectional: boolean
}

interface GraphFilter {
  nodeType: string
  category: string
  minImportance: number
  showConnections: boolean
}

export function KnowledgeGraphVisualization() {
  const [nodes, setNodes] = useState<KnowledgeNode[]>([])
  const [edges, setEdges] = useState<KnowledgeEdge[]>([])
  const [selectedNode, setSelectedNode] = useState<KnowledgeNode | null>(null)
  const [searchQuery, setSearchQuery] = useState("")
  const [filter, setFilter] = useState<GraphFilter>({
    nodeType: "all",
    category: "all",
    minImportance: 0,
    showConnections: true,
  })
  const [viewMode, setViewMode] = useState<"2d" | "3d">("2d")

  useEffect(() => {
    // Mock data
    setNodes([
      {
        id: "1",
        label: "React Components",
        type: "concept",
        category: "Frontend",
        importance: 9,
        connections: ["2", "3", "4"],
        position: { x: 200, y: 150 },
        color: "#3B82F6",
        size: 40,
        metadata: {
          description: "Building blocks of React applications",
          difficulty: 3,
          completionRate: 85,
          lastAccessed: new Date("2024-01-20"),
        },
      },
      {
        id: "2",
        label: "JSX",
        type: "skill",
        category: "Frontend",
        importance: 8,
        connections: ["1", "5"],
        position: { x: 100, y: 100 },
        color: "#10B981",
        size: 35,
        metadata: {
          description: "JavaScript XML syntax extension",
          difficulty: 2,
          completionRate: 92,
          lastAccessed: new Date("2024-01-18"),
        },
      },
      {
        id: "3",
        label: "Props",
        type: "concept",
        category: "Frontend",
        importance: 7,
        connections: ["1", "4"],
        position: { x: 300, y: 100 },
        color: "#F59E0B",
        size: 30,
        metadata: {
          description: "Data passed to React components",
          difficulty: 2,
          completionRate: 88,
          lastAccessed: new Date("2024-01-19"),
        },
      },
      {
        id: "4",
        label: "State Management",
        type: "topic",
        category: "Frontend",
        importance: 9,
        connections: ["1", "3", "6"],
        position: { x: 250, y: 250 },
        color: "#EF4444",
        size: 45,
        metadata: {
          description: "Managing component state in React",
          difficulty: 4,
          completionRate: 70,
          lastAccessed: new Date("2024-01-21"),
        },
      },
      {
        id: "5",
        label: "JavaScript ES6",
        type: "skill",
        category: "Programming",
        importance: 8,
        connections: ["2", "6"],
        position: { x: 50, y: 200 },
        color: "#8B5CF6",
        size: 35,
        metadata: {
          description: "Modern JavaScript features",
          difficulty: 3,
          completionRate: 95,
          lastAccessed: new Date("2024-01-15"),
        },
      },
      {
        id: "6",
        label: "Hooks",
        type: "concept",
        category: "Frontend",
        importance: 8,
        connections: ["4", "5"],
        position: { x: 150, y: 300 },
        color: "#EC4899",
        size: 38,
        metadata: {
          description: "React Hooks for functional components",
          difficulty: 4,
          completionRate: 65,
          lastAccessed: new Date("2024-01-22"),
        },
      },
    ])

    setEdges([
      { id: "1", source: "2", target: "1", type: "prerequisite", strength: 0.9, bidirectional: false },
      { id: "2", source: "3", target: "1", type: "builds_on", strength: 0.8, bidirectional: false },
      { id: "3", source: "1", target: "4", type: "related", strength: 0.7, bidirectional: true },
      { id: "4", source: "5", target: "2", type: "prerequisite", strength: 0.9, bidirectional: false },
      { id: "5", source: "4", target: "6", type: "example_of", strength: 0.8, bidirectional: false },
      { id: "6", source: "5", target: "6", type: "prerequisite", strength: 0.6, bidirectional: false },
    ])
  }, [])

  const filteredNodes = nodes.filter((node) => {
    const matchesSearch =
      node.label.toLowerCase().includes(searchQuery.toLowerCase()) ||
      node.metadata.description.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesType = filter.nodeType === "all" || node.type === filter.nodeType
    const matchesCategory = filter.category === "all" || node.category === filter.category
    const matchesImportance = node.importance >= filter.minImportance

    return matchesSearch && matchesType && matchesCategory && matchesImportance
  })

  const getNodeTypeIcon = (type: string) => {
    switch (type) {
      case "concept":
        return "💡"
      case "topic":
        return "📚"
      case "skill":
        return "🎯"
      case "resource":
        return "📄"
      default:
        return "⭐"
    }
  }

  const getEdgeColor = (type: string) => {
    switch (type) {
      case "prerequisite":
        return "#EF4444"
      case "related":
        return "#3B82F6"
      case "builds_on":
        return "#10B981"
      case "example_of":
        return "#F59E0B"
      default:
        return "#6B7280"
    }
  }

  const getDifficultyColor = (difficulty: number) => {
    if (difficulty <= 2) return "text-green-600"
    if (difficulty <= 3) return "text-yellow-600"
    return "text-red-600"
  }

  const handleNodeClick = (node: KnowledgeNode) => {
    setSelectedNode(node)
  }

  const resetView = () => {
    setSelectedNode(null)
    setSearchQuery("")
    setFilter({
      nodeType: "all",
      category: "all",
      minImportance: 0,
      showConnections: true,
    })
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Network className="h-5 w-5" />
            Knowledge Graph Visualization
          </CardTitle>
          <CardDescription>Visual representation of connected concepts</CardDescription>
        </CardHeader>
        <CardContent>
          {/* Controls */}
          <div className="flex flex-wrap gap-4 mb-6">
            <div className="flex-1 min-w-64">
              <div className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Search concepts..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>

            <Select
              value={filter.nodeType}
              onValueChange={(value) => setFilter((prev) => ({ ...prev, nodeType: value }))}
            >
              <SelectTrigger className="w-40">
                <SelectValue placeholder="Node Type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                <SelectItem value="concept">Concepts</SelectItem>
                <SelectItem value="topic">Topics</SelectItem>
                <SelectItem value="skill">Skills</SelectItem>
                <SelectItem value="resource">Resources</SelectItem>
              </SelectContent>
            </Select>

            <Select
              value={filter.category}
              onValueChange={(value) => setFilter((prev) => ({ ...prev, category: value }))}
            >
              <SelectTrigger className="w-40">
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                <SelectItem value="Frontend">Frontend</SelectItem>
                <SelectItem value="Backend">Backend</SelectItem>
                <SelectItem value="Programming">Programming</SelectItem>
                <SelectItem value="Database">Database</SelectItem>
              </SelectContent>
            </Select>

            <Button variant="outline" onClick={resetView}>
              Reset View
            </Button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Graph Visualization */}
            <div className="lg:col-span-2">
              <Card className="p-4">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-lg font-semibold">Knowledge Network</h3>
                  <div className="flex gap-2">
                    <Button size="sm" variant="outline">
                      <Maximize className="h-4 w-4 mr-2" />
                      Fullscreen
                    </Button>
                    <Button size="sm" variant="outline">
                      <Filter className="h-4 w-4 mr-2" />
                      Filter
                    </Button>
                  </div>
                </div>

                <div className="relative h-96 bg-gray-50 rounded-lg overflow-hidden">
                  <svg className="w-full h-full">
                    {/* Render edges */}
                    {filter.showConnections &&
                      edges.map((edge) => {
                        const sourceNode = filteredNodes.find((n) => n.id === edge.source)
                        const targetNode = filteredNodes.find((n) => n.id === edge.target)
                        if (!sourceNode || !targetNode) return null

                        return (
                          <g key={edge.id}>
                            <line
                              x1={sourceNode.position.x}
                              y1={sourceNode.position.y}
                              x2={targetNode.position.x}
                              y2={targetNode.position.y}
                              stroke={getEdgeColor(edge.type)}
                              strokeWidth={edge.strength * 3}
                              strokeOpacity={0.6}
                              strokeDasharray={edge.bidirectional ? "none" : "5,5"}
                            />
                            {/* Edge label */}
                            <text
                              x={(sourceNode.position.x + targetNode.position.x) / 2}
                              y={(sourceNode.position.y + targetNode.position.y) / 2}
                              textAnchor="middle"
                              className="text-xs fill-gray-600"
                            >
                              {edge.type.replace("_", " ")}
                            </text>
                          </g>
                        )
                      })}

                    {/* Render nodes */}
                    {filteredNodes.map((node) => (
                      <g key={node.id}>
                        <circle
                          cx={node.position.x}
                          cy={node.position.y}
                          r={node.size / 2}
                          fill={node.color}
                          stroke={selectedNode?.id === node.id ? "#000" : "white"}
                          strokeWidth={selectedNode?.id === node.id ? 3 : 2}
                          className="cursor-pointer hover:opacity-80 transition-opacity"
                          onClick={() => handleNodeClick(node)}
                        />
                        <text
                          x={node.position.x}
                          y={node.position.y + node.size / 2 + 15}
                          textAnchor="middle"
                          className="text-xs font-medium fill-gray-700"
                        >
                          {node.label}
                        </text>
                        <text x={node.position.x} y={node.position.y + 5} textAnchor="middle" className="text-lg">
                          {getNodeTypeIcon(node.type)}
                        </text>
                      </g>
                    ))}
                  </svg>
                </div>

                {/* Legend */}
                <div className="mt-4 grid grid-cols-2 gap-4">
                  <div>
                    <h4 className="font-medium mb-2">Node Types</h4>
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 text-sm">
                        <span>💡</span> <span>Concepts</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <span>📚</span> <span>Topics</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <span>🎯</span> <span>Skills</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <span>📄</span> <span>Resources</span>
                      </div>
                    </div>
                  </div>
                  <div>
                    <h4 className="font-medium mb-2">Edge Types</h4>
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 text-sm">
                        <div className="w-4 h-0.5 bg-red-500"></div> <span>Prerequisite</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <div className="w-4 h-0.5 bg-blue-500"></div> <span>Related</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <div className="w-4 h-0.5 bg-green-500"></div> <span>Builds On</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <div className="w-4 h-0.5 bg-yellow-500"></div> <span>Example Of</span>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            </div>

            {/* Node Details */}
            <div>
              {selectedNode ? (
                <Card className="p-4">
                  <div className="flex items-center gap-2 mb-4">
                    <span className="text-2xl">{getNodeTypeIcon(selectedNode.type)}</span>
                    <div>
                      <h3 className="font-semibold">{selectedNode.label}</h3>
                      <Badge variant="outline">{selectedNode.type}</Badge>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <h4 className="font-medium mb-2">Description</h4>
                      <p className="text-sm text-gray-600">{selectedNode.metadata.description}</p>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <h4 className="font-medium mb-1">Importance</h4>
                        <div className="flex items-center gap-1">
                          {[...Array(10)].map((_, i) => (
                            <div
                              key={i}
                              className={`w-2 h-2 rounded-full ${
                                i < selectedNode.importance ? "bg-yellow-400" : "bg-gray-200"
                              }`}
                            />
                          ))}
                        </div>
                      </div>
                      <div>
                        <h4 className="font-medium mb-1">Difficulty</h4>
                        <Badge variant="outline" className={getDifficultyColor(selectedNode.metadata.difficulty)}>
                          Level {selectedNode.metadata.difficulty}
                        </Badge>
                      </div>
                    </div>

                    <div>
                      <h4 className="font-medium mb-2">Progress</h4>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-blue-600 h-2 rounded-full"
                          style={{ width: `${selectedNode.metadata.completionRate}%` }}
                        />
                      </div>
                      <p className="text-sm text-gray-600 mt-1">{selectedNode.metadata.completionRate}% complete</p>
                    </div>

                    <div>
                      <h4 className="font-medium mb-2">Connections</h4>
                      <div className="space-y-2">
                        {selectedNode.connections.map((connectionId) => {
                          const connectedNode = nodes.find((n) => n.id === connectionId)
                          if (!connectedNode) return null

                          return (
                            <div key={connectionId} className="flex items-center gap-2 text-sm">
                              <span>{getNodeTypeIcon(connectedNode.type)}</span>
                              <span>{connectedNode.label}</span>
                            </div>
                          )
                        })}
                      </div>
                    </div>

                    <div>
                      <h4 className="font-medium mb-1">Last Accessed</h4>
                      <p className="text-sm text-gray-600">{selectedNode.metadata.lastAccessed.toLocaleDateString()}</p>
                    </div>
                  </div>
                </Card>
              ) : (
                <Card className="p-6 text-center">
                  <Network className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <h3 className="font-semibold mb-2">Select a Node</h3>
                  <p className="text-sm text-gray-600">Click on any node in the graph to view detailed information</p>
                </Card>
              )}

              {/* Graph Statistics */}
              <Card className="p-4 mt-4">
                <h3 className="font-semibold mb-3">Graph Statistics</h3>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-sm">Total Nodes:</span>
                    <span className="text-sm font-medium">{nodes.length}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">Total Connections:</span>
                    <span className="text-sm font-medium">{edges.length}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">Filtered Nodes:</span>
                    <span className="text-sm font-medium">{filteredNodes.length}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">Avg Completion:</span>
                    <span className="text-sm font-medium">
                      {Math.round(nodes.reduce((sum, n) => sum + n.metadata.completionRate, 0) / nodes.length)}%
                    </span>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
