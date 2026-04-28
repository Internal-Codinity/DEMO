"use client"

import { Checkbox } from "@/components/ui/checkbox"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Toaster } from "@/components/ui/toaster"
import { toast } from "@/components/ui/use-toast"
import {
  Clock,
  Plus,
  Trash2,
  Edit,
  Users,
  MapPin,
  Bell,
  ChevronLeft,
  ChevronRight,
  CalendarIcon as CalendarComponent,
} from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { format, addDays, subDays, addMonths, subMonths, isToday, parseISO, isSameDay } from "date-fns"

// Types
interface Event {
  id: string
  title: string
  description: string
  startDate: string
  endDate: string
  location?: string
  attendees: Attendee[]
  category: "meeting" | "webinar" | "workshop" | "conference" | "other"
  color: string
  allDay: boolean
  reminder: boolean
}

interface Attendee {
  id: string
  name: string
  avatar: string
  status: "confirmed" | "pending" | "declined"
}

// Sample data
const initialEvents: Event[] = [
  {
    id: "1",
    title: "Team Standup",
    description: "Daily team standup meeting to discuss progress and blockers",
    startDate: format(addDays(new Date(), 0), "yyyy-MM-dd'T'10:00"),
    endDate: format(addDays(new Date(), 0), "yyyy-MM-dd'T'10:30"),
    location: "Meeting Room A",
    attendees: [
      { id: "1", name: "Alice Chen", avatar: "/placeholder.svg?height=32&width=32", status: "confirmed" },
      { id: "2", name: "Bob Smith", avatar: "/placeholder.svg?height=32&width=32", status: "confirmed" },
      { id: "3", name: "Charlie Davis", avatar: "/placeholder.svg?height=32&width=32", status: "pending" },
    ],
    category: "meeting",
    color: "#3b82f6", // blue
    allDay: false,
    reminder: true,
  },
  {
    id: "2",
    title: "Product Demo",
    description: "Demonstrate the new features to the product team",
    startDate: format(addDays(new Date(), 1), "yyyy-MM-dd'T'14:00"),
    endDate: format(addDays(new Date(), 1), "yyyy-MM-dd'T'15:30"),
    location: "Conference Room B",
    attendees: [
      { id: "1", name: "Alice Chen", avatar: "/placeholder.svg?height=32&width=32", status: "confirmed" },
      { id: "2", name: "Bob Smith", avatar: "/placeholder.svg?height=32&width=32", status: "confirmed" },
      { id: "4", name: "Diana Lee", avatar: "/placeholder.svg?height=32&width=32", status: "confirmed" },
    ],
    category: "meeting",
    color: "#8b5cf6", // purple
    allDay: false,
    reminder: true,
  },
  {
    id: "3",
    title: "React Conference",
    description: "Annual React conference with workshops and talks",
    startDate: format(addDays(new Date(), 5), "yyyy-MM-dd'T'09:00"),
    endDate: format(addDays(new Date(), 7), "yyyy-MM-dd'T'18:00"),
    location: "Convention Center",
    attendees: [
      { id: "1", name: "Alice Chen", avatar: "/placeholder.svg?height=32&width=32", status: "confirmed" },
      { id: "3", name: "Charlie Davis", avatar: "/placeholder.svg?height=32&width=32", status: "confirmed" },
    ],
    category: "conference",
    color: "#ec4899", // pink
    allDay: true,
    reminder: true,
  },
  {
    id: "4",
    title: "TypeScript Workshop",
    description: "Learn advanced TypeScript techniques",
    startDate: format(addDays(new Date(), 2), "yyyy-MM-dd'T'13:00"),
    endDate: format(addDays(new Date(), 2), "yyyy-MM-dd'T'16:00"),
    location: "Online",
    attendees: [
      { id: "2", name: "Bob Smith", avatar: "/placeholder.svg?height=32&width=32", status: "confirmed" },
      { id: "4", name: "Diana Lee", avatar: "/placeholder.svg?height=32&width=32", status: "confirmed" },
    ],
    category: "workshop",
    color: "#10b981", // green
    allDay: false,
    reminder: false,
  },
]

// Category colors
const categoryColors: Record<Event["category"], string> = {
  meeting: "#3b82f6", // blue
  webinar: "#f59e0b", // amber
  workshop: "#10b981", // green
  conference: "#ec4899", // pink
  other: "#6b7280", // gray
}

