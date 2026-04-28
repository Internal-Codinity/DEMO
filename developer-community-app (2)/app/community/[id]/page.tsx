import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { getCommunityById } from "@/mock-data/communities"
import { Bell, MessageSquare, Settings, Share2, Users } from "lucide-react"
import { CommunityChat } from "@/components/community/community-chat"
import { CommunityMembers } from "@/components/community/community-members"
import { CommunitySettings } from "@/components/community/community-settings"
import { notFound } from "next/navigation"

export default function CommunityPage({ params }: { params: { id: string } }) {
  const community = getCommunityById(params.id)

  if (!community) {
    notFound()
  }

  return (
    <div className="container py-6 space-y-8">
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Avatar className="h-16 w-16">
              <AvatarImage src={community.avatar || "/placeholder.svg"} />
              <AvatarFallback>{community.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <div>
              <h1 className="text-4xl font-bold tracking-tight">{community.name}</h1>
              <div className="flex items-center gap-2 mt-1">
                <span className="text-muted-foreground">{community.members} members</span>
                <span className="text-muted-foreground">•</span>
                <span className="text-muted-foreground">{community.posts} posts</span>
              </div>
              <div className="flex flex-wrap gap-2 mt-2">
                {community.tags.map((tag) => (
                  <Badge key={tag} variant="secondary">
                    {tag}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="icon">
              <Bell className="h-4 w-4" />
            </Button>
            <Button variant="outline" size="icon">
              <Share2 className="h-4 w-4" />
            </Button>
            <Button>Join Community</Button>
          </div>
        </div>
        <p className="text-muted-foreground max-w-3xl">{community.description}</p>
      </section>

      <Tabs defaultValue="chat" className="w-full">
        <TabsList className="grid w-full max-w-md grid-cols-3">
          <TabsTrigger value="chat">
            <MessageSquare className="h-4 w-4 mr-2" />
            Chat
          </TabsTrigger>
          <TabsTrigger value="members">
            <Users className="h-4 w-4 mr-2" />
            Members
          </TabsTrigger>
          <TabsTrigger value="settings">
            <Settings className="h-4 w-4 mr-2" />
            Settings
          </TabsTrigger>
        </TabsList>
        <TabsContent value="chat" className="mt-6">
          <CommunityChat communityId={community.id} />
        </TabsContent>
        <TabsContent value="members" className="mt-6">
          <CommunityMembers communityId={community.id} />
        </TabsContent>
        <TabsContent value="settings" className="mt-6">
          <CommunitySettings communityId={community.id} />
        </TabsContent>
      </Tabs>
    </div>
  )
}
