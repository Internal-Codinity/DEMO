import { Calendar, Clock, DollarSign, Users } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

interface MentorshipSession {
  id: string
  title: string
  description: string
  mentor: {
    id: string
    name: string
    avatar: string
    expertise: string[]
    rating: number
    reviews: number
  }
  duration: number // in minutes
  price: number
  availability: string[]
  tags: string[]
  bookedSlots: number
  maxSlots: number
}

interface MentorshipCardProps {
  session: MentorshipSession
  variant?: "default" | "compact"
}

export default function MentorshipCard({ session, variant = "default" }: MentorshipCardProps) {
  if (variant === "compact") {
    return (
      <Card className="overflow-hidden transition-all hover:shadow-md">
        <div className="p-4">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center">
              <Avatar className="h-8 w-8 mr-2">
                <AvatarImage src={session.mentor.avatar || "/placeholder.svg"} alt={session.mentor.name} />
                <AvatarFallback>{session.mentor.name.charAt(0)}</AvatarFallback>
              </Avatar>
              <div>
                <h3 className="font-medium text-sm">{session.mentor.name}</h3>
                <p className="text-xs text-muted">{session.mentor.expertise.join(", ")}</p>
              </div>
            </div>
            <Badge variant="outline">${session.price}</Badge>
          </div>
          <h4 className="font-medium mb-1">{session.title}</h4>
          <p className="text-xs text-muted line-clamp-2 mb-3">{session.description}</p>
          <div className="flex items-center justify-between text-xs text-muted">
            <div className="flex items-center">
              <Clock className="h-3 w-3 mr-1" />
              {session.duration} min
            </div>
            <div className="flex items-center">
              <Users className="h-3 w-3 mr-1" />
              {session.bookedSlots}/{session.maxSlots} slots
            </div>
          </div>
        </div>
      </Card>
    )
  }

  return (
    <Card className="overflow-hidden transition-all hover:shadow-md">
      <CardContent className="p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center">
            <Avatar className="h-12 w-12 mr-3">
              <AvatarImage src={session.mentor.avatar || "/placeholder.svg"} alt={session.mentor.name} />
              <AvatarFallback>{session.mentor.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <div>
              <h3 className="font-medium">{session.mentor.name}</h3>
              <div className="flex items-center text-xs text-muted">
                <span className="mr-2">⭐ {session.mentor.rating}</span>
                <span>({session.mentor.reviews} reviews)</span>
              </div>
            </div>
          </div>
          <Badge className="bg-accent-purple">${session.price}</Badge>
        </div>

        <h4 className="text-lg font-semibold mb-2">{session.title}</h4>
        <p className="text-sm text-muted mb-4">{session.description}</p>

        <div className="grid grid-cols-2 gap-3 mb-4">
          <div className="flex items-center text-sm">
            <Clock className="h-4 w-4 mr-2 text-muted" />
            <span>{session.duration} minutes</span>
          </div>
          <div className="flex items-center text-sm">
            <Calendar className="h-4 w-4 mr-2 text-muted" />
            <span>{session.availability.length} time slots</span>
          </div>
          <div className="flex items-center text-sm">
            <Users className="h-4 w-4 mr-2 text-muted" />
            <span>
              {session.bookedSlots}/{session.maxSlots} booked
            </span>
          </div>
          <div className="flex items-center text-sm">
            <DollarSign className="h-4 w-4 mr-2 text-muted" />
            <span>${session.price}/session</span>
          </div>
        </div>

        <div className="flex flex-wrap gap-1 mb-4">
          {session.tags.map((tag) => (
            <Badge key={tag} variant="secondary" className="text-xs">
              {tag}
            </Badge>
          ))}
        </div>

        <div className="bg-muted/50 rounded-lg p-3">
          <h5 className="text-sm font-medium mb-2">Next Available Slots</h5>
          <div className="grid grid-cols-2 gap-2">
            {session.availability.slice(0, 4).map((slot, index) => (
              <Badge key={index} variant="outline" className="justify-center py-1">
                {slot}
              </Badge>
            ))}
          </div>
        </div>
      </CardContent>
      <CardFooter className="px-6 py-4 bg-muted/20 border-t border-border">
        <Button className="w-full">Book Session</Button>
      </CardFooter>
    </Card>
  )
}
