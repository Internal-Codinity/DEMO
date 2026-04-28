import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { getCommunityMembers } from "@/mock-data/members"
import { Search } from "lucide-react"

export function CommunityMembers({ communityId }: { communityId: string }) {
  const members = getCommunityMembers(communityId)

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>Community Members</CardTitle>
        <div className="relative mt-2">
          <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Search members..." className="pl-8" />
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {members.map((member) => (
            <div key={member.id} className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Avatar className="h-10 w-10">
                  <AvatarImage src={member.avatar || "/placeholder.svg"} />
                  <AvatarFallback>{member.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <div>
                  <div className="font-medium">{member.name}</div>
                  <div className="text-sm text-muted-foreground">{member.role}</div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                {member.isAdmin && <Badge>Admin</Badge>}
                {member.isModerator && <Badge variant="outline">Moderator</Badge>}
                <div className="text-sm text-muted-foreground">Joined {member.joinedDate}</div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
