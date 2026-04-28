import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { yourCommunities } from "@/mock-data/communities"
import Link from "next/link"
import { Plus, Star, Clock } from "lucide-react"

export default function YourCommunitiesPage() {
  return (
    <div className="container py-6 space-y-8">
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold tracking-tight">Your Communities</h1>
            <p className="text-muted-foreground mt-2">Communities you've joined or created</p>
          </div>
          <Button asChild>
            <Link href="/create">
              <Plus className="mr-2 h-4 w-4" />
              Create Community
            </Link>
          </Button>
        </div>
      </section>

      <Tabs defaultValue="joined">
        <TabsList>
          <TabsTrigger value="joined">Joined</TabsTrigger>
          <TabsTrigger value="created">Created</TabsTrigger>
          <TabsTrigger value="favorite">Favorites</TabsTrigger>
          <TabsTrigger value="recent">Recently Visited</TabsTrigger>
        </TabsList>

        <TabsContent value="joined" className="mt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {yourCommunities.map((community) => (
              <Card key={community.id} className="overflow-hidden">
                <div className="h-32 bg-gradient-to-r from-primary/20 to-primary/10 relative">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <community.icon className="h-16 w-16 text-primary/40" />
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="absolute top-2 right-2 h-8 w-8 rounded-full bg-background/80"
                  >
                    <Star className="h-4 w-4" />
                  </Button>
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
                    <span className="mx-2">•</span>
                    <span className="flex items-center">
                      <Clock className="mr-1 h-3 w-3" />
                      Last active today
                    </span>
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

          {yourCommunities.length === 0 && (
            <div className="text-center py-12 border rounded-lg bg-muted/20">
              <div className="mx-auto w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-4">
                <Plus className="h-8 w-8 text-muted-foreground" />
              </div>
              <h3 className="text-lg font-medium mb-1">No communities joined yet</h3>
              <p className="text-muted-foreground max-w-md mx-auto">
                You haven't joined any communities yet. Explore communities to find ones that match your interests.
              </p>
              <div className="flex justify-center gap-4 mt-4">
                <Button asChild>
                  <Link href="/explore">Explore Communities</Link>
                </Button>
                <Button variant="outline" asChild>
                  <Link href="/create">Create Community</Link>
                </Button>
              </div>
            </div>
          )}
        </TabsContent>

        <TabsContent value="created" className="mt-6">
          <div className="text-center py-12 border rounded-lg bg-muted/20">
            <div className="mx-auto w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-4">
              <Plus className="h-8 w-8 text-muted-foreground" />
            </div>
            <h3 className="text-lg font-medium mb-1">No communities created yet</h3>
            <p className="text-muted-foreground max-w-md mx-auto">
              You haven't created any communities yet. Create your own community to connect with like-minded developers.
            </p>
            <Button className="mt-4" asChild>
              <Link href="/create">Create Community</Link>
            </Button>
          </div>
        </TabsContent>

        <TabsContent value="favorite" className="mt-6">
          <div className="text-center py-12 border rounded-lg bg-muted/20">
            <div className="mx-auto w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-4">
              <Star className="h-8 w-8 text-muted-foreground" />
            </div>
            <h3 className="text-lg font-medium mb-1">No favorite communities yet</h3>
            <p className="text-muted-foreground max-w-md mx-auto">
              You haven't added any communities to your favorites yet. Star communities to access them quickly.
            </p>
            <Button className="mt-4" asChild>
              <Link href="/explore">Explore Communities</Link>
            </Button>
          </div>
        </TabsContent>

        <TabsContent value="recent" className="mt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {yourCommunities.slice(0, 2).map((community) => (
              <Card key={community.id} className="overflow-hidden">
                <div className="h-32 bg-gradient-to-r from-primary/20 to-primary/10 relative">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <community.icon className="h-16 w-16 text-primary/40" />
                  </div>
                  <Badge className="absolute top-2 right-2 bg-primary">
                    <Clock className="mr-1 h-3 w-3" />
                    Visited today
                  </Badge>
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
        </TabsContent>
      </Tabs>
    </div>
  )
}
