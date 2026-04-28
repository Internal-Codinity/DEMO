import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Clock, Award, BarChartHorizontal, Calendar } from "lucide-react"

interface CourseInfoProps {
  course: any
}

export function CourseInfo({ course }: CourseInfoProps) {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Course Overview</CardTitle>
          <CardDescription>Key information about this course</CardDescription>
        </CardHeader>
        <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex items-center gap-3">
            <Clock className="h-5 w-5 text-primary" />
            <div>
              <p className="text-sm font-medium">Total Duration</p>
              <p className="text-sm text-muted-foreground">{course.duration}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Award className="h-5 w-5 text-primary" />
            <div>
              <p className="text-sm font-medium">Difficulty Level</p>
              <p className="text-sm text-muted-foreground">{course.level}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <BarChartHorizontal className="h-5 w-5 text-primary" />
            <div>
              <p className="text-sm font-medium">Total Modules</p>
              <p className="text-sm text-muted-foreground">{course.moduleCount} modules</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Calendar className="h-5 w-5 text-primary" />
            <div>
              <p className="text-sm font-medium">Last Updated</p>
              <p className="text-sm text-muted-foreground">{course.lastUpdated}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Course Description</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm">{course.fullDescription}</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>What You'll Learn</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="list-disc pl-5 space-y-2">
            {course.learningOutcomes.map((outcome: string, index: number) => (
              <li key={index} className="text-sm">
                {outcome}
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Requirements</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="list-disc pl-5 space-y-2">
            {course.requirements.map((requirement: string, index: number) => (
              <li key={index} className="text-sm">
                {requirement}
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>
    </div>
  )
}
