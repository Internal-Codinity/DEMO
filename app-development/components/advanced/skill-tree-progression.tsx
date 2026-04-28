"use client"

import { useState } from "react"
import { TreePine, Lock, CheckCircle, Star } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

interface SkillNode {
  id: string
  name: string
  description: string
  unlocked: boolean
  completed: boolean
  prerequisites: string[]
  xpCost: number
  level: number
}

export default function SkillTreeProgression() {
  const [skills] = useState<SkillNode[]>([
    {
      id: "js-basics",
      name: "JavaScript Basics",
      description: "Variables, functions, and control flow",
      unlocked: true,
      completed: true,
      prerequisites: [],
      xpCost: 0,
      level: 1,
    },
    {
      id: "dom-manipulation",
      name: "DOM Manipulation",
      description: "Interact with web page elements",
      unlocked: true,
      completed: false,
      prerequisites: ["js-basics"],
      xpCost: 100,
      level: 2,
    },
    {
      id: "react-basics",
      name: "React Fundamentals",
      description: "Components, props, and state",
      unlocked: false,
      completed: false,
      prerequisites: ["dom-manipulation"],
      xpCost: 200,
      level: 3,
    },
  ])

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <TreePine className="h-6 w-6 text-green-600" />
          Skill Tree Progression
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {skills.map((skill) => (
            <Card
              key={skill.id}
              className={`border-2 ${
                skill.completed
                  ? "border-green-300 bg-green-50"
                  : skill.unlocked
                    ? "border-blue-300 bg-blue-50"
                    : "border-gray-300 bg-gray-50"
              }`}
            >
              <CardContent className="p-4">
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-3">
                    <div className="mt-1">
                      {skill.completed ? (
                        <CheckCircle className="h-6 w-6 text-green-500" />
                      ) : skill.unlocked ? (
                        <Star className="h-6 w-6 text-blue-500" />
                      ) : (
                        <Lock className="h-6 w-6 text-gray-400" />
                      )}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-medium">{skill.name}</h3>
                        <Badge variant="outline">Level {skill.level}</Badge>
                      </div>
                      <p className="text-sm text-gray-600 mb-2">{skill.description}</p>
                      {skill.prerequisites.length > 0 && (
                        <p className="text-xs text-gray-500">Prerequisites: {skill.prerequisites.join(", ")}</p>
                      )}
                    </div>
                  </div>
                  <div className="text-right">
                    {skill.xpCost > 0 && (
                      <Badge variant="secondary" className="mb-2">
                        {skill.xpCost} XP
                      </Badge>
                    )}
                    <div>
                      <Button
                        size="sm"
                        disabled={!skill.unlocked || skill.completed}
                        variant={skill.completed ? "outline" : "default"}
                      >
                        {skill.completed ? "Completed" : skill.unlocked ? "Learn" : "Locked"}
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
