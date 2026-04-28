import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { CheckCircle, Circle, Clock, ArrowUp } from "lucide-react"
import { roadmaps } from "@/mock-data/roadmaps"

export default function RoadmapsPage() {
  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold mb-2">Public Roadmaps</h1>
          <p className="text-muted">Track project progress and upcoming milestones from the community.</p>
        </div>
        <Button className="button-primary text-white">Create Roadmap</Button>
      </div>

      {roadmaps.map((roadmap) => (
        <div key={roadmap.id} className="space-y-6">
          <div className="flex justify-between items-center">
            <h2 className="text-2xl font-semibold">{roadmap.projectName}</h2>
            <Button variant="outline" size="sm">
              View Project
            </Button>
          </div>

          <div className="flex overflow-x-auto gap-6 pb-4">
            {roadmap.milestones.map((milestone) => {
              const tasksCompleted = milestone.tasks.filter((t) => t.status === "completed").length
              const totalTasks = milestone.tasks.length
              const progressPercentage = Math.round((tasksCompleted / totalTasks) * 100)

              return (
                <Card key={milestone.id} className="min-w-[300px] max-w-[350px]">
                  <CardHeader className="p-4 pb-0">
                    <div className="flex justify-between items-start gap-2">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <StatusIcon status={milestone.status} />
                          <h3 className="font-semibold">{milestone.title}</h3>
                        </div>
                        <div className="flex items-center gap-1 text-sm text-muted">
                          <Badge variant={milestone.status === "completed" ? "default" : "outline"}>
                            {formatStatus(milestone.status)}
                          </Badge>
                          {milestone.status === "completed" ? (
                            <span>Completed {milestone.completedDate}</span>
                          ) : (
                            <span>Due {milestone.dueDate}</span>
                          )}
                        </div>
                      </div>

                      <Button variant="ghost" size="sm" className="flex items-center gap-1 text-muted">
                        <ArrowUp className="h-4 w-4" />
                        <span>{milestone.upvotes}</span>
                      </Button>
                    </div>
                  </CardHeader>

                  <CardContent className="p-4 space-y-4">
                    <p className="text-muted text-sm">{milestone.description}</p>

                    <div className="space-y-2">
                      <div className="flex justify-between items-center text-sm">
                        <span>
                          {tasksCompleted} of {totalTasks} tasks completed
                        </span>
                        <span className="font-medium">{progressPercentage}%</span>
                      </div>
                      <Progress value={progressPercentage} className="h-2" />
                    </div>

                    <div className="space-y-2">
                      {milestone.tasks.map((task) => (
                        <div key={task.id} className="flex items-center gap-2 text-sm">
                          <StatusIcon status={task.status} size={16} />
                          <span className={task.status === "completed" ? "line-through text-muted" : ""}>
                            {task.title}
                          </span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      ))}
    </div>
  )
}

function StatusIcon({ status, size = 20 }: { status: string; size?: number }) {
  if (status === "completed") {
    return <CheckCircle className="h-5 w-5 text-green-500" style={{ width: size, height: size }} />
  } else if (status === "in-progress") {
    return <Clock className="h-5 w-5 text-accent-blue" style={{ width: size, height: size }} />
  } else {
    return <Circle className="h-5 w-5 text-muted" style={{ width: size, height: size }} />
  }
}

function formatStatus(status: string) {
  switch (status) {
    case "completed":
      return "Completed"
    case "in-progress":
      return "In Progress"
    case "not-started":
      return "Planned"
    default:
      return status
  }
}
