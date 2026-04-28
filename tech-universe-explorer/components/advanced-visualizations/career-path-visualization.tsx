"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { ArrowRight, Award, BookOpen, Calendar, DollarSign } from "lucide-react"
import type { Trail, Node } from "@/lib/types"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { cn } from "@/lib/utils"

interface CareerPathVisualizationProps {
  trails: Trail[]
  nodes: Node[]
  onNodeSelect?: (nodeId: string) => void
}

export function CareerPathVisualization({ trails, nodes, onNodeSelect }: CareerPathVisualizationProps) {
  const [selectedTrail, setSelectedTrail] = useState<Trail | null>(null)

  // Get node details by ID
  const getNodeById = (id: string): Node | undefined => {
    return nodes.find((node) => node.id === id)
  }

  // Get node color based on type
  const getNodeColor = (type?: string): string => {
    switch (type) {
      case "core":
        return "from-rose-500 to-rose-600"
      case "field":
        return "from-purple-500 to-purple-600"
      case "career":
        return "from-emerald-500 to-emerald-600"
      case "tech":
        return "from-blue-500 to-blue-600"
      case "resource":
        return "from-amber-500 to-amber-600"
      case "language":
        return "from-cyan-500 to-cyan-600"
      case "framework":
        return "from-indigo-500 to-indigo-600"
      default:
        return "from-primary to-primary-foreground"
    }
  }

  // Get node background color
  const getNodeBgColor = (type?: string): string => {
    switch (type) {
      case "core":
        return "bg-rose-500/10"
      case "field":
        return "bg-purple-500/10"
      case "career":
        return "bg-emerald-500/10"
      case "tech":
        return "bg-blue-500/10"
      case "resource":
        return "bg-amber-500/10"
      case "language":
        return "bg-cyan-500/10"
      case "framework":
        return "bg-indigo-500/10"
      default:
        return "bg-primary/10"
    }
  }

  if (!trails || trails.length === 0) {
    return (
      <Card className="w-full border-primary/10 bg-gradient-to-b from-background to-background/50 shadow-glow-sm">
        <CardHeader>
          <CardTitle>Career Paths</CardTitle>
          <CardDescription>No career paths available</CardDescription>
        </CardHeader>
        <CardContent className="flex items-center justify-center h-[300px]">
          <p className="text-muted-foreground">No career path data available</p>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="w-full border-primary/10 bg-gradient-to-b from-background to-background/50 shadow-glow-sm">
      <CardHeader>
        <CardTitle>Career Paths</CardTitle>
        <CardDescription>Explore career progression paths in technology</CardDescription>
      </CardHeader>
      <CardContent>
        {!selectedTrail ? (
          <div className="space-y-4">
            <div className="grid gap-3">
              {trails.map((trail) => (
                <Button
                  key={trail.trail_id}
                  variant="outline"
                  className="justify-start h-auto p-4 bg-primary/5 hover:bg-primary/10 border-primary/20"
                  onClick={() => setSelectedTrail(trail)}
                >
                  <div className="flex flex-col items-start text-left">
                    <h3 className="text-base font-medium">{trail.name}</h3>
                    <div className="flex items-center gap-4 mt-2 text-xs text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Calendar className="h-3.5 w-3.5" />
                        <span>{trail.estimated_time_months} months</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <DollarSign className="h-3.5 w-3.5" />
                        <span>${trail.estimated_cost_usd.toLocaleString()}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Award className="h-3.5 w-3.5" />
                        <span>{trail.milestone_certificates?.length || 0} certificates</span>
                      </div>
                    </div>
                  </div>
                </Button>
              ))}
            </div>
          </div>
        ) : (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-medium">{selectedTrail.name}</h3>
              <Button variant="ghost" size="sm" onClick={() => setSelectedTrail(null)}>
                Back to all paths
              </Button>
            </div>

            <div className="flex items-center gap-4 text-sm">
              <div className="flex items-center gap-1">
                <Calendar className="h-4 w-4 text-muted-foreground" />
                <span>{selectedTrail.estimated_time_months} months</span>
              </div>
              <div className="flex items-center gap-1">
                <DollarSign className="h-4 w-4 text-green-500" />
                <span>${selectedTrail.estimated_cost_usd.toLocaleString()}</span>
              </div>
            </div>

            {selectedTrail.description && <p className="text-sm text-muted-foreground">{selectedTrail.description}</p>}

            <div className="space-y-2">
              <h4 className="text-sm font-medium">Milestone Certificates</h4>
              <div className="flex flex-wrap gap-2">
                {selectedTrail.milestone_certificates?.map((cert, index) => (
                  <Badge key={index} variant="outline" className="bg-amber-500/10 text-amber-500 border-amber-500/20">
                    <Award className="h-3 w-3 mr-1" />
                    {cert}
                  </Badge>
                ))}
              </div>
            </div>

            <div className="space-y-4 mt-6">
              <h4 className="text-sm font-medium">Learning Path</h4>
              <div className="relative">
                {/* Progress bar */}
                <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-primary/20 z-0"></div>

                {/* Path nodes */}
                <div className="space-y-8 relative z-10">
                  {selectedTrail.path.map((nodeId, index) => {
                    const node = getNodeById(nodeId)
                    return (
                      <div key={nodeId} className="flex items-start gap-4">
                        <div
                          className={cn(
                            "w-12 h-12 rounded-full flex items-center justify-center shrink-0",
                            getNodeBgColor(node?.type),
                          )}
                        >
                          <span className="text-lg font-semibold">{index + 1}</span>
                        </div>

                        <div className="space-y-2">
                          <h5 className="text-base font-medium">
                            {node?.label || nodeId}
                            <Badge
                              variant="outline"
                              className={cn(
                                "ml-2 text-xs",
                                getNodeBgColor(node?.type),
                                `text-${
                                  node?.type === "core"
                                    ? "rose"
                                    : node?.type === "field"
                                      ? "purple"
                                      : node?.type === "career"
                                        ? "emerald"
                                        : node?.type === "tech"
                                          ? "blue"
                                          : node?.type === "resource"
                                            ? "amber"
                                            : node?.type === "language"
                                              ? "cyan"
                                              : node?.type === "framework"
                                                ? "indigo"
                                                : "primary"
                                }-500`,
                              )}
                            >
                              {node?.type || "unknown"}
                            </Badge>
                          </h5>

                          {node?.description && <p className="text-sm text-muted-foreground">{node.description}</p>}

                          {node?.attributes?.learning_curve && (
                            <div className="space-y-1">
                              <div className="flex justify-between text-xs">
                                <span className="text-muted-foreground">Learning Curve</span>
                                <span>{node.attributes.learning_curve}/10</span>
                              </div>
                              <Progress
                                value={node.attributes.learning_curve * 10}
                                className="h-1.5 bg-primary/10"
                                indicatorClassName={`bg-gradient-to-r ${getNodeColor(node.type)}`}
                              />
                            </div>
                          )}

                          <div className="flex flex-wrap gap-2 mt-2">
                            {node?.resources?.courses && node.resources.courses.length > 0 && (
                              <Badge variant="outline" className="bg-blue-500/10 text-blue-500 border-blue-500/20">
                                <BookOpen className="h-3 w-3 mr-1" />
                                {node.resources.courses.length} courses
                              </Badge>
                            )}

                            {node?.attributes?.avg_salary_usd && (
                              <Badge variant="outline" className="bg-green-500/10 text-green-500 border-green-500/20">
                                <DollarSign className="h-3 w-3 mr-1" />$
                                {node.attributes.avg_salary_usd.toLocaleString()}
                              </Badge>
                            )}
                          </div>

                          <Button
                            variant="ghost"
                            size="sm"
                            className="mt-1 h-7 text-xs"
                            onClick={() => onNodeSelect?.(nodeId)}
                          >
                            Explore node
                            <ArrowRight className="h-3 w-3 ml-1" />
                          </Button>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </CardContent>
    </Card>
  )
}
