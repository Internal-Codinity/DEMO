import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { BookOpen, Clock, Award, BarChart } from "lucide-react"

export function LearningStats() {
  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="text-lg">Learning Stats</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 gap-4">
          <div className="flex flex-col items-center justify-center p-3 border rounded-md">
            <BookOpen className="h-5 w-5 text-primary mb-1" />
            <span className="text-xl font-bold">4</span>
            <span className="text-xs text-muted-foreground">Active Courses</span>
          </div>
          <div className="flex flex-col items-center justify-center p-3 border rounded-md">
            <Clock className="h-5 w-5 text-primary mb-1" />
            <span className="text-xl font-bold">12.5h</span>
            <span className="text-xs text-muted-foreground">This Week</span>
          </div>
          <div className="flex flex-col items-center justify-center p-3 border rounded-md">
            <Award className="h-5 w-5 text-primary mb-1" />
            <span className="text-xl font-bold">8</span>
            <span className="text-xs text-muted-foreground">Quizzes Passed</span>
          </div>
          <div className="flex flex-col items-center justify-center p-3 border rounded-md">
            <BarChart className="h-5 w-5 text-primary mb-1" />
            <span className="text-xl font-bold">87%</span>
            <span className="text-xs text-muted-foreground">Avg. Score</span>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
