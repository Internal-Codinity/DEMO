import { Card, CardContent } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import type { Roadmap } from "@/types"

interface RoadmapCardProps {
  roadmap: Roadmap
}

export function RoadmapCard({ roadmap }: RoadmapCardProps) {
  const completedModules = roadmap.modules.filter((module) => module.status === "completed").length
  const totalModules = roadmap.modules.length
  const progressPercentage = Math.round((completedModules / totalModules) * 100)

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="font-semibold">{roadmap.title}</h3>
          <p className="text-sm text-muted-foreground">{roadmap.description}</p>
        </div>
        <Badge variant={roadmap.type === "frontend" ? "default" : roadmap.type === "backend" ? "secondary" : "outline"}>
          {roadmap.type}
        </Badge>
      </div>

      <div className="space-y-1">
        <div className="flex items-center justify-between text-sm">
          <span>Progress</span>
          <span>{progressPercentage}%</span>
        </div>
        <Progress value={progressPercentage} />
      </div>

      <div className="grid grid-cols-2 gap-2">
        {roadmap.modules.slice(0, 4).map((module) => (
          <Card key={module.id} className={`border ${module.status === "completed" ? "bg-primary/5" : ""}`}>
            <CardContent className="p-2">
              <div className="flex items-center gap-2">
                <div
                  className={`h-2 w-2 rounded-full ${
                    module.status === "completed"
                      ? "bg-primary"
                      : module.status === "in-progress"
                        ? "bg-amber-500"
                        : "bg-muted"
                  }`}
                />
                <span className="text-xs truncate">{module.title}</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {roadmap.modules.length > 4 && (
        <p className="text-xs text-center text-muted-foreground">+{roadmap.modules.length - 4} more modules</p>
      )}
    </div>
  )
}
