import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Clock, FileText, PlayCircle, ListChecks } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

const scheduleItems = [
  {
    time: "09:00 AM",
    title: "Database Normalization",
    type: "video",
    duration: "30 min",
    href: "/courses/database-design/normalization",
    icon: PlayCircle,
  },
  {
    time: "10:00 AM",
    title: "SQL Joins Deep Dive",
    type: "article",
    duration: "20 min",
    href: "/articles/sql-joins",
    icon: FileText,
  },
  {
    time: "11:30 AM",
    title: "Database Quiz",
    type: "quiz",
    duration: "15 min",
    href: "/quizzes/database-fundamentals",
    icon: ListChecks,
  },
]

export function TodaySchedule() {
  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="text-lg">Today's Schedule</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {scheduleItems.map((item, index) => (
            <div key={index} className="flex items-start gap-3">
              <div className="flex flex-col items-center">
                <div className="text-xs font-medium">{item.time}</div>
                <div className="mt-1 h-full w-px bg-border" />
              </div>
              <div className="flex-1 rounded-md border p-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <item.icon className="h-4 w-4 text-primary" />
                    <span className="text-xs text-muted-foreground capitalize">{item.type}</span>
                  </div>
                  <span className="flex items-center text-xs text-muted-foreground">
                    <Clock className="mr-1 h-3 w-3" />
                    {item.duration}
                  </span>
                </div>
                <div className="mt-1 font-medium">{item.title}</div>
                <Button asChild size="sm" className="mt-2 w-full">
                  <Link href={item.href}>Start</Link>
                </Button>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
