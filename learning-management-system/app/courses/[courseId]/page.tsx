import { notFound } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import { CourseModules } from "@/components/course-modules"
import { CourseInfo } from "@/components/course-info"
import { getCourse } from "@/lib/data"

interface CoursePageProps {
  params: {
    courseId: string
  }
}

export default function CoursePage({ params }: CoursePageProps) {
  const course = getCourse(params.courseId)

  if (!course) {
    notFound()
  }

  return (
    <div className="container py-6 space-y-6">
      <div className="flex flex-col md:flex-row gap-6">
        <div className="flex-1 space-y-6">
          <div className="space-y-2">
            <h1 className="text-3xl font-bold">{course.title}</h1>
            <p className="text-muted-foreground">{course.description}</p>
            <div className="flex items-center gap-2 mt-4">
              <Progress value={course.progress} className="h-2 flex-1" />
              <span className="text-sm font-medium">{course.progress}% complete</span>
            </div>
          </div>

          <Tabs defaultValue="modules">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="modules">Modules</TabsTrigger>
              <TabsTrigger value="info">Course Info</TabsTrigger>
              <TabsTrigger value="notes">My Notes</TabsTrigger>
            </TabsList>
            <TabsContent value="modules" className="space-y-4 pt-4">
              <CourseModules courseId={params.courseId} />
            </TabsContent>
            <TabsContent value="info" className="pt-4">
              <CourseInfo course={course} />
            </TabsContent>
            <TabsContent value="notes" className="pt-4">
              <Card>
                <CardHeader>
                  <CardTitle>Course Notes</CardTitle>
                  <CardDescription>All your notes for this course</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-center text-muted-foreground py-8">
                    You haven't taken any notes for this course yet.
                  </p>
                  <Button className="w-full">Create First Note</Button>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  )
}
