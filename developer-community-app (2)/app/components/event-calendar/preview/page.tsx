"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Calendar, Clock, ChevronLeft, ChevronRight, Plus } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { format, addDays, isSameDay } from "date-fns"

// Sample events
const events = [
  {
    id: "1",
    title: "Team Meeting",
    date: addDays(new Date(), 0),
    time: "10:00 AM",
    category: "meeting",
    color: "#3b82f6", // blue
  },
  {
    id: "2",
    title: "Product Demo",
    date: addDays(new Date(), 1),
    time: "2:00 PM",
    category: "presentation",
    color: "#8b5cf6", // purple
  },
  {
    id: "3",
    title: "Project Review",
    date: addDays(new Date(), 2),
    time: "11:30 AM",
    category: "meeting",
    color: "#3b82f6", // blue
  },
]

export default function EventCalendarPreview() {
  const [currentDate] = useState(new Date())

  // Generate week days
  const weekDays = Array(7)
    .fill(0)
    .map((_, i) => addDays(currentDate, i))

  return (
    <div className="flex flex-col gap-4 p-4 max-w-3xl mx-auto">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold flex items-center gap-2">
          <Calendar className="h-4 w-4" />
          Event Calendar
        </h3>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" className="h-8">
            Today
          </Button>
          <div className="flex items-center">
            <Button variant="ghost" size="icon" className="h-8 w-8">
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <span className="min-w-[100px] text-center font-medium">{format(currentDate, "MMMM yyyy")}</span>
            <Button variant="ghost" size="icon" className="h-8 w-8">
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
          <Button size="sm" className="h-8">
            <Plus className="h-4 w-4 mr-1" />
            Event
          </Button>
        </div>
      </div>

      <div className="border rounded-md">
        <div className="grid grid-cols-7 border-b">
          {weekDays.map((day, i) => (
            <div key={i} className="p-2 text-center">
              <div className="text-xs text-muted-foreground">{format(day, "EEE")}</div>
              <div className={`text-sm font-medium ${isSameDay(day, new Date()) ? "text-primary" : ""}`}>
                {format(day, "d")}
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-7 min-h-[200px]">
          {weekDays.map((day, i) => {
            const dayEvents = events.filter((event) => isSameDay(event.date, day))

            return (
              <div key={i} className="border-r p-1 text-sm">
                {dayEvents.map((event) => (
                  <div
                    key={event.id}
                    className="mb-1 p-1 rounded text-xs"
                    style={{ backgroundColor: `${event.color}20`, borderLeft: `2px solid ${event.color}` }}
                  >
                    <div className="font-medium">{event.title}</div>
                    <div className="text-[10px] flex items-center text-muted-foreground">
                      <Clock className="h-2 w-2 mr-1" />
                      {event.time}
                    </div>
                  </div>
                ))}
              </div>
            )
          })}
        </div>
      </div>

      <div className="flex gap-2 mt-2 text-xs">
        <Badge variant="outline" className="bg-[#3b82f620] text-[#3b82f6] border-[#3b82f6]">
          Meeting
        </Badge>
        <Badge variant="outline" className="bg-[#8b5cf620] text-[#8b5cf6] border-[#8b5cf6]">
          Presentation
        </Badge>
        <Badge variant="outline" className="bg-[#10b98120] text-[#10b981] border-[#10b981]">
          Workshop
        </Badge>
      </div>
    </div>
  )
}
