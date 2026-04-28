import { Calendar, Clock, MapPin, Users } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import type { Event } from "../data/events"

interface EventCardProps {
  event: Event
  variant?: "default" | "compact"
}

export default function EventCard({ event, variant = "default" }: EventCardProps) {
  // Format date
  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    })
  }

  // Format time
  const formatTime = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleTimeString("en-US", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    })
  }

  // Get status badge color
  const getStatusColor = (status: string) => {
    switch (status) {
      case "upcoming":
        return "bg-accent-blue"
      case "live":
        return "bg-accent-orange"
      case "past":
        return "bg-muted"
      case "canceled":
        return "bg-destructive"
      default:
        return "bg-accent-blue"
    }
  }

  // Get event type label
  const getEventTypeLabel = (type: string) => {
    switch (type) {
      case "livestream":
        return "Livestream"
      case "hackathon":
        return "Hackathon"
      case "workshop":
        return "Workshop"
      case "talk":
        return "Talk"
      case "showcase":
        return "Showcase"
      default:
        return type
    }
  }

  if (variant === "compact") {
    return (
      <Card className="overflow-hidden transition-all hover:shadow-md">
        <div className="flex flex-col sm:flex-row">
          <div className="relative w-full sm:w-1/3 h-40 sm:h-auto">
            <img src={event.thumbnail || "/placeholder.svg"} alt={event.title} className="w-full h-full object-cover" />
            <Badge className={`absolute top-2 left-2 ${getStatusColor(event.status)}`}>
              {event.status.charAt(0).toUpperCase() + event.status.slice(1)}
            </Badge>
          </div>
          <div className="flex flex-col justify-between p-4 sm:w-2/3">
            <div>
              <div className="flex items-center justify-between mb-2">
                <Badge variant="secondary" className="text-xs">
                  {getEventTypeLabel(event.type)}
                </Badge>
                <div className="flex items-center text-muted text-sm">
                  <Calendar className="h-3 w-3 mr-1" />
                  {formatDate(event.startDate)}
                </div>
              </div>
              <h3 className="font-semibold text-foreground line-clamp-1">{event.title}</h3>
              <p className="text-muted text-sm line-clamp-2 mt-1">{event.description}</p>
            </div>
            <div className="flex items-center justify-between mt-3 text-xs text-muted">
              <div className="flex items-center">
                <Clock className="h-3 w-3 mr-1" />
                {formatTime(event.startDate)}
              </div>
              <div className="flex items-center">
                <MapPin className="h-3 w-3 mr-1" />
                {event.location === "online" ? "Online" : event.location}
              </div>
              <div className="flex items-center">
                <Users className="h-3 w-3 mr-1" />
                {event.currentAttendees} attending
              </div>
            </div>
          </div>
        </div>
      </Card>
    )
  }

  return (
    <Card className="overflow-hidden transition-all hover:shadow-md">
      <div className="relative">
        <img src={event.thumbnail || "/placeholder.svg"} alt={event.title} className="w-full h-48 object-cover" />
        <Badge className={`absolute top-2 left-2 ${getStatusColor(event.status)}`}>
          {event.status.charAt(0).toUpperCase() + event.status.slice(1)}
        </Badge>
        <Badge variant="secondary" className="absolute top-2 right-2">
          {getEventTypeLabel(event.type)}
        </Badge>
      </div>
      <CardContent className="p-4">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center text-sm text-muted">
            <Calendar className="h-4 w-4 mr-1" />
            {formatDate(event.startDate)}
          </div>
          <div className="flex items-center text-sm text-muted">
            <Clock className="h-4 w-4 mr-1" />
            {formatTime(event.startDate)}
          </div>
        </div>
        <h3 className="font-semibold text-foreground line-clamp-2 h-12">{event.title}</h3>
        <p className="text-muted text-sm line-clamp-2 mt-2 h-10">{event.description}</p>
        <div className="flex items-center mt-3 text-sm">
          <div className="flex items-center text-muted">
            <MapPin className="h-4 w-4 mr-1" />
            {event.location === "online" ? "Online" : event.location}
          </div>
        </div>
      </CardContent>
      <CardFooter className="p-4 pt-0 flex items-center justify-between">
        <div className="flex items-center text-xs text-muted">
          <Users className="h-3 w-3 mr-1" />
          {event.currentAttendees} attending
          {event.maxAttendees && ` / ${event.maxAttendees} max`}
        </div>
        <Button
          size="sm"
          variant={event.status === "upcoming" ? "default" : "secondary"}
          disabled={event.status === "past" || event.status === "canceled"}
        >
          {event.status === "upcoming"
            ? "Register"
            : event.status === "live"
              ? "Join Now"
              : event.status === "past"
                ? "Ended"
                : "Canceled"}
        </Button>
      </CardFooter>
    </Card>
  )
}