export default function EventCalendarPage() {
  const [events, setEvents] = useState<Event[]>(initialEvents)
  const [view, setView] = useState<"month" | "week" | "day" | "agenda">("month")
  const [date, setDate] = useState<Date>(new Date())
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null)
  const [isCreatingEvent, setIsCreatingEvent] = useState(false)
  const [newEvent, setNewEvent] = useState<Partial<Event>>({
    title: "",
    description: "",
    startDate: format(new Date(), "yyyy-MM-dd'T'HH:mm"),
    endDate: format(addDays(new Date(), 0), "yyyy-MM-dd'T'HH:mm"),
    category: "meeting",
    color: categoryColors.meeting,
    allDay: false,
    reminder: true,
    attendees: [],
  })

  // Navigation functions
  const today = () => setDate(new Date())

  const previous = () => {
    if (view === "month") {
      setDate(subMonths(date, 1))
    } else if (view === "week") {
      setDate(subDays(date, 7))
    } else if (view === "day") {
      setDate(subDays(date, 1))
    }
  }

  const next = () => {
    if (view === "month") {
      setDate(addMonths(date, 1))
    } else if (view === "week") {
      setDate(addDays(date, 7))
    } else if (view === "day") {
      setDate(addDays(date, 1))
    }
  }

  // Event handling
  const handleCreateEvent = () => {
    const id = Math.random().toString(36).substring(2, 9)
    const eventToAdd: Event = {
      id,
      title: newEvent.title || "New Event",
      description: newEvent.description || "",
      startDate: newEvent.startDate || format(new Date(), "yyyy-MM-dd'T'HH:mm"),
      endDate: newEvent.endDate || format(addDays(new Date(), 0), "yyyy-MM-dd'T'HH:mm"),
      location: newEvent.location,
      attendees: newEvent.attendees || [],
      category: newEvent.category || "meeting",
      color: newEvent.color || categoryColors.meeting,
      allDay: newEvent.allDay || false,
      reminder: newEvent.reminder || false,
    }

    setEvents([...events, eventToAdd])
    setIsCreatingEvent(false)
    setNewEvent({
      title: "",
      description: "",
      startDate: format(new Date(), "yyyy-MM-dd'T'HH:mm"),
      endDate: format(addDays(new Date(), 0), "yyyy-MM-dd'T'HH:mm"),
      category: "meeting",
      color: categoryColors.meeting,
      allDay: false,
      reminder: true,
      attendees: [],
    })

    toast({
      title: "Event Created",
      description: `${eventToAdd.title} has been added to your calendar`,
    })
  }

  const handleUpdateEvent = (updatedEvent: Event) => {
    setEvents(events.map((event) => (event.id === updatedEvent.id ? updatedEvent : event)))
    setSelectedEvent(null)

    toast({
      title: "Event Updated",
      description: `${updatedEvent.title} has been updated`,
    })
  }

  const handleDeleteEvent = (id: string) => {
    setEvents(events.filter((event) => event.id !== id))
    setSelectedEvent(null)

    toast({
      title: "Event Deleted",
      description: "The event has been removed from your calendar",
    })
  }

  // Helper function to get events for a specific date
  const getEventsForDate = (date: Date) => {
    return events.filter((event) => {
      const eventStartDate = parseISO(event.startDate)
      return isSameDay(eventStartDate, date)
    })
  }

  // Generate calendar days for month view
  const generateCalendarDays = () => {
    // Start with the first day of the month
    const firstDayOfMonth = new Date(date.getFullYear(), date.getMonth(), 1)
    // Get the day of the week for the first day (0 = Sunday, 1 = Monday, etc.)
    const startDay = firstDayOfMonth.getDay()
    // Get the number of days in the month
    const daysInMonth = new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate()

    // Generate array of days
    const days = []

    // Add previous month days to fill the first week
    for (let i = startDay - 1; i >= 0; i--) {
      const prevMonthDay = new Date(date.getFullYear(), date.getMonth(), -i)
      days.push({
        date: prevMonthDay,
        isCurrentMonth: false,
        events: getEventsForDate(prevMonthDay),
      })
    }

    // Add current month days
    for (let i = 1; i <= daysInMonth; i++) {
      const currentDay = new Date(date.getFullYear(), date.getMonth(), i)
      days.push({
        date: currentDay,
        isCurrentMonth: true,
        events: getEventsForDate(currentDay),
      })
    }

    // Add next month days to fill out the last week
    const lastDayIndex = (startDay + daysInMonth) % 7
    if (lastDayIndex > 0) {
      for (let i = 1; i <= 7 - lastDayIndex; i++) {
        const nextMonthDay = new Date(date.getFullYear(), date.getMonth() + 1, i)
        days.push({
          date: nextMonthDay,
          isCurrentMonth: false,
          events: getEventsForDate(nextMonthDay),
        })
      }
    }

    return days
  }

  // Week view helper
  const generateWeekDays = () => {
    const days = []
    // Get the current day of week
    const dayOfWeek = date.getDay()
    // Calculate first day of week (Sunday)
    const firstDayOfWeek = subDays(date, dayOfWeek)

    // Generate 7 days starting from Sunday
    for (let i = 0; i < 7; i++) {
      const currentDay = addDays(firstDayOfWeek, i)
      days.push({
        date: currentDay,
        events: getEventsForDate(currentDay),
      })
    }

    return days
  }

  // Format time from ISO string
  const formatTime = (isoString: string) => {
    const date = parseISO(isoString)
    return format(date, "h:mm a")
  }

  // Category badge component
  const CategoryBadge = ({ category }: { category: Event["category"] }) => {
    const labels: Record<Event["category"], string> = {
      meeting: "Meeting",
      webinar: "Webinar",
      workshop: "Workshop",
      conference: "Conference",
      other: "Other",
    }

    return (
      <Badge
        variant="outline"
        style={{
          backgroundColor: `${categoryColors[category]}20`,
          borderColor: categoryColors[category],
          color: categoryColors[category],
        }}
      >
        {labels[category]}
      </Badge>
    )
  }

  return (
    <div className="container py-6 space-y-8">
      <Toaster />
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">Event Calendar</h1>
          <p className="text-muted-foreground mt-1">Schedule and manage community events</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" onClick={today}>
            Today
          </Button>
          <div className="flex items-center gap-1">
            <Button variant="outline" size="icon" onClick={previous}>
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <Button variant="outline" size="icon" onClick={next}>
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
          <h2 className="text-xl font-bold min-w-[200px] text-center">
            {view === "month" && format(date, "MMMM yyyy")}
            {view === "week" && `Week of ${format(date, "MMM d, yyyy")}`}
            {view === "day" && format(date, "EEEE, MMMM d, yyyy")}
            {view === "agenda" && "Upcoming Events"}
          </h2>
          <Tabs value={view} onValueChange={(v) => setView(v as any)}>
            <TabsList>
              <TabsTrigger value="month">Month</TabsTrigger>
              <TabsTrigger value="week">Week</TabsTrigger>
              <TabsTrigger value="day">Day</TabsTrigger>
              <TabsTrigger value="agenda">Agenda</TabsTrigger>
            </TabsList>
          </Tabs>
          <Dialog open={isCreatingEvent} onOpenChange={setIsCreatingEvent}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="mr-2 h-4 w-4" />
                New Event
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-md">
              <DialogHeader>
                <DialogTitle>Create New Event</DialogTitle>
                <DialogDescription>Add a new event to your calendar</DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="space-y-2">
                  <Label htmlFor="title">Event Title</Label>
                  <Input
                    id="title"
                    placeholder="Enter event title"
                    value={newEvent.title || ""}
                    onChange={(e) => setNewEvent({ ...newEvent, title: e.target.value })}
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="start-date">Start</Label>
                    <Input
                      id="start-date"
                      type="datetime-local"
                      value={newEvent.startDate}
                      onChange={(e) => setNewEvent({ ...newEvent, startDate: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="end-date">End</Label>
                    <Input
                      id="end-date"
                      type="datetime-local"
                      value={newEvent.endDate}
                      onChange={(e) => setNewEvent({ ...newEvent, endDate: e.target.value })}
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="description">Description</Label>
                  <Textarea
                    id="description"
                    placeholder="Enter event description"
                    rows={3}
                    value={newEvent.description || ""}
                    onChange={(e) => setNewEvent({ ...newEvent, description: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="location">Location</Label>
                  <Input
                    id="location"
                    placeholder="Enter location"
                    value={newEvent.location || ""}
                    onChange={(e) => setNewEvent({ ...newEvent, location: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="category">Category</Label>
                  <Select
                    value={newEvent.category}
                    onValueChange={(value: Event["category"]) =>
                      setNewEvent({
                        ...newEvent,
                        category: value,
                        color: categoryColors[value],
                      })
                    }
                  >
                    <SelectTrigger id="category">
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="meeting">Meeting</SelectItem>
                      <SelectItem value="webinar">Webinar</SelectItem>
                      <SelectItem value="workshop">Workshop</SelectItem>
                      <SelectItem value="conference">Conference</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex items-center gap-4">
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="all-day"
                      checked={newEvent.allDay}
                      onCheckedChange={(checked) => setNewEvent({ ...newEvent, allDay: !!checked })}
                    />
                    <Label htmlFor="all-day">All day</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="reminder"
                      checked={newEvent.reminder}
                      onCheckedChange={(checked) => setNewEvent({ ...newEvent, reminder: !!checked })}
                    />
                    <Label htmlFor="reminder">Set reminder</Label>
                  </div>
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setIsCreatingEvent(false)}>
                  Cancel
                </Button>
                <Button onClick={handleCreateEvent} disabled={!newEvent.title}>
                  Create Event
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-950 rounded-lg border shadow">
        {/* Month View */}
        {view === "month" && (
          <div className="grid grid-cols-7 h-[600px]">
            {/* Days of week header */}
            {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
              <div key={day} className="p-2 text-center font-medium border-b">
                {day}
              </div>
            ))}

            {/* Calendar days */}
            {generateCalendarDays().map((day, i) => (
              <div
                key={i}
                className={`border p-1 overflow-hidden ${day.isCurrentMonth ? "bg-background" : "bg-muted/30"} ${
                  isToday(day.date) ? "bg-primary/10" : ""
                }`}
              >
                <div className="flex justify-between items-center mb-1">
                  <span
                    className={`text-sm font-medium ${
                      isToday(day.date) ? "text-primary" : day.isCurrentMonth ? "" : "text-muted-foreground"
                    }`}
                  >
                    {format(day.date, "d")}
                  </span>
                  {day.isCurrentMonth && (
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-5 w-5"
                      onClick={() => {
                        setDate(day.date)
                        setNewEvent({
                          ...newEvent,
                          startDate: format(day.date, "yyyy-MM-dd'T'10:00"),
                          endDate: format(day.date, "yyyy-MM-dd'T'11:00"),
                        })
                        setIsCreatingEvent(true)
                      }}
                    >
                      <Plus className="h-3 w-3" />
                    </Button>
                  )}
                </div>

                <div className="space-y-1 overflow-y-auto max-h-[80px]">
                  {day.events.slice(0, 3).map((event) => (
                    <div
                      key={event.id}
                      className="text-xs p-1 rounded truncate cursor-pointer"
                      style={{ backgroundColor: `${event.color}30`, borderLeft: `3px solid ${event.color}` }}
                      onClick={() => setSelectedEvent(event)}
                    >
                      {event.title}
                    </div>
                  ))}
                  {day.events.length > 3 && (
                    <div className="text-xs text-muted-foreground text-center">+{day.events.length - 3} more</div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Week View */}
        {view === "week" && (
          <div>
            <div className="grid grid-cols-7 border-b">
              {generateWeekDays().map((day, i) => (
                <div key={i} className={`p-4 text-center ${isToday(day.date) ? "bg-primary/10" : ""}`}>
                  <div className="font-medium">{format(day.date, "EEE")}</div>
                  <div className={`text-2xl font-bold ${isToday(day.date) ? "text-primary" : ""}`}>
                    {format(day.date, "d")}
                  </div>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-7 h-[500px] overflow-y-auto">
              {generateWeekDays().map((day, i) => (
                <div key={i} className="border-r p-2 space-y-2">
                  {day.events.map((event) => (
                    <div
                      key={event.id}
                      className="rounded-md p-2 cursor-pointer text-sm"
                      style={{ backgroundColor: `${event.color}20`, borderLeft: `3px solid ${event.color}` }}
                      onClick={() => setSelectedEvent(event)}
                    >
                      <div className="font-medium">{event.title}</div>
                      <div className="text-xs text-muted-foreground flex items-center">
                        <Clock className="h-3 w-3 mr-1" />
                        {event.allDay ? "All day" : `${formatTime(event.startDate)} - ${formatTime(event.endDate)}`}
                      </div>
                      {event.location && (
                        <div className="text-xs text-muted-foreground flex items-center mt-1">
                          <MapPin className="h-3 w-3 mr-1" />
                          {event.location}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Day View */}
        {view === "day" && (
          <div className="p-4 h-[600px] overflow-y-auto">
            <div className="space-y-4">
              {/* Time slots */}
              {Array.from({ length: 24 }).map((_, hour) => {
                const currentHour = new Date(date)
                currentHour.setHours(hour, 0, 0)

                // Get events that occur during this hour
                const hourEvents = events.filter((event) => {
                  const startDate = parseISO(event.startDate)
                  const endDate = parseISO(event.endDate)
                  return isSameDay(startDate, date) && startDate.getHours() <= hour && endDate.getHours() >= hour
                })

                return (
                  <div key={hour} className="grid grid-cols-[80px_1fr] gap-4">
                    <div className="text-right text-muted-foreground">{format(currentHour, "h a")}</div>
                    <div>
                      {hourEvents.length > 0 ? (
                        <div className="space-y-2">
                          {hourEvents.map((event) => (
                            <div
                              key={event.id}
                              className="rounded-md p-2 cursor-pointer"
                              style={{ backgroundColor: `${event.color}20`, borderLeft: `3px solid ${event.color}` }}
                              onClick={() => setSelectedEvent(event)}
                            >
                              <div className="font-medium">{event.title}</div>
                              <div className="text-xs text-muted-foreground flex items-center">
                                <Clock className="h-3 w-3 mr-1" />
                                {event.allDay
                                  ? "All day"
                                  : `${formatTime(event.startDate)} - ${formatTime(event.endDate)}`}
                              </div>
                              {event.location && (
                                <div className="text-xs text-muted-foreground flex items-center mt-1">
                                  <MapPin className="h-3 w-3 mr-1" />
                                  {event.location}
                                </div>
                              )}
                            </div>
                          ))}
                        </div>
                      ) : (
                        <div className="h-12 border-t border-dashed" />
                      )}
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        )}

        {/* Agenda View */}
        {view === "agenda" && (
          <div className="p-4 h-[600px] overflow-y-auto">
            {events.length === 0 ? (
              <div className="text-center py-20">
                <CalendarComponent className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                <h3 className="text-lg font-medium mb-1">No upcoming events</h3>
                <p className="text-muted-foreground mb-4">You don't have any events scheduled.</p>
                <Button onClick={() => setIsCreatingEvent(true)}>
                  <Plus className="mr-2 h-4 w-4" />
                  Create New Event
                </Button>
              </div>
            ) : (
              <div className="space-y-4">
                {events
                  .sort((a, b) => new Date(a.startDate).getTime() - new Date(b.startDate).getTime())
                  .map((event) => (
                    <Card key={event.id} className="overflow-hidden">
                      <div className="h-2" style={{ backgroundColor: event.color }} />
                      <CardHeader className="p-4">
                        <div className="flex justify-between items-start">
                          <div>
                            <CardTitle>{event.title}</CardTitle>
                            <CardDescription>
                              <div className="flex items-center gap-2 mt-1">
                                <div className="flex items-center">
                                  <Clock className="h-4 w-4 mr-1" />
                                  {event.allDay ? (
                                    <span>All day · {format(parseISO(event.startDate), "EEE, MMM d, yyyy")}</span>
                                  ) : (
                                    <span>
                                      {format(parseISO(event.startDate), "EEE, MMM d · h:mm a")} -{" "}
                                      {format(parseISO(event.endDate), "h:mm a")}
                                    </span>
                                  )}
                                </div>
                                <CategoryBadge category={event.category} />
                              </div>
                            </CardDescription>
                          </div>
                          <div className="flex gap-1">
                            <Button variant="ghost" size="icon" onClick={() => setSelectedEvent(event)}>
                              <Edit className="h-4 w-4" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="icon"
                              className="text-destructive"
                              onClick={() => handleDeleteEvent(event.id)}
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent className="p-4 pt-0">
                        {event.description && <p className="text-sm mb-4">{event.description}</p>}

                        <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                          {event.location && (
                            <div className="flex items-center text-sm text-muted-foreground">
                              <MapPin className="h-4 w-4 mr-2" />
                              {event.location}
                            </div>
                          )}

                          {event.attendees.length > 0 && (
                            <div className="flex items-center text-sm text-muted-foreground">
                              <Users className="h-4 w-4 mr-2" />
                              <div className="flex -space-x-2 mr-2">
                                {event.attendees.slice(0, 3).map((attendee) => (
                                  <Avatar key={attendee.id} className="h-6 w-6 border-2 border-background">
                                    <AvatarImage src={attendee.avatar || "/placeholder.svg"} alt={attendee.name} />
                                    <AvatarFallback>{attendee.name.charAt(0)}</AvatarFallback>
                                  </Avatar>
                                ))}
                              </div>
                              {event.attendees.length > 3 && <span>+{event.attendees.length - 3} more</span>}
                            </div>
                          )}

                          {event.reminder && (
                            <div className="flex items-center text-sm text-muted-foreground">
                              <Bell className="h-4 w-4 mr-2" />
                              Reminder set
                            </div>
                          )}
                        </div>
                      </CardContent>
                    </Card>
                  ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Event Detail Dialog */}
      <Dialog open={!!selectedEvent} onOpenChange={(open) => !open && setSelectedEvent(null)}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>{selectedEvent?.title}</DialogTitle>
            <DialogDescription>
              <div className="flex items-center gap-2 mt-1">
                <div className="flex items-center">
                  <Clock className="h-4 w-4 mr-1" />
                  {selectedEvent?.allDay ? (
                    <span>
                      All day · {selectedEvent && format(parseISO(selectedEvent.startDate), "EEE, MMM d, yyyy")}
                    </span>
                  ) : (
                    <span>
                      {selectedEvent && format(parseISO(selectedEvent.startDate), "EEE, MMM d · h:mm a")} -{" "}
                      {selectedEvent && format(parseISO(selectedEvent.endDate), "h:mm a")}
                    </span>
                  )}
                </div>
                {selectedEvent && <CategoryBadge category={selectedEvent.category} />}
              </div>
            </DialogDescription>
          </DialogHeader>
          <div className="py-4">
            {selectedEvent?.description && <p className="text-sm mb-4">{selectedEvent.description}</p>}

            <div className="space-y-3">
              {selectedEvent?.location && (
                <div className="flex items-center text-sm">
                  <MapPin className="h-4 w-4 mr-2 text-muted-foreground" />
                  {selectedEvent.location}
                </div>
              )}

              {selectedEvent?.attendees.length ? (
                <div>
                  <div className="flex items-center text-sm mb-2">
                    <Users className="h-4 w-4 mr-2 text-muted-foreground" />
                    <span>{selectedEvent.attendees.length} Attendees</span>
                  </div>
                  <div className="space-y-2 ml-6">
                    {selectedEvent.attendees.map((attendee) => (
                      <div key={attendee.id} className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Avatar className="h-6 w-6">
                            <AvatarImage src={attendee.avatar || "/placeholder.svg"} alt={attendee.name} />
                            <AvatarFallback>{attendee.name.charAt(0)}</AvatarFallback>
                          </Avatar>
                          <span className="text-sm">{attendee.name}</span>
                        </div>
                        <Badge
                          variant={
                            attendee.status === "confirmed"
                              ? "default"
                              : attendee.status === "pending"
                                ? "outline"
                                : "secondary"
                          }
                        >
                          {attendee.status === "confirmed"
                            ? "Going"
                            : attendee.status === "pending"
                              ? "Pending"
                              : "Declined"}
                        </Badge>
                      </div>
                    ))}
                  </div>
                </div>
              ) : null}

              {selectedEvent?.reminder && (
                <div className="flex items-center text-sm">
                  <Bell className="h-4 w-4 mr-2 text-muted-foreground" />
                  Reminder set
                </div>
              )}
            </div>
          </div>
          <DialogFooter className="flex justify-between">
            <Button
              variant="outline"
              className="text-destructive"
              onClick={() => selectedEvent && handleDeleteEvent(selectedEvent.id)}
            >
              <Trash2 className="h-4 w-4 mr-2" />
              Delete
            </Button>
            <div className="flex gap-2">
              <Button variant="outline" onClick={() => setSelectedEvent(null)}>
                Close
              </Button>
              <Button>
                <Edit className="h-4 w-4 mr-2" />
                Edit
              </Button>
            </div>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <div className="space-y-6">
        <h2 className="text-2xl font-bold">Features</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <Card>
            <CardHeader>
              <CardTitle>Multiple Views</CardTitle>
              <CardDescription>View your schedule by month, week, day, or agenda list</CardDescription>
            </CardHeader>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Event Management</CardTitle>
              <CardDescription>Create, edit, and delete events with customizable details</CardDescription>
            </CardHeader>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Categories & Colors</CardTitle>
              <CardDescription>Organize events by category with visual color coding</CardDescription>
            </CardHeader>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Attendee Tracking</CardTitle>
              <CardDescription>Manage event participants and track attendance status</CardDescription>
            </CardHeader>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Reminders</CardTitle>
              <CardDescription>Set notifications for upcoming events</CardDescription>
            </CardHeader>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Location Support</CardTitle>
              <CardDescription>Add physical or virtual locations to your events</CardDescription>
            </CardHeader>
          </Card>
        </div>
      </div>
    </div>
  )
}
