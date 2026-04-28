import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ListChecks } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

const upcomingQuizzes = [
  {
    title: "Database Fundamentals",
    dueDate: "Today",
    questions: 10,
    href: "/quizzes/database-fundamentals",
  },
  {
    title: "JavaScript Advanced Concepts",
    dueDate: "Tomorrow",
    questions: 15,
    href: "/quizzes/js-advanced",
  },
]

export function UpcomingQuizzes() {
  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="text-lg">Upcoming Quizzes</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {upcomingQuizzes.map((quiz, index) => (
            <div key={index} className="p-3 rounded-md border">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <ListChecks className="h-4 w-4 text-primary" />
                  <span className="text-sm font-medium">{quiz.title}</span>
                </div>
              </div>
              <div className="mt-1 flex justify-between text-xs text-muted-foreground">
                <span>Due: {quiz.dueDate}</span>
                <span>{quiz.questions} questions</span>
              </div>
              <Button asChild size="sm" className="mt-2 w-full">
                <Link href={quiz.href}>Take Quiz</Link>
              </Button>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
