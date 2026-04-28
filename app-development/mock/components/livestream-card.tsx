import { Calendar, Clock, Eye } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import type { Livestream } from "../data/livestreams"

interface LivestreamCardProps {
  livestream: Livestream
  variant?: "default" | "compact"
}

export default function LivestreamCard({ livestream, variant = "default" }: LivestreamCardProps) {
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
      case "scheduled":
        return "bg-accent-blue"
      case "live":
        return "bg-accent-orange"
      case "ended":
        return "bg-muted"
      case "canceled":
        return "bg-destructive"
      default:
        return "bg-accent-blue"
    }
  }

  if (variant === "compact") {
    return (
      <Card className="overflow-hidden transition-all hover:shadow-md">
        <div className="flex flex-col sm:flex-row">
          <div className="relative w-full sm:w-1/3 h-40 sm:h-auto">
            <img
              src={livestream.thumbnail || "/placeholder.svg"}
              alt={livestream.title}
              className="w-full h-full object-cover"
            />
            <Badge className={`absolute top-2 left-2 ${getStatusColor(livestream.status)}`}>
              {livestream.status === "live"
                ? "LIVE NOW"
                : livestream.status.charAt(0).toUpperCase() + livestream.status.slice(1)}
            </Badge>
          </div>
          <div className="flex flex-col justify-between p-4 sm:w-2/3">
            <div>
              <div className="flex items-center justify-between mb-2">
                <div className="flex space-x-1">
                  {livestream.tags.slice(0, 2).map((tag) => (
                    <Badge key={tag} variant="secondary" className="text-xs">
                      {tag}
                    </Badge>
                  ))}
                </div>
                <div className="flex items-center text-muted text-sm">
                  <Calendar className="h-3 w-3 mr-1" />
                  {formatDate(livestream.scheduledStartTime)}
                </div>
              </div>
              <h3 className="font-semibold text-foreground line-clamp-1">{livestream.title}</h3>
              <p className="text-muted text-sm line-clamp-2 mt-1">{livestream.description}</p>
            </div>
            <div className="flex items-center justify-between mt-3 text-xs text-muted">
              <div className="flex items-center">
                <Clock className="h-3 w-3 mr-1" />
                {formatTime(livestream.scheduledStartTime)}
              </div>
              {livestream.status === "live" && (
                <div className="flex items-center text-accent-orange">
                  <Eye className="h-3 w-3 mr-1" />
                  {livestream.viewers.current} watching
                </div>
              )}
            </div>
          </div>
        </div>
      </Card>
    )
  }

  return (
    <Card className="overflow-hidden transition-all hover:shadow-md">
      <div className="relative">
        <img
          src={livestream.thumbnail || "/placeholder.svg"}
          alt={livestream.title}
          className="w-full h-48 object-cover"
        />
        <Badge className={`absolute top-2 left-2 ${getStatusColor(livestream.status)}`}>
          {livestream.status === "live"
            ? "LIVE NOW"
            : livestream.status.charAt(0).toUpperCase() + livestream.status.slice(1)}
        </Badge>
        {livestream.status === "live" && (
          <div className="absolute bottom-2 right-2 flex items-center bg-black/70 text-white text-xs px-2 py-1 rounded">
            <Eye className="h-3 w-3 mr-1" />
            {livestream.viewers.current} watching
          </div>
        )}
      </div>
      <CardContent className="p-4">
        <div className="flex flex-wrap gap-1 mb-2">
          {livestream.tags.slice(0, 3).map((tag) => (
            <Badge key={tag} variant="secondary" className="text-xs">
              {tag}
            </Badge>
          ))}
        </div>
        <h3 className="font-semibold text-foreground line-clamp-2 h-12">{livestream.title}</h3>
        <p className="text-muted text-sm line-clamp-2 mt-2 h-10">{livestream.description}</p>
        <div className="flex items-center mt-3 text-sm">
          <img src={"/placeholder.svg?height=24&width=24"} alt="Instructor" className="w-6 h-6 rounded-full mr-2" />
          <span className="text-muted">Instructor Name</span>
        </div>
      </CardContent>
      <CardFooter className="p-4 pt-0 flex items-center justify-between">
        <div className="flex items-center text-xs text-muted">
          <Calendar className="h-3 w-3 mr-1" />
          {formatDate(livestream.scheduledStartTime)}
          <span className="mx-1">•</span>
          <Clock className="h-3 w-3 mr-1" />
          {formatTime(livestream.scheduledStartTime)}
        </div>
        <Button
          size="sm"
          variant={livestream.status === "live" ? "default" : "secondary"}
          className={livestream.status === "live" ? "bg-accent-orange hover:bg-accent-orange/90" : ""}
          disabled={livestream.status === "ended" || livestream.status === "canceled"}
        >
          {livestream.status === "scheduled"
            ? "Remind Me"
            : livestream.status === "live"
              ? "Watch Now"
              : livestream.status === "ended"
                ? "Watch Recording"
                : "Canceled"}
        </Button>
      </CardFooter>
    </Card>
  )
}
