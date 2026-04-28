import { Calendar, Clock, DollarSign, Eye, Users } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import type { TeachingRequest } from "../data/teaching-requests"

interface TeachingRequestCardProps {
  request: TeachingRequest
  variant?: "default" | "compact"
}

export default function TeachingRequestCard({ request, variant = "default" }: TeachingRequestCardProps) {
  // Format date
  const formatDate = (dateString?: string) => {
    if (!dateString) return "No deadline"
    const date = new Date(dateString)
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    })
  }

  // Get status color
  const getStatusColor = (status: string) => {
    switch (status) {
      case "open":
        return "bg-green-500"
      case "assigned":
        return "bg-blue-500"
      case "completed":
        return "bg-purple-500"
      case "canceled":
        return "bg-red-500"
      default:
        return "bg-gray-500"
    }
  }

  // Get type icon
  const getTypeIcon = (type: string) => {
    switch (type) {
      case "course":
        return "📚"
      case "livestream":
        return "🎥"
      case "mentorship":
        return "👨‍🏫"
      case "article":
        return "📝"
      case "snippet":
        return "💻"
      default:
        return "📌"
    }
  }

  if (variant === "compact") {
    return (
      <Card className="overflow-hidden transition-all hover:shadow-md">
        <div className="p-4">
          <div className="flex items-center justify-between mb-2">
            <Badge className={`${getStatusColor(request.status)}`}>
              {request.status.charAt(0).toUpperCase() + request.status.slice(1)}
            </Badge>
            <Badge variant="outline" className="flex items-center">
              {getTypeIcon(request.type)} {request.type.charAt(0).toUpperCase() + request.type.slice(1)}
            </Badge>
          </div>
          <h3 className="font-medium text-foreground line-clamp-1 mb-1">{request.title}</h3>
          <p className="text-muted text-sm line-clamp-2 mb-3">{request.description}</p>
          <div className="flex items-center justify-between text-xs text-muted">
            <div className="flex items-center">
              <Calendar className="h-3 w-3 mr-1" />
              {formatDate(request.deadline)}
            </div>
            <div className="flex items-center">
              <DollarSign className="h-3 w-3 mr-1" />
              {request.budget ? `$${request.budget.min}-${request.budget.max}` : "No budget"}
            </div>
            <div className="flex items-center">
              <Eye className="h-3 w-3 mr-1" />
              {request.views}
            </div>
          </div>
        </div>
      </Card>
    )
  }

  return (
    <Card className="overflow-hidden transition-all hover:shadow-md">
      <div className="border-b border-border p-4 flex items-center justify-between">
        <div className="flex items-center">
          <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center mr-3 text-lg">
            {getTypeIcon(request.type)}
          </div>
          <div>
            <Badge className={`${getStatusColor(request.status)} mb-1`}>
              {request.status.charAt(0).toUpperCase() + request.status.slice(1)}
            </Badge>
            <h3 className="font-semibold text-foreground">{request.title}</h3>
          </div>
        </div>
        <div className="text-right">
          <div className="text-sm font-medium">
            {request.budget ? `$${request.budget.min}-${request.budget.max} ${request.budget.currency}` : "No budget"}
          </div>
          <div className="text-xs text-muted">Posted {new Date(request.createdAt).toLocaleDateString()}</div>
        </div>
      </div>
      <CardContent className="p-4">
        <p className="text-sm text-muted mb-4">{request.description}</p>

        <div className="grid grid-cols-2 gap-4 mb-4">
          <div className="flex items-start">
            <Calendar className="h-4 w-4 mr-2 text-muted mt-0.5" />
            <div>
              <div className="text-sm font-medium">Deadline</div>
              <div className="text-xs text-muted">{formatDate(request.deadline)}</div>
            </div>
          </div>
          <div className="flex items-start">
            <Clock className="h-4 w-4 mr-2 text-muted mt-0.5" />
            <div>
              <div className="text-sm font-medium">Posted</div>
              <div className="text-xs text-muted">{new Date(request.createdAt).toLocaleDateString()}</div>
            </div>
          </div>
          <div className="flex items-start">
            <Users className="h-4 w-4 mr-2 text-muted mt-0.5" />
            <div>
              <div className="text-sm font-medium">Bids</div>
              <div className="text-xs text-muted">{request.bids.length} proposals</div>
            </div>
          </div>
          <div className="flex items-start">
            <Eye className="h-4 w-4 mr-2 text-muted mt-0.5" />
            <div>
              <div className="text-sm font-medium">Views</div>
              <div className="text-xs text-muted">{request.views} views</div>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap gap-1 mb-4">
          {request.techStacks.map((techId) => (
            <Badge key={techId} variant="secondary" className="text-xs">
              {techId}
            </Badge>
          ))}
        </div>

        {request.assignedTeacher && (
          <div className="bg-muted/30 rounded-lg p-3 mb-4">
            <div className="text-sm font-medium mb-2">Assigned Teacher</div>
            <div className="flex items-center">
              <Avatar className="h-8 w-8 mr-2">
                <AvatarImage src="/placeholder.svg" alt="Teacher" />
                <AvatarFallback>T</AvatarFallback>
              </Avatar>
              <div>
                <div className="text-sm font-medium">Teacher Name</div>
                <div className="text-xs text-muted">Assigned on {formatDate(request.updatedAt)}</div>
              </div>
            </div>
          </div>
        )}
      </CardContent>
      <CardFooter className="p-4 pt-0 border-t border-border">
        <div className="w-full flex flex-col sm:flex-row sm:justify-between gap-2">
          <Button variant="outline" className="sm:flex-1">
            View Details
          </Button>
          {request.status === "open" && <Button className="sm:flex-1">Submit Proposal</Button>}
        </div>
      </CardFooter>
    </Card>
  )
}
