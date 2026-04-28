import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Search, Filter, ListChecks, Clock, Award, BarChart } from "lucide-react"
import Link from "next/link"

export default function QuizzesPage() {
  return (
    <div className="container py-6 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">Quizzes</h1>
        <div className="flex gap-2">
          <div className="relative">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input type="search" placeholder="Search quizzes..." className="pl-8 w-[250px]" />
          </div>
          <Button variant="outline" size="icon">
            <Filter className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-lg">Quiz Stats</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-4">
              <div className="flex flex-col items-center justify-center p-3 border rounded-md">
                <ListChecks className="h-5 w-5 text-primary mb-1" />
                <span className="text-xl font-bold">24</span>
                <span className="text-xs text-muted-foreground">Total Quizzes</span>
              </div>
              <div className="flex flex-col items-center justify-center p-3 border rounded-md">
                <Clock className="h-5 w-5 text-primary mb-1" />
                <span className="text-xl font-bold">8</span>
                <span className="text-xs text-muted-foreground">Completed</span>
              </div>
              <div className="flex flex-col items-center justify-center p-3 border rounded-md">
                <Award className="h-5 w-5 text-primary mb-1" />
                <span className="text-xl font-bold">87%</span>
                <span className="text-xs text-muted-foreground">Avg. Score</span>
              </div>
              <div className="flex flex-col items-center justify-center p-3 border rounded-md">
                <BarChart className="h-5 w-5 text-primary mb-1" />
                <span className="text-xl font-bold">2</span>
                <span className="text-xs text-muted-foreground">Due Soon</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="md:col-span-3">
          <Tabs defaultValue="upcoming">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="upcoming">Upcoming</TabsTrigger>
              <TabsTrigger value="completed">Completed</TabsTrigger>
              <TabsTrigger value="all">All Quizzes</TabsTrigger>
            </TabsList>

            <TabsContent value="upcoming" className="space-y-4 pt-4">
              <Card>
                <CardHeader className="pb-2">
                  <div className="flex justify-between">
                    <div>
                      <CardTitle>Database Fundamentals</CardTitle>
                      <CardDescription>Database Design Course</CardDescription>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-medium text-red-500">Due Today</div>
                      <div className="text-xs text-muted-foreground">10 questions • 15 min</div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="pb-4">
                  <p className="text-sm text-muted-foreground mb-4">
                    Test your knowledge of database normalization, SQL joins, and indexing.
                  </p>
                  <Button asChild>
                    <Link href="/quizzes/database-fundamentals">Start Quiz</Link>
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-2">
                  <div className="flex justify-between">
                    <div>
                      <CardTitle>JavaScript Advanced Concepts</CardTitle>
                      <CardDescription>Advanced JavaScript Course</CardDescription>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-medium">Due Tomorrow</div>
                      <div className="text-xs text-muted-foreground">15 questions • 20 min</div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="pb-4">
                  <p className="text-sm text-muted-foreground mb-4">
                    Test your knowledge of promises, async/await, closures, and prototypes.
                  </p>
                  <Button asChild>
                    <Link href="/quizzes/js-advanced">Start Quiz</Link>
                  </Button>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="completed" className="space-y-4 pt-4">
              <Card>
                <CardHeader className="pb-2">
                  <div className="flex justify-between">
                    <div>
                      <CardTitle>HTML & CSS Basics</CardTitle>
                      <CardDescription>Web Development Fundamentals</CardDescription>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-medium text-green-500">92% Score</div>
                      <div className="text-xs text-muted-foreground">Completed 3 days ago</div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="pb-4">
                  <p className="text-sm text-muted-foreground mb-4">You answered 11/12 questions correctly.</p>
                  <div className="flex gap-2">
                    <Button variant="outline" asChild>
                      <Link href="/quizzes/html-css/review">Review Answers</Link>
                    </Button>
                    <Button variant="outline" asChild>
                      <Link href="/quizzes/html-css">Retake Quiz</Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-2">
                  <div className="flex justify-between">
                    <div>
                      <CardTitle>Git Fundamentals</CardTitle>
                      <CardDescription>Version Control Basics</CardDescription>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-medium text-green-500">85% Score</div>
                      <div className="text-xs text-muted-foreground">Completed 1 week ago</div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="pb-4">
                  <p className="text-sm text-muted-foreground mb-4">You answered 17/20 questions correctly.</p>
                  <div className="flex gap-2">
                    <Button variant="outline" asChild>
                      <Link href="/quizzes/git/review">Review Answers</Link>
                    </Button>
                    <Button variant="outline" asChild>
                      <Link href="/quizzes/git">Retake Quiz</Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="all" className="pt-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle>Database Fundamentals</CardTitle>
                    <CardDescription>Database Design Course</CardDescription>
                  </CardHeader>
                  <CardContent className="pb-4">
                    <div className="flex justify-between text-sm mb-2">
                      <span>Due Today</span>
                      <span>10 questions</span>
                    </div>
                    <Button className="w-full" asChild>
                      <Link href="/quizzes/database-fundamentals">Start Quiz</Link>
                    </Button>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle>JavaScript Advanced Concepts</CardTitle>
                    <CardDescription>Advanced JavaScript Course</CardDescription>
                  </CardHeader>
                  <CardContent className="pb-4">
                    <div className="flex justify-between text-sm mb-2">
                      <span>Due Tomorrow</span>
                      <span>15 questions</span>
                    </div>
                    <Button className="w-full" asChild>
                      <Link href="/quizzes/js-advanced">Start Quiz</Link>
                    </Button>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle>HTML & CSS Basics</CardTitle>
                    <CardDescription>Web Development Fundamentals</CardDescription>
                  </CardHeader>
                  <CardContent className="pb-4">
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-green-500">92% Score</span>
                      <span>Completed</span>
                    </div>
                    <Button className="w-full" variant="outline" asChild>
                      <Link href="/quizzes/html-css/review">Review Quiz</Link>
                    </Button>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle>Git Fundamentals</CardTitle>
                    <CardDescription>Version Control Basics</CardDescription>
                  </CardHeader>
                  <CardContent className="pb-4">
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-green-500">85% Score</span>
                      <span>Completed</span>
                    </div>
                    <Button className="w-full" variant="outline" asChild>
                      <Link href="/quizzes/git/review">Review Quiz</Link>
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  )
}
