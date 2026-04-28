"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Checkbox } from "@/components/ui/checkbox"
import { Progress } from "@/components/ui/progress"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import { ChevronDown, ChevronRight, LinkIcon, Check, Edit, Plus } from "lucide-react"
import type { Module } from "@/types"

interface RoadmapModuleProps {
  module: Module
}

export function RoadmapModule({ module }: RoadmapModuleProps) {
  const [isOpen, setIsOpen] = useState(false)

  // Mock steps if not provided
  const steps = module.steps || [
    { id: `step-${module.id}-1`, title: "Read documentation", completed: true },
    { id: `step-${module.id}-2`, title: "Complete tutorial", completed: module.status === "completed" },
    { id: `step-${module.id}-3`, title: "Practice with exercises", completed: false },
    { id: `step-${module.id}-4`, title: "Build mini-project", completed: false },
  ]

  const completedSteps = steps.filter((step) => step.completed).length
  const progress = Math.round((completedSteps / steps.length) * 100)

  return (
    <Card className={`border ${module.status === "completed" ? "bg-primary/5 border-primary/20" : ""}`}>
      <Collapsible open={isOpen} onOpenChange={setIsOpen}>
        <div className="p-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <CollapsibleTrigger asChild>
              <Button variant="ghost" size="icon" className="h-6 w-6">
                {isOpen ? <ChevronDown className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
              </Button>
            </CollapsibleTrigger>
            <div
              className={`h-2 w-2 rounded-full ${
                module.status === "completed"
                  ? "bg-primary"
                  : module.status === "in-progress"
                    ? "bg-amber-500"
                    : "bg-muted"
              }`}
            />
            <div>
              <h3 className="font-medium">{module.title}</h3>
              <div className="flex items-center gap-2 mt-1">
                <Badge variant={module.type === "skill" ? "default" : "secondary"}>{module.type}</Badge>
                {module.status === "in-progress" && <Badge variant="outline">In Progress</Badge>}
                {module.status === "completed" && <Badge variant="outline">Completed</Badge>}
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {module.status !== "completed" && (
              <Button size="sm" variant="outline" className="gap-1">
                <Edit className="h-3 w-3" />
                Edit
              </Button>
            )}
            {module.status === "completed" ? (
              <Button size="sm" className="gap-1" variant="outline">
                <Check className="h-3 w-3" />
                Completed
              </Button>
            ) : (
              <Button size="sm" className="gap-1">
                {module.status === "in-progress" ? "Continue" : "Start"}
              </Button>
            )}
          </div>
        </div>

        <CollapsibleContent>
          <CardContent className="pt-0 pb-4 px-4 border-t">
            <div className="space-y-4">
              {module.description && <p className="text-sm text-muted-foreground">{module.description}</p>}

              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span>Progress</span>
                  <span>{progress}%</span>
                </div>
                <Progress value={progress} />
              </div>

              <div className="space-y-2">
                <h4 className="text-sm font-medium">Steps</h4>
                <div className="space-y-2">
                  {steps.map((step) => (
                    <div key={step.id} className="flex items-center gap-2">
                      <Checkbox id={step.id} checked={step.completed} />
                      <label
                        htmlFor={step.id}
                        className={`text-sm ${step.completed ? "line-through text-muted-foreground" : ""}`}
                      >
                        {step.title}
                      </label>
                    </div>
                  ))}
                  <Button variant="ghost" size="sm" className="gap-1 mt-1">
                    <Plus className="h-3 w-3" />
                    Add Step
                  </Button>
                </div>
              </div>

              <div className="space-y-2">
                <h4 className="text-sm font-medium">Resources</h4>
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm">
                    <LinkIcon className="h-3 w-3 text-primary" />
                    <a href="#" className="text-primary hover:underline">
                      Official Documentation
                    </a>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <LinkIcon className="h-3 w-3 text-primary" />
                    <a href="#" className="text-primary hover:underline">
                      Tutorial Video
                    </a>
                  </div>
                  <Button variant="ghost" size="sm" className="gap-1 mt-1">
                    <Plus className="h-3 w-3" />
                    Add Resource
                  </Button>
                </div>
              </div>
            </div>
          </CardContent>
        </CollapsibleContent>
      </Collapsible>
    </Card>
  )
}
