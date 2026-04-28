import { BookOpen, Calendar, Clock, Users } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import type { LearningPath } from "../data/learning-paths"

interface LearningPathCardProps {
  learningPath: LearningPath
  progress?: number // 0-100
  variant?: "default" | "compact"
}

export default function LearningPathCard({ learningPath, progress, variant = "default" }: LearningPathCardProps) {
  // Get level color
  const getLevelColor = (level: string) => {
    switch (level) {
      case "beginner":
        return "bg-green-500"
      case "intermediate":
        return "bg-blue-500"
      case "advanced":
        return "bg-purple-500"
      default:
        return "bg-gray-500"
    }
  }

  if (variant === "compact") {
    return (
      <Card className="overflow-hidden transition-all hover:shadow-md">
        <div className="flex flex-col sm:flex-row">
          <div className="relative w-full sm:w-1/3 h-40 sm:h-auto">
            <img
              src={learningPath.thumbnail || "/placeholder.svg"}
              alt={learningPath.title}
              className="w-full h-full object-cover"
            />
            <Badge className={`absolute top-2 left-2 ${getLevelColor(learningPath.level)}`}>
              {learningPath.level.charAt(0).toUpperCase() + learningPath.level.slice(1)}
            </Badge>
          </div>
          <div className="flex flex-col justify-between p-4 sm:w-2/3">
            <div>
              <h3 className="font-semibold text-foreground line-clamp-1">{learningPath.title}</h3>
              <p className="text-muted text-sm line-clamp-2 mt-1">{learningPath.description}</p>
              {progress !== undefined && (
                <div className="mt-2">
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span>Progress</span>
                    <span>{progress}%</span>
                  </div>
                  <Progress value={progress} className="h-1" />
                </div>
              )}
            </div>
            <div className="flex items-center justify-between mt-3 text-xs text-muted">
              <div className="flex items-center">
                <Calendar className="h-3 w-3 mr-1" />
                {learningPath.duration.weeks} weeks
              </div>
              <div className="flex items-center">
                <Clock className="h-3 w-3 mr-1" />
                {learningPath.duration.hoursPerWeek} hrs/week
              </div>
              <div className="flex items-center">
                <BookOpen className="h-3 w-3 mr-1" />
                {learningPath.milestones.length} milestones
              </div>
            </div>
          </div>
        </div>
      </Card>
    )
  }

  return (
    <Card className="overflow-hidden transition-all hover:shadow-md">
      <div className="relative">
        <img
          src={learningPath.thumbnail || "/placeholder.svg"}
          alt={learningPath.title}
          className="w-full h-48 object-cover"
        />
        <Badge className={`absolute top-2 left-2 ${getLevelColor(learningPath.level)}`}>
          {learningPath.level.charAt(0).toUpperCase() + learningPath.level.slice(1)}
        </Badge>
        {learningPath.certificate && (
          <Badge variant="outline" className="absolute top-2 right-2 bg-background">
            Certificate
          </Badge>
        )}
      </div>
      <CardContent className="p-4">
        <div className="flex flex-wrap gap-1 mb-2">
          {learningPath.techStacks.slice(0, 3).map((techId) => (
            <Badge key={techId} variant="secondary" className="text-xs">
              {techId}
            </Badge>
          ))}
        </div>
        <h3 className="font-semibold text-foreground line-clamp-2 h-12">{learningPath.title}</h3>
        <p className="text-muted text-sm line-clamp-2 mt-2 h-10">{learningPath.description}</p>

        <div className="grid grid-cols-3 gap-2 mt-4 text-center">
          <div className="bg-muted/30 rounded-lg p-2">
            <div className="text-lg font-semibold">{learningPath.duration.weeks}</div>
            <div className="text-xs text-muted">Weeks</div>
          </div>
          <div className="bg-muted/30 rounded-lg p-2">
            <div className="text-lg font-semibold">{learningPath.duration.hoursPerWeek}</div>
            <div className="text-xs text-muted">Hours/Week</div>
          </div>
          <div className="bg-muted/30 rounded-lg p-2">
            <div className="text-lg font-semibold">{learningPath.milestones.length}</div>
            <div className="text-xs text-muted">Milestones</div>
          </div>
        </div>

        {progress !== undefined && (
          <div className="mt-4">
            <div className="flex items-center justify-between text-sm mb-1">
              <span className="font-medium">Your Progress</span>
              <span>{progress}%</span>
            </div>
            <Progress value={progress} className="h-2" />
          </div>
        )}
      </CardContent>
      <CardFooter className="p-4 pt-0 flex items-center justify-between border-t border-border mt-4">
        <div className="flex items-center text-sm text-muted">
          <Users className="h-4 w-4 mr-1" />
          {learningPath.enrolledStudents.toLocaleString()} students
        </div>
        <Button size="sm">{progress !== undefined ? "Continue" : "Enroll"}</Button>
      </CardFooter>
    </Card>
  )
}
