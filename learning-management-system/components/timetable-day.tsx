import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { PlayCircle, FileText, ListChecks, PenTool, MoreHorizontal } from "lucide-react"
import Link from "next/link"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

interface TimetableDayProps {
  date?: Date
}

export function TimetableDay({ date = new Date() }: TimetableDayProps) {
  const formattedDate = date.toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  })

  // Mock schedule data
  const scheduleItems = [
    {
      id: "item1",
      startTime: "09:00",
      endTime: "09:30",
      title: "Database Normalization",
      type: "video",
      course: "Database Design Fundamentals",
      href: "/courses/database-design/normalization",
      icon: PlayCircle,
      color: "bg-blue-100 border-blue-300",
    },
    {
      id: "item2",
      startTime: "10:00",
      endTime: "10:20",
      title: "SQL Joins Deep Dive",
      type: "article",
      course: "Database Design Fundamentals",
      href: "/articles/sql-joins",
      icon: FileText,
      color: "bg-green-100 border-green-300",
    },
    {
      id: "item3",
      startTime: "11:30",
      endTime: "11:45",
      title: "Database Quiz",
      type: "quiz",
      course: "Database Design Fundamentals",
      href: "/quizzes/database-fundamentals",
      icon: ListChecks,
      color: "bg-purple-100 border-purple-300",
    },
    {
      id: "item4",
      startTime: "14:00",
      endTime: "14:30",
      title: "JavaScript Promises",
      type: "video",
      course: "Advanced JavaScript",
      href: "/courses/advanced-javascript/promises",
      icon: PlayCircle,
      color: "bg-blue-100 border-blue-300",
    },
    {
      id: "item5",
      startTime: "15:30",
      endTime: "16:00",
      title: "Review Session",
      type: "notes",
      course: "Study Time",
      href: "/notes",
      icon: PenTool,
      color: "bg-amber-100 border-amber-300",
    },
  ]

  // Generate time slots for the day (9 AM to 6 PM)
  const timeSlots = Array.from({ length: 10 }, (_, i) => {
    const hour = i + 9
    return `${hour.toString().padStart(2, "0")}:00`
  })

  return (
    <Card>
      <CardContent className="p-6">
        <h2 className="text-xl font-bold mb-4">{formattedDate}</h2>

        <div className="space-y-2">
          {timeSlots.map((time, index) => {
            const itemsAtThisHour = scheduleItems.filter((item) => {
              const itemHour = Number.parseInt(item.startTime.split(":")[0])
              return itemHour === Number.parseInt(time.split(":")[0])
            })

            return (
              <div key={index} className="grid grid-cols-[80px_1fr] gap-4">
                <div className="text-sm text-muted-foreground pt-2">{time}</div>
                <div className="space-y-2">
                  {itemsAtThisHour.map((item) => (
                    <div key={item.id} className={`border-l-4 rounded-md p-3 ${item.color}`}>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <item.icon className="h-4 w-4 text-primary" />
                          <span className="text-xs text-muted-foreground capitalize">{item.type}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-xs text-muted-foreground">
                            {item.startTime} - {item.endTime}
                          </span>
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="icon" className="h-6 w-6">
                                <MoreHorizontal className="h-4 w-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuItem>Reschedule</DropdownMenuItem>
                              <DropdownMenuItem>Mark as Complete</DropdownMenuItem>
                              <DropdownMenuItem>Remove</DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </div>
                      </div>
                      <div className="mt-1">
                        <h4 className="font-medium">{item.title}</h4>
                        <p className="text-xs text-muted-foreground">{item.course}</p>
                      </div>
                      <Button asChild size="sm" className="mt-2 w-full">
                        <Link href={item.href}>Start</Link>
                      </Button>
                    </div>
                  ))}
                  {itemsAtThisHour.length === 0 && (
                    <div className="border border-dashed rounded-md p-3 text-center text-sm text-muted-foreground">
                      <Button variant="ghost" size="sm">
                        + Add Task
                      </Button>
                    </div>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}
