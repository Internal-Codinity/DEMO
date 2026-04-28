import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Users, Video } from "lucide-react"
import { liveSessions } from "@/mock-data/live-sessions"

export default function LiveSessions() {
  return (
    <div className="space-y-6">
      {liveSessions.map((session) => (
        <Card key={session.id} className="overflow-hidden">
          <div className="relative">
            <img
              src={session.thumbnail || "/placeholder.svg"}
              alt={session.title}
              className="w-full h-48 object-cover"
            />
            <div className="absolute top-3 left-3 flex gap-2">
              <Badge className="bg-accent-orange text-white flex items-center gap-1">
                <Video className="h-3 w-3" />
                <span>LIVE</span>
              </Badge>
              <Badge variant="secondary" className="flex items-center gap-1">
                <Users className="h-3 w-3" />
                <span>{session.viewers} watching</span>
              </Badge>
            </div>
          </div>

          <CardHeader className="p-4 pb-0">
            <div className="flex justify-between items-start gap-2">
              <div className="space-y-1">
                <h3 className="font-semibold text-lg">{session.title}</h3>
                <div className="flex items-center gap-2 text-sm text-muted">
                  <span>Started {session.startedAt}</span>
                </div>
              </div>

              <Avatar>
                <AvatarImage src={session.streamer.avatar || "/placeholder.svg"} alt={session.streamer.name} />
                <AvatarFallback>{session.streamer.name[0]}</AvatarFallback>
              </Avatar>
            </div>
          </CardHeader>

          <CardContent className="p-4">
            <p className="text-muted">{session.description}</p>

            <div className="flex flex-wrap gap-2 mt-3">
              {session.tags.map((tag) => (
                <Badge key={tag} variant="secondary" className="text-xs">
                  #{tag}
                </Badge>
              ))}
            </div>
          </CardContent>

          <CardFooter className="flex justify-between p-4 pt-0">
            <Button variant="default" className="button-primary text-white">
              Join Session
            </Button>
            <Button variant="secondary">Set Reminder</Button>
          </CardFooter>
        </Card>
      ))}
    </div>
  )
}
