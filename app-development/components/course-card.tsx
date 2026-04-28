import { Clock, Users, Star, Calendar } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import type { Course } from "../data/courses"

interface CourseCardProps {
  course: Course
  variant?: "default" | "compact"
}

export default function CourseCard({ course, variant = "default" }: CourseCardProps) {
  // Format duration from minutes to hours and minutes
  const formatDuration = (minutes: number) => {
    const hours = Math.floor(minutes / 60)
    const mins = minutes % 60
    return `${hours}h ${mins > 0 ? `${mins}m` : ""}`
  }

  if (variant === "compact") {
    return (
      <Card className="overflow-hidden transition-all hover:shadow-md">
        <div className="flex flex-col sm:flex-row">
          <div className="relative w-full sm:w-1/3 h-40 sm:h-auto">
            <img
              src={course.thumbnail || "/placeholder.svg"}
              alt={course.title}
              className="w-full h-full object-cover"
            />
            {course.type === "cohort" && <Badge className="absolute top-2 left-2 bg-accent-purple">Cohort</Badge>}
          </div>
          <div className="flex flex-col justify-between p-4 sm:w-2/3">
            <div>
              <div className="flex items-center justify-between mb-2">
                <div className="flex space-x-1">
                  {course.tags.slice(0, 2).map((tag) => (
                    <Badge key={tag} variant="secondary" className="text-xs">
                      {tag}
                    </Badge>
                  ))}
                </div>
                <div className="flex items-center text-muted text-sm">
                  <Star className="h-3 w-3 text-accent-orange mr-1" />
                  {course.rating}
                </div>
              </div>
              <h3 className="font-semibold text-foreground line-clamp-1">{course.title}</h3>
              <p className="text-muted text-sm line-clamp-2 mt-1">{course.description}</p>
            </div>
            <div className="flex items-center justify-between mt-3 text-xs text-muted">
              <div className="flex items-center">
                <Clock className="h-3 w-3 mr-1" />
                {formatDuration(course.totalDuration)}
              </div>
              <div className="flex items-center">
                <Users className="h-3 w-3 mr-1" />
                {course.enrolledStudents} students
              </div>
              {course.type === "cohort" && course.startDate && (
                <div className="flex items-center">
                  <Calendar className="h-3 w-3 mr-1" />
                  {new Date(course.startDate).toLocaleDateString()}
                </div>
              )}
            </div>
          </div>
        </div>
      </Card>
    )
  }

  return (
    <Card className="overflow-hidden transition-all hover:shadow-md">
      <div className="relative">
        <img src={course.thumbnail || "/placeholder.svg"} alt={course.title} className="w-full h-48 object-cover" />
        {course.type === "cohort" && <Badge className="absolute top-2 left-2 bg-accent-purple">Cohort</Badge>}
        {course.price === null ? (
          <Badge className="absolute top-2 right-2 bg-accent-orange">Free</Badge>
        ) : (
          <Badge className="absolute top-2 right-2 bg-accent-blue">${course.price}</Badge>
        )}
      </div>
      <CardContent className="p-4">
        <div className="flex flex-wrap gap-1 mb-2">
          {course.tags.slice(0, 3).map((tag) => (
            <Badge key={tag} variant="secondary" className="text-xs">
              {tag}
            </Badge>
          ))}
        </div>
        <h3 className="font-semibold text-foreground line-clamp-2 h-12">{course.title}</h3>
        <p className="text-muted text-sm line-clamp-2 mt-2 h-10">{course.description}</p>
        <div className="flex items-center mt-3 text-sm">
          <img src={"/placeholder.svg?height=24&width=24"} alt="Instructor" className="w-6 h-6 rounded-full mr-2" />
          <span className="text-muted">{course.instructorDetails?.name || "Instructor"}</span>
        </div>
      </CardContent>
      <CardFooter className="p-4 pt-0 flex items-center justify-between text-xs text-muted">
        <div className="flex items-center">
          <Clock className="h-3 w-3 mr-1" />
          {formatDuration(course.totalDuration)}
        </div>
        <div className="flex items-center">
          <Users className="h-3 w-3 mr-1" />
          {course.enrolledStudents}
        </div>
        <div className="flex items-center">
          <Star className="h-3 w-3 text-accent-orange mr-1" />
          {course.rating} ({course.reviews})
        </div>
      </CardFooter>
    </Card>
  )
}
