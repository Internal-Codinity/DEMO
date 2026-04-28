import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import { yourCommunities } from "@/mock-data/communities"

export function YourCommunities() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {yourCommunities.map((community) => (
        <Card key={community.id} className="overflow-hidden">
          <div className="h-32 bg-gradient-to-r from-primary/20 to-primary/10 relative">
            <div className="absolute inset-0 flex items-center justify-center">
              <community.icon className="h-16 w-16 text-primary/40" />
            </div>
          </div>
          <CardHeader className="pb-2">
            <div className="flex justify-between items-start">
              <CardTitle className="text-xl">{community.name}</CardTitle>
              <Avatar className="h-8 w-8 border-2 border-background">
                <AvatarImage src={community.avatar || "/placeholder.svg"} />
                <AvatarFallback>{community.name.charAt(0)}</AvatarFallback>
              </Avatar>
            </div>
            <CardDescription>{community.description}</CardDescription>
          </CardHeader>
          <CardContent className="pb-2">
            <div className="flex flex-wrap gap-2">
              {community.tags.map((tag) => (
                <Badge key={tag} variant="secondary">
                  {tag}
                </Badge>
              ))}
            </div>
            <div className="mt-4 flex items-center text-sm text-muted-foreground">
              <span>{community.members} members</span>
              <span className="mx-2">•</span>
              <span>{community.posts} posts</span>
            </div>
          </CardContent>
          <CardFooter>
            <Button asChild variant="outline" className="w-full">
              <Link href={`/community/${community.id}`}>View Community</Link>
            </Button>
          </CardFooter>
        </Card>
      ))}
    </div>
  )
}
