import { Clock, Code, GitFork, Star } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import type { Project } from "../data/projects"

interface ProjectCardProps {
  project: Project
  variant?: "default" | "compact"
}

export default function ProjectCard({ project, variant = "default" }: ProjectCardProps) {
  // Get difficulty color
  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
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
              src={project.thumbnail || "/placeholder.svg"}
              alt={project.title}
              className="w-full h-full object-cover"
            />
            <Badge className={`absolute top-2 left-2 ${getDifficultyColor(project.difficulty)}`}>
              {project.difficulty.charAt(0).toUpperCase() + project.difficulty.slice(1)}
            </Badge>
          </div>
          <div className="flex flex-col justify-between p-4 sm:w-2/3">
            <div>
              <div className="flex items-center justify-between mb-2">
                <div className="flex space-x-1">
                  {project.techStacks.slice(0, 2).map((techId) => (
                    <Badge key={techId} variant="secondary" className="text-xs">
                      {techId}
                    </Badge>
                  ))}
                </div>
                <div className="flex items-center text-muted text-sm">
                  <Clock className="h-3 w-3 mr-1" />
                  {project.estimatedHours}h
                </div>
              </div>
              <h3 className="font-semibold text-foreground line-clamp-1">{project.title}</h3>
              <p className="text-muted text-sm line-clamp-2 mt-1">{project.description}</p>
            </div>
            <div className="flex items-center justify-between mt-3 text-xs text-muted">
              <div className="flex items-center">
                <Code className="h-3 w-3 mr-1" />
                {project.milestones.length} milestones
              </div>
              <div className="flex items-center">
                <GitFork className="h-3 w-3 mr-1" />
                {project.submissions.length} submissions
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
        <img src={project.thumbnail || "/placeholder.svg"} alt={project.title} className="w-full h-48 object-cover" />
        <Badge className={`absolute top-2 left-2 ${getDifficultyColor(project.difficulty)}`}>
          {project.difficulty.charAt(0).toUpperCase() + project.difficulty.slice(1)}
        </Badge>
        <Badge variant="outline" className="absolute top-2 right-2 bg-background">
          {project.estimatedHours} hours
        </Badge>
      </div>
      <CardContent className="p-4">
        <div className="flex flex-wrap gap-1 mb-2">
          {project.techStacks.slice(0, 3).map((techId) => (
            <Badge key={techId} variant="secondary" className="text-xs">
              {techId}
            </Badge>
          ))}
        </div>
        <h3 className="font-semibold text-foreground line-clamp-2 h-12">{project.title}</h3>
        <p className="text-muted text-sm line-clamp-2 mt-2 h-10">{project.description}</p>
        <div className="flex items-center mt-3 text-sm">
          <img src={"/placeholder.svg?height=24&width=24"} alt="Creator" className="w-6 h-6 rounded-full mr-2" />
          <span className="text-muted">Creator Name</span>
        </div>
      </CardContent>
      <CardFooter className="p-4 pt-0 flex items-center justify-between">
        <div className="flex items-center space-x-4 text-xs text-muted">
          <div className="flex items-center">
            <Star className="h-3 w-3 mr-1" />
            {project.featured ? "Featured" : "Standard"}
          </div>
          <div className="flex items-center">
            <GitFork className="h-3 w-3 mr-1" />
            {project.submissions.length} submissions
          </div>
        </div>
        <Button size="sm">Start Project</Button>
      </CardFooter>
    </Card>
  )
}
