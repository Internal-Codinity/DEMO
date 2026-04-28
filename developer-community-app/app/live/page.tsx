import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Users, Video, Calendar, Clock } from "lucide-react"
import { devSessions } from "@/mock-data/sessions"

export default function LiveSessionsPage() {
  // Separate live and scheduled sessions
  const liveSessions = devSessions.filter((session) => session.isLive)
  const scheduledSessions = devSessions.filter((session) => session.scheduled && !session.isLive)
  const pastSessions = devSessions.filter((session) => !session.isLive && !session.scheduled)

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold mb-2">Live Coding Sessions</h1>
          <p className="text-muted">Join live sessions, learn from others, or schedule your own build session.</p>
        </div>
        <Button className="button-primary text-white">Schedule Session</Button>
      </div>

      <Tabs defaultValue="live" className="space-y-8">
        <TabsList className="grid grid-cols-3 w-[360px]">
          <TabsTrigger value="live">Live Now</TabsTrigger>
          <TabsTrigger value="scheduled">Scheduled</TabsTrigger>
          <TabsTrigger value="past">Past Sessions</TabsTrigger>
        </TabsList>

        <TabsContent value="live">
          {liveSessions.length > 0 ? (
            <div className="space-y-6">
              {liveSessions.map((session) => (
                <LiveSessionCard key={session.id} session={session} />
              ))}
            </div>
          ) : (
            <Card className="border border-dashed border-border p-8 flex flex-col items-center justify-center text-center space-y-4">
              <div className="h-16 w-16 rounded-full bg-card flex items-center justify-center">
                <Video className="h-8 w-8 text-muted" />
              </div>
              <h3 className="text-xl font-medium">No Live Sessions</h3>
              <p className="text-muted max-w-md">
                There are no live sessions right now. Check the scheduled sessions or start your own.
              </p>
              <Button className="button-primary text-white">Start Streaming</Button>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="scheduled">
          <div className="space-y-6">
            {scheduledSessions.map((session) => (
              <ScheduledSessionCard key={session.id} session={session} />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="past">
          <div className="space-y-6">
            {pastSessions.map((session) => (
              <PastSessionCard key={session.id} session={session} />
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}

function LiveSessionCard({ session }: { session: any }) {
  // Calculate duration in a readable format
  const startTime = new Date(session.startedAt)
  const currentTime = new Date()
  const durationMinutes = Math.floor((currentTime.getTime() - startTime.getTime()) / (1000 * 60))
  const hours = Math.floor(durationMinutes / 60)
  const minutes = durationMinutes % 60
  const durationText = hours > 0 ? `${hours}h ${minutes}m` : `${minutes}m`

  return (
    <Card className="overflow-hidden">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="relative">
          <img
            src={session.thumbnail || "/placeholder.svg"}
            alt={session.title}
            className="w-full h-full object-cover md:h-64"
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
          <div className="absolute bottom-3 left-3">
            <Badge variant="secondary" className="flex items-center gap-1">
              <Clock className="h-3 w-3" />
              <span>Live for {durationText}</span>
            </Badge>
          </div>
        </div>

        <div className="md:col-span-2 p-4 space-y-4">
          <div className="space-y-2">
            <div className="flex justify-between items-start">
              <h3 className="text-xl font-semibold">{session.title}</h3>
              <Avatar>
                <AvatarImage src={session.streamer.avatar || "/placeholder.svg"} alt={session.streamer.name} />
                <AvatarFallback>{session.streamer.name[0]}</AvatarFallback>
              </Avatar>
            </div>
            <p className="text-muted">{session.description}</p>
          </div>

          <div className="flex flex-wrap gap-2">
            {session.tags.map((tag: string) => (
              <Badge key={tag} variant="secondary" className="text-xs">
                #{tag}
              </Badge>
            ))}
          </div>

          {session.codeRepository && (
            <a
              href={session.codeRepository}
              target="_blank"
              rel="noreferrer"
              className="text-sm text-accent-blue hover:underline"
            >
              View code repository
            </a>
          )}

          <div className="flex flex-wrap gap-4 mt-auto">
            <Button className="button-primary text-white">Join Session</Button>
            <Button variant="outline">Set Reminder</Button>
          </div>
        </div>
      </div>
    </Card>
  )
}

function ScheduledSessionCard({ session }: { session: any }) {
  const scheduledDate = new Date(session.scheduledFor)
  const formattedDate = new Intl.DateTimeFormat("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  }).format(scheduledDate)

  return (
    <Card className="overflow-hidden">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="relative">
          <img
            src={session.thumbnail || "/placeholder.svg"}
            alt={session.title}
            className="w-full h-full object-cover md:h-48 opacity-90"
          />
          <div className="absolute top-3 left-3">
            <Badge className="bg-accent-blue text-white flex items-center gap-1">
              <Calendar className="h-3 w-3" />
              <span>SCHEDULED</span>
            </Badge>
          </div>
        </div>

        <div className="md:col-span-2 p-4 space-y-4">
          <div className="space-y-2">
            <div className="flex justify-between items-start">
              <h3 className="text-xl font-semibold">{session.title}</h3>
              <Avatar>
                <AvatarImage src={session.streamer.avatar || "/placeholder.svg"} alt={session.streamer.name} />
                <AvatarFallback>{session.streamer.name[0]}</AvatarFallback>
              </Avatar>
            </div>
            <p className="text-muted">{session.description}</p>
            <p className="text-sm font-medium flex items-center gap-1">
              <Calendar className="h-4 w-4 text-accent-blue" />
              <span>{formattedDate}</span>
              <span className="text-muted">({session.duration} min)</span>
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {session.tags.map((tag: string) => (
              <Badge key={tag} variant="secondary" className="text-xs">
                #{tag}
              </Badge>
            ))}
          </div>

          <div className="flex flex-wrap gap-4 mt-auto">
            <Button variant="outline">Set Reminder</Button>
            <Button variant="ghost" size="sm">
              Add to Calendar
            </Button>
          </div>
        </div>
      </div>
    </Card>
  )
}

function PastSessionCard({ session }: { session: any }) {
  const sessionDate = new Date(session.startedAt!)
  const formattedDate = new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(sessionDate)

  return (
    <Card className="overflow-hidden">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="relative">
          <img
            src={session.thumbnail || "/placeholder.svg"}
            alt={session.title}
            className="w-full h-full object-cover md:h-48 opacity-80"
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <Button variant="outline" className="bg-background/60 backdrop-blur-sm">
              Watch Recording
            </Button>
          </div>
        </div>

        <div className="md:col-span-2 p-4 space-y-4">
          <div className="space-y-2">
            <div className="flex justify-between items-start">
              <h3 className="text-xl font-semibold">{session.title}</h3>
              <Avatar>
                <AvatarImage src={session.streamer.avatar || "/placeholder.svg"} alt={session.streamer.name} />
                <AvatarFallback>{session.streamer.name[0]}</AvatarFallback>
              </Avatar>
            </div>
            <p className="text-muted">{session.description}</p>
            <p className="text-sm text-muted">
              Streamed on {formattedDate} ({session.duration} min)
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {session.tags.map((tag: string) => (
              <Badge key={tag} variant="secondary" className="text-xs">
                #{tag}
              </Badge>
            ))}
          </div>

          {session.highlights.length > 0 && (
            <div className="space-y-2">
              <h4 className="text-sm font-medium">Highlights</h4>
              <div className="space-y-1">
                {session.highlights.slice(0, 2).map((highlight: any, index: number) => (
                  <div key={index} className="flex items-center gap-2 text-sm">
                    <Badge variant="outline" className="text-xs">
                      {highlight.timestamp}
                    </Badge>
                    <span>{highlight.title}</span>
                  </div>
                ))}
                {session.highlights.length > 2 && (
                  <Button variant="ghost" size="sm" className="text-sm text-muted">
                    See all {session.highlights.length} highlights
                  </Button>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </Card>
  )
}
