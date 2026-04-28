import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { CourseCard } from "@/components/course-card"
import { TodaySchedule } from "@/components/today-schedule"
import { RecentNotes } from "@/components/recent-notes"
import { UpcomingQuizzes } from "@/components/upcoming-quizzes"
import { LearningStats } from "@/components/learning-stats"
import { SystemConnections } from "@/components/system-connections"
import { Badge } from "@/components/ui/badge"
import { Zap } from "lucide-react"

export default function DashboardPage() {
  return (
    <div className="container py-6 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Learning Dashboard</h1>
        <Badge className="flex items-center gap-1">
          <Zap className="h-3 w-3" />
          Learning Streak: 5 Days
        </Badge>
      </div>

      <div className="flex flex-col md:flex-row gap-6">
        <div className="flex-1 space-y-6">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle>Welcome back, John!</CardTitle>
              <CardDescription>Continue where you left off</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <div>
                    <h3 className="font-medium">Database Design Fundamentals</h3>
                    <p className="text-sm text-muted-foreground">Module 3: Normalization</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium">67%</p>
                    <p className="text-xs text-muted-foreground">23 min left</p>
                  </div>
                </div>
                <Progress value={67} className="h-2" />
              </div>
            </CardContent>
          </Card>

          <Tabs defaultValue="inprogress">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="inprogress">In Progress</TabsTrigger>
              <TabsTrigger value="recommended">Recommended</TabsTrigger>
              <TabsTrigger value="completed">Completed</TabsTrigger>
            </TabsList>
            <TabsContent value="inprogress" className="space-y-4 pt-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <CourseCard
                  title="Database Design Fundamentals"
                  description="Learn the core principles of database design"
                  progress={67}
                  image="/placeholder.svg?height=100&width=200"
                  href="/courses/database-design"
                />
                <CourseCard
                  title="Advanced JavaScript"
                  description="Master modern JavaScript patterns and practices"
                  progress={42}
                  image="/placeholder.svg?height=100&width=200"
                  href="/courses/advanced-javascript"
                />
                <CourseCard
                  title="UI/UX Principles"
                  description="Create intuitive and beautiful user interfaces"
                  progress={23}
                  image="/placeholder.svg?height=100&width=200"
                  href="/courses/ui-ux-principles"
                />
                <CourseCard
                  title="Cloud Architecture"
                  description="Design scalable cloud-based systems"
                  progress={12}
                  image="/placeholder.svg?height=100&width=200"
                  href="/courses/cloud-architecture"
                />
              </div>
            </TabsContent>
            <TabsContent value="recommended" className="pt-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <CourseCard
                  title="Machine Learning Basics"
                  description="Introduction to machine learning concepts"
                  progress={0}
                  image="/placeholder.svg?height=100&width=200"
                  href="/courses/ml-basics"
                />
                <CourseCard
                  title="API Design"
                  description="Best practices for RESTful API design"
                  progress={0}
                  image="/placeholder.svg?height=100&width=200"
                  href="/courses/api-design"
                />
              </div>
            </TabsContent>
            <TabsContent value="completed" className="pt-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <CourseCard
                  title="HTML & CSS Fundamentals"
                  description="The building blocks of web development"
                  progress={100}
                  image="/placeholder.svg?height=100&width=200"
                  href="/courses/html-css"
                />
                <CourseCard
                  title="Git Version Control"
                  description="Master Git for effective collaboration"
                  progress={100}
                  image="/placeholder.svg?height=100&width=200"
                  href="/courses/git"
                />
              </div>
            </TabsContent>
          </Tabs>
        </div>

        <div className="w-full md:w-80 space-y-6">
          <TodaySchedule />
          <LearningStats />
          <SystemConnections />
          <RecentNotes />
          <UpcomingQuizzes />
        </div>
      </div>
    </div>
  )
}
