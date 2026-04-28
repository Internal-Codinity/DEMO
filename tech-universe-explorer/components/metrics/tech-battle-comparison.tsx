"use client"

import { useState } from "react"
import { TrendingUp, Users, DollarSign, BookOpen, Star } from "lucide-react"
import type { Node } from "@/lib/types"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { cn } from "@/lib/utils"

interface TechBattleComparisonProps {
  nodes: Node[]
  onNodeSelect?: (nodeId: string) => void
}

export function TechBattleComparison({ nodes, onNodeSelect }: TechBattleComparisonProps) {
  const [selectedNodes, setSelectedNodes] = useState<string[]>([])
  const [category, setCategory] = useState<string>("framework")

  // Filter nodes by category
  const filteredNodes = nodes.filter((node) => node.type === category || node.category === category)

  // Get node details by ID
  const getNodeById = (id: string): Node | undefined => {
    return nodes.find((node) => node.id === id)
  }

  // Add node to comparison
  const addNodeToComparison = (nodeId: string) => {
    if (selectedNodes.length < 3 && !selectedNodes.includes(nodeId)) {
      setSelectedNodes([...selectedNodes, nodeId])
    }
  }

  // Remove node from comparison
  const removeNodeFromComparison = (nodeId: string) => {
    setSelectedNodes(selectedNodes.filter((id) => id !== nodeId))
  }

  // Get color based on node type
  const getNodeColor = (type?: string): string => {
    switch (type) {
      case "tech":
        return "text-blue-500"
      case "language":
        return "text-cyan-500"
      case "framework":
        return "text-indigo-500"
      case "tool":
        return "text-sky-500"
      default:
        return "text-primary"
    }
  }

  // Get background color based on node type
  const getNodeBgColor = (type?: string): string => {
    switch (type) {
      case "tech":
        return "bg-blue-500/10"
      case "language":
        return "bg-cyan-500/10"
      case "framework":
        return "bg-indigo-500/10"
      case "tool":
        return "bg-sky-500/10"
      default:
        return "bg-primary/10"
    }
  }

  // Compare metric values and return the winner
  const compareMetric = (metric: string): string | null => {
    if (selectedNodes.length < 2) return null

    const values = selectedNodes.map((nodeId) => {
      const node = getNodeById(nodeId)
      if (!node?.attributes) return 0

      return (node.attributes[metric as keyof typeof node.attributes] as number) || 0
    })

    const maxValue = Math.max(...values)
    const maxIndex = values.indexOf(maxValue)

    return selectedNodes[maxIndex]
  }

  // Format metric value for display
  const formatMetricValue = (metric: string, value: any): string => {
    if (value === undefined) return "N/A"

    switch (metric) {
      case "avg_salary_usd":
        return `$${value.toLocaleString()}`
      case "job_postings":
        return value.toLocaleString()
      case "github_stars":
        return value.toLocaleString()
      case "learning_curve":
        return `${value}/10`
      case "trend_score":
      case "maturity_index":
        return `${value}/100`
      default:
        return value.toString()
    }
  }

  return (
    <Card className="w-full border-primary/10 bg-gradient-to-b from-background to-background/50 shadow-glow-sm">
      <CardHeader>
        <CardTitle>Tech Battle</CardTitle>
        <CardDescription>Compare technologies head-to-head</CardDescription>
        <div className="flex items-center gap-2 mt-2">
          <Select value={category} onValueChange={setCategory}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Select category" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="framework">Frameworks</SelectItem>
              <SelectItem value="language">Languages</SelectItem>
              <SelectItem value="tool">Tools</SelectItem>
              <SelectItem value="tech">Technologies</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </CardHeader>
      <CardContent>
        {selectedNodes.length === 0 ? (
          <div className="text-center p-6">
            <h3 className="text-lg font-medium mb-2">Select technologies to compare</h3>
            <p className="text-sm text-muted-foreground mb-4">Choose up to 3 technologies to battle</p>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mt-4">
              {filteredNodes.slice(0, 9).map((node) => (
                <Button
                  key={node.id}
                  variant="outline"
                  className={cn("h-auto p-3 justify-start", getNodeBgColor(node.type))}
                  onClick={() => addNodeToComparison(node.id)}
                >
                  <div className="flex flex-col items-start text-left">
                    <span className={cn("font-medium", getNodeColor(node.type))}>{node.label}</span>
                    <span className="text-xs text-muted-foreground">{node.type}</span>
                  </div>
                </Button>
              ))}
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            {/* Selected technologies */}
            <div className="flex flex-wrap gap-2">
              {selectedNodes.map((nodeId) => {
                const node = getNodeById(nodeId)
                if (!node) return null

                return (
                  <Badge key={nodeId} variant="outline" className={cn("px-3 py-1", getNodeBgColor(node.type))}>
                    <span className={getNodeColor(node.type)}>{node.label}</span>
                    <button
                      className="ml-2 text-muted-foreground hover:text-foreground"
                      onClick={() => removeNodeFromComparison(nodeId)}
                    >
                      ×
                    </button>
                  </Badge>
                )
              })}

              {selectedNodes.length < 3 && (
                <Button variant="outline" size="sm" className="h-7" onClick={() => setSelectedNodes([])}>
                  Add more
                </Button>
              )}
            </div>

            {/* Comparison metrics */}
            <div className="space-y-6">
              {/* Salary comparison */}
              <div className="space-y-2">
                <h3 className="text-sm font-medium flex items-center gap-2">
                  <DollarSign className="h-4 w-4 text-green-500" />
                  Average Salary
                </h3>

                <div className="grid gap-2">
                  {selectedNodes.map((nodeId) => {
                    const node = getNodeById(nodeId)
                    if (!node) return null

                    const salary = node.attributes?.avg_salary_usd
                    const isWinner = compareMetric("avg_salary_usd") === nodeId

                    return (
                      <div key={`${nodeId}-salary`} className="space-y-1">
                        <div className="flex justify-between text-sm">
                          <span className={getNodeColor(node.type)}>{node.label}</span>
                          <span className={cn(isWinner && "font-bold text-green-500")}>
                            {formatMetricValue("avg_salary_usd", salary)}
                            {isWinner && " 🏆"}
                          </span>
                        </div>
                        <Progress
                          value={salary || 0}
                          max={200000}
                          className="h-2 bg-primary/10"
                          indicatorClassName={cn(
                            "bg-gradient-to-r from-green-500 to-emerald-400",
                            isWinner && "from-green-400 to-green-500",
                          )}
                        />
                      </div>
                    )
                  })}
                </div>
              </div>

              {/* Job demand comparison */}
              <div className="space-y-2">
                <h3 className="text-sm font-medium flex items-center gap-2">
                  <Users className="h-4 w-4 text-blue-500" />
                  Job Postings
                </h3>

                <div className="grid gap-2">
                  {selectedNodes.map((nodeId) => {
                    const node = getNodeById(nodeId)
                    if (!node) return null

                    const jobs = node.attributes?.job_postings
                    const isWinner = compareMetric("job_postings") === nodeId

                    return (
                      <div key={`${nodeId}-jobs`} className="space-y-1">
                        <div className="flex justify-between text-sm">
                          <span className={getNodeColor(node.type)}>{node.label}</span>
                          <span className={cn(isWinner && "font-bold text-blue-500")}>
                            {formatMetricValue("job_postings", jobs)}
                            {isWinner && " 🏆"}
                          </span>
                        </div>
                        <Progress
                          value={jobs || 0}
                          max={100000}
                          className="h-2 bg-primary/10"
                          indicatorClassName={cn(
                            "bg-gradient-to-r from-blue-500 to-indigo-400",
                            isWinner && "from-blue-400 to-blue-500",
                          )}
                        />
                      </div>
                    )
                  })}
                </div>
              </div>

              {/* GitHub stars comparison */}
              <div className="space-y-2">
                <h3 className="text-sm font-medium flex items-center gap-2">
                  <Star className="h-4 w-4 text-yellow-500" />
                  GitHub Stars
                </h3>

                <div className="grid gap-2">
                  {selectedNodes.map((nodeId) => {
                    const node = getNodeById(nodeId)
                    if (!node) return null

                    const stars = node.attributes?.github_stars
                    const isWinner = compareMetric("github_stars") === nodeId

                    return (
                      <div key={`${nodeId}-stars`} className="space-y-1">
                        <div className="flex justify-between text-sm">
                          <span className={getNodeColor(node.type)}>{node.label}</span>
                          <span className={cn(isWinner && "font-bold text-yellow-500")}>
                            {formatMetricValue("github_stars", stars)}
                            {isWinner && " 🏆"}
                          </span>
                        </div>
                        <Progress
                          value={stars || 0}
                          max={200000}
                          className="h-2 bg-primary/10"
                          indicatorClassName={cn(
                            "bg-gradient-to-r from-yellow-500 to-amber-400",
                            isWinner && "from-yellow-400 to-yellow-500",
                          )}
                        />
                      </div>
                    )
                  })}
                </div>
              </div>

              {/* Learning curve comparison */}
              <div className="space-y-2">
                <h3 className="text-sm font-medium flex items-center gap-2">
                  <BookOpen className="h-4 w-4 text-purple-500" />
                  Learning Curve
                </h3>

                <div className="grid gap-2">
                  {selectedNodes.map((nodeId) => {
                    const node = getNodeById(nodeId)
                    if (!node) return null

                    const curve = node.attributes?.learning_curve
                    // For learning curve, lower is better
                    const isWinner =
                      selectedNodes.length >= 2 &&
                      curve ===
                        Math.min(
                          ...selectedNodes
                            .map((id) => getNodeById(id)?.attributes?.learning_curve || 10)
                            .filter((val) => val !== undefined),
                        )

                    return (
                      <div key={`${nodeId}-curve`} className="space-y-1">
                        <div className="flex justify-between text-sm">
                          <span className={getNodeColor(node.type)}>{node.label}</span>
                          <span className={cn(isWinner && "font-bold text-purple-500")}>
                            {formatMetricValue("learning_curve", curve)}
                            {isWinner && " 🏆"}
                          </span>
                        </div>
                        <Progress
                          value={curve || 0}
                          max={10}
                          className="h-2 bg-primary/10"
                          indicatorClassName={cn(
                            "bg-gradient-to-r from-purple-500 to-violet-400",
                            isWinner && "from-purple-400 to-purple-500",
                          )}
                        />
                      </div>
                    )
                  })}
                </div>
              </div>

              {/* Trend score comparison */}
              <div className="space-y-2">
                <h3 className="text-sm font-medium flex items-center gap-2">
                  <TrendingUp className="h-4 w-4 text-pink-500" />
                  Trend Score
                </h3>

                <div className="grid gap-2">
                  {selectedNodes.map((nodeId) => {
                    const node = getNodeById(nodeId)
                    if (!node) return null

                    const trend = node.attributes?.trend_score
                    const isWinner = compareMetric("trend_score") === nodeId

                    return (
                      <div key={`${nodeId}-trend`} className="space-y-1">
                        <div className="flex justify-between text-sm">
                          <span className={getNodeColor(node.type)}>{node.label}</span>
                          <span className={cn(isWinner && "font-bold text-pink-500")}>
                            {formatMetricValue("trend_score", trend)}
                            {isWinner && " 🏆"}
                          </span>
                        </div>
                        <Progress
                          value={trend || 0}
                          max={100}
                          className="h-2 bg-primary/10"
                          indicatorClassName={cn(
                            "bg-gradient-to-r from-pink-500 to-rose-400",
                            isWinner && "from-pink-400 to-pink-500",
                          )}
                        />
                      </div>
                    )
                  })}
                </div>
              </div>
            </div>

            {/* Overall winner */}
            {selectedNodes.length >= 2 && (
              <div className="p-4 rounded-lg border border-primary/10 bg-primary/5">
                <h3 className="text-base font-medium mb-2">Overall Winner</h3>

                {(() => {
                  // Count wins for each node
                  const wins = selectedNodes.reduce(
                    (acc, nodeId) => {
                      acc[nodeId] = 0
                      return acc
                    },
                    {} as Record<string, number>,
                  )

                  // Count wins for each metric
                  const metrics = ["avg_salary_usd", "job_postings", "github_stars", "trend_score"]
                  metrics.forEach((metric) => {
                    const winner = compareMetric(metric)
                    if (winner) wins[winner]++
                  })

                  // Learning curve is better when lower
                  if (selectedNodes.length >= 2) {
                    const learningCurves = selectedNodes
                      .map((id) => ({
                        id,
                        curve: getNodeById(id)?.attributes?.learning_curve || 10,
                      }))
                      .filter((item) => item.curve !== undefined)

                    const minCurve = Math.min(...learningCurves.map((item) => item.curve))
                    const learningWinner = learningCurves.find((item) => item.curve === minCurve)

                    if (learningWinner) wins[learningWinner.id]++
                  }

                  // Find the node with most wins
                  let maxWins = 0
                  let overallWinner: string | null = null

                  Object.entries(wins).forEach(([nodeId, winCount]) => {
                    if (winCount > maxWins) {
                      maxWins = winCount
                      overallWinner = nodeId
                    }
                  })

                  if (overallWinner) {
                    const winnerNode = getNodeById(overallWinner)
                    if (!winnerNode) return <p>No clear winner</p>

                    return (
                      <div className="flex items-center gap-3">
                        <div
                          className={cn(
                            "w-12 h-12 rounded-full flex items-center justify-center",
                            getNodeBgColor(winnerNode.type),
                          )}
                        >
                          <span className="text-xl font-bold">🏆</span>
                        </div>
                        <div>
                          <h4 className={cn("text-lg font-semibold", getNodeColor(winnerNode.type))}>
                            {winnerNode.label}
                          </h4>
                          <p className="text-sm text-muted-foreground">Won {maxWins} out of 5 categories</p>
                        </div>
                      </div>
                    )
                  }

                  return <p>No clear winner</p>
                })()}
              </div>
            )}

            <div className="flex justify-center mt-4">
              <Button variant="outline" onClick={() => setSelectedNodes([])}>
                Reset Comparison
              </Button>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
