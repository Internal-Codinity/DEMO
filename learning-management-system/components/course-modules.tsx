"use client"

import { useState } from "react"
import Link from "next/link"
import { ChevronDown, ChevronRight, FileText, ListChecks, PlayCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import { getCourseModules } from "@/lib/data"

interface CourseModulesProps {
  courseId: string
}

export function CourseModules({ courseId }: CourseModulesProps) {
  const modules = getCourseModules(courseId)
  const [expandedModules, setExpandedModules] = useState<string[]>([modules[0]?.id || ""])

  const toggleModule = (moduleId: string) => {
    setExpandedModules((prev) => (prev.includes(moduleId) ? prev.filter((id) => id !== moduleId) : [...prev, moduleId]))
  }

  const getContentIcon = (type: string) => {
    switch (type) {
      case "video":
        return <PlayCircle className="h-4 w-4" />
      case "article":
        return <FileText className="h-4 w-4" />
      case "quiz":
        return <ListChecks className="h-4 w-4" />
      default:
        return <FileText className="h-4 w-4" />
    }
  }

  return (
    <div className="space-y-4">
      {modules.map((module) => (
        <div key={module.id} className="border rounded-md overflow-hidden">
          <div
            className="flex items-center justify-between p-4 cursor-pointer bg-muted/50"
            onClick={() => toggleModule(module.id)}
          >
            <div className="flex items-center gap-2">
              {expandedModules.includes(module.id) ? (
                <ChevronDown className="h-4 w-4" />
              ) : (
                <ChevronRight className="h-4 w-4" />
              )}
              <h3 className="font-medium">{module.title}</h3>
              <Badge variant="outline" className="ml-2">
                {module.lessons.length} lessons
              </Badge>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm text-muted-foreground">
                {module.completedLessons}/{module.lessons.length} completed
              </span>
              <Progress value={(module.completedLessons / module.lessons.length) * 100} className="w-20 h-2" />
            </div>
          </div>

          {expandedModules.includes(module.id) && (
            <div className="divide-y">
              {module.lessons.map((lesson, index) => (
                <div
                  key={lesson.id}
                  className={cn("p-4 flex items-center gap-4", lesson.completed ? "bg-muted/20" : "")}
                >
                  <div className="flex-shrink-0 w-6 text-center text-sm text-muted-foreground">{index + 1}</div>
                  <div className="flex-shrink-0 w-6 text-center">{getContentIcon(lesson.type)}</div>
                  <div className="flex-1">
                    <h4 className={cn("font-medium", lesson.completed && "text-muted-foreground")}>{lesson.title}</h4>
                    <p className="text-xs text-muted-foreground">
                      {lesson.duration} • {lesson.type}
                    </p>
                  </div>
                  <Button variant={lesson.completed ? "outline" : "default"} size="sm" asChild>
                    <Link href={`/courses/${courseId}/lessons/${lesson.id}`}>
                      {lesson.completed ? "Review" : "Start"}
                    </Link>
                  </Button>
                </div>
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  )
}
