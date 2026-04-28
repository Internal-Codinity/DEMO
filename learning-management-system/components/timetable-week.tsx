import { Card, CardContent } from "@/components/ui/card"
import { PlayCircle, FileText, ListChecks, PenTool } from "lucide-react"

interface TimetableWeekProps {
  date?: Date
}

export function TimetableWeek({ date = new Date() }: TimetableWeekProps) {
  // Get the start of the week (Sunday)
  const startOfWeek = new Date(date)
  startOfWeek.setDate(date.getDate() - date.getDay())

  // Generate array of dates for the week
  const weekDates = Array.from({ length: 7 }, (_, i) => {
    const day = new Date(startOfWeek)
    day.setDate(startOfWeek.getDate() + i)
    return day
  })

  // Format dates for display
  const formattedWeekDates = weekDates.map((day) => ({
    date: day,
    dayName: day.toLocaleDateString("en-US", { weekday: "short" }),
    dayNumber: day.getDate(),
    isToday: day.toDateString() === new Date().toDateString(),
  }))

  // Mock schedule data
  const scheduleItems = [
    {
      id: "item1",
      day: 1, // Monday
      startTime: "09:00",
      endTime: "09:30",
      title: "Database Normalization",
      type: "video",
      icon: PlayCircle,
      color: "bg-blue-100 border-blue-300",
    },
    {
      id: "item2",
      day: 1, // Monday
      startTime: "10:00",
      endTime: "10:20",
      title: "SQL Joins Deep Dive",
      type: "article",
      icon: FileText,
      color: "bg-green-100 border-green-300",
    },
    {
      id: "item3",
      day: 1, // Monday
      startTime: "11:30",
      endTime: "11:45",
      title: "Database Quiz",
      type: "quiz",
      icon: ListChecks,
      color: "bg-purple-100 border-purple-300",
    },
    {
      id: "item4",
      day: 2, // Tuesday
      startTime: "14:00",
      endTime: "14:30",
      title: "JavaScript Promises",
      type: "video",
      icon: PlayCircle,
      color: "bg-blue-100 border-blue-300",
    },
    {
      id: "item5",
      day: 3, // Wednesday
      startTime: "15:30",
      endTime: "16:00",
      title: "Review Session",
      type: "notes",
      icon: PenTool,
      color: "bg-amber-100 border-amber-300",
    },
    {
      id: "item6",
      day: 4, // Thursday
      startTime: "10:00",
      endTime: "10:30",
      title: "Cloud Architecture",
      type: "video",
      icon: PlayCircle,
      color: "bg-blue-100 border-blue-300",
    },
    {
      id: "item7",
      day: 5, // Friday
      startTime: "13:00",
      endTime: "13:30",
      title: "Weekly Review Quiz",
      type: "quiz",
      icon: ListChecks,
      color: "bg-purple-100 border-purple-300",
    },
  ]

  // Time slots from 9 AM to 6 PM
  const timeSlots = Array.from({ length: 10 }, (_, i) => {
    const hour = i + 9
    return `${hour.toString().padStart(2, "0")}:00`
  })

  return (
    <Card>
      <CardContent className="p-6">
        <div className="grid grid-cols-[80px_repeat(7,1fr)] gap-2">
          {/* Header row with days */}
          <div className="text-sm font-medium text-center p-2"></div>
          {formattedWeekDates.map((day, index) => (
            <div
              key={index}
              className={`text-sm font-medium text-center p-2 rounded-md ${
                day.isToday ? "bg-primary text-primary-foreground" : ""
              }`}
            >
              <div>{day.dayName}</div>
              <div>{day.dayNumber}</div>
            </div>
          ))}

          {/* Time slots and events */}
          {timeSlots.map((time, timeIndex) => (
            <>
              <div key={`time-${timeIndex}`} className="text-xs text-muted-foreground p-2 text-right">
                {time}
              </div>

              {/* Day columns */}
              {Array.from({ length: 7 }, (_, dayIndex) => {
                const itemsAtThisTime = scheduleItems.filter((item) => {
                  const itemHour = Number.parseInt(item.startTime.split(":")[0])
                  return item.day === dayIndex && itemHour === Number.parseInt(time.split(":")[0])
                })

                return (
                  <div
                    key={`slot-${timeIndex}-${dayIndex}`}
                    className="border border-dashed rounded-md min-h-[60px] p-1"
                  >
                    {itemsAtThisTime.map((item) => (
                      <div key={item.id} className={`text-xs p-1 rounded-md ${item.color} h-full`}>
                        <div className="flex items-center gap-1">
                          <item.icon className="h-3 w-3" />
                          <span>{item.startTime}</span>
                        </div>
                        <div className="font-medium truncate">{item.title}</div>
                      </div>
                    ))}
                  </div>
                )
              })}
            </>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
