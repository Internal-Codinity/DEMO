import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Separator } from "@/components/ui/separator"
import { Edit, MapPin, Calendar, LinkIcon, Twitter, Github, Linkedin } from "lucide-react"
import { getCurrentUser } from "@/lib/mock-data/utils"
import Link from "next/link"

export default function ProfilePage() {
  const user = getCurrentUser()

  return (
    <div className="space-y-8">
      <Card>
        <CardContent className="p-0">
          {/* Cover Image */}
          <div className="h-48 bg-gradient-to-r from-purple-500 to-pink-500 rounded-t-lg relative">
            <Button size="sm" variant="outline" className="absolute top-4 right-4 bg-background/80">
              <Edit className="h-4 w-4 mr-2" />
              Edit Cover
            </Button>
          </div>

          {/* Profile Info */}
          <div className="px-6 pb-6 relative">
            <div className="flex flex-col md:flex-row gap-6 items-start">
              {/* Avatar */}
              <div className="-mt-12 relative">
                <Avatar className="h-24 w-24 border-4 border-background">
                  <AvatarImage src={user.avatar || "/placeholder.svg"} alt={user.name} />
                  <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <Button size="sm" variant="outline" className="absolute bottom-0 right-0 rounded-full h-8 w-8 p-0">
                  <Edit className="h-4 w-4" />
                  <span className="sr-only">Edit profile picture</span>
                </Button>
              </div>

              {/* User Info */}
              <div className="flex-1 space-y-3 pt-4 md:pt-0">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-2">
                  <div>
                    <h1 className="text-2xl font-bold">{user.name}</h1>
                    <p className="text-muted-foreground">@{user.username}</p>
                  </div>
                  <Button>
                    <Edit className="h-4 w-4 mr-2" />
                    Edit Profile
                  </Button>
                </div>

                <p>{user.bio}</p>

                <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                  {user.location && (
                    <div className="flex items-center gap-1">
                      <MapPin className="h-4 w-4" />
                      <span>{user.location}</span>
                    </div>
                  )}
                  {user.joinDate && (
                    <div className="flex items-center gap-1">
                      <Calendar className="h-4 w-4" />
                      <span>Joined {user.joinDate}</span>
                    </div>
                  )}
                  {user.website && (
                    <div className="flex items-center gap-1">
                      <LinkIcon className="h-4 w-4" />
                      <a href={user.website} target="_blank" rel="noopener noreferrer" className="hover:underline">
                        {user.website.replace(/^https?:\/\//, "")}
                      </a>
                    </div>
                  )}
                </div>

                {/* Social Links */}
                <div className="flex gap-2">
                  {user.social.twitter && (
                    <Button variant="ghost" size="sm" asChild>
                      <Link
                        href={`https://twitter.com/${user.social.twitter}`}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <Twitter className="h-4 w-4 mr-1" />
                        <span>{user.social.twitter}</span>
                      </Link>
                    </Button>
                  )}
                  {user.social.github && (
                    <Button variant="ghost" size="sm" asChild>
                      <Link href={`https://github.com/${user.social.github}`} target="_blank" rel="noopener noreferrer">
                        <Github className="h-4 w-4 mr-1" />
                        <span>{user.social.github}</span>
                      </Link>
                    </Button>
                  )}
                  {user.social.linkedin && (
                    <Button variant="ghost" size="sm" asChild>
                      <Link
                        href={`https://linkedin.com/in/${user.social.linkedin}`}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <Linkedin className="h-4 w-4 mr-1" />
                        <span>{user.social.linkedin}</span>
                      </Link>
                    </Button>
                  )}
                </div>
              </div>
            </div>

            {/* Stats */}
            <div className="flex flex-wrap gap-6 mt-6">
              <div className="text-center">
                <p className="text-2xl font-bold">{user.stats.bits}</p>
                <p className="text-sm text-muted-foreground">Bits</p>
              </div>
              <Separator orientation="vertical" className="h-12" />
              <div className="text-center">
                <p className="text-2xl font-bold">{user.stats.followers}</p>
                <p className="text-sm text-muted-foreground">Followers</p>
              </div>
              <Separator orientation="vertical" className="h-12" />
              <div className="text-center">
                <p className="text-2xl font-bold">{user.stats.following}</p>
                <p className="text-sm text-muted-foreground">Following</p>
              </div>
              <Separator orientation="vertical" className="h-12" />
              <div className="text-center">
                <p className="text-2xl font-bold">{user.stats.streak}</p>
                <p className="text-sm text-muted-foreground">Day Streak</p>
              </div>
            </div>

            {/* Skills */}
            <div className="mt-6">
              <h3 className="text-sm font-medium mb-2">Skills</h3>
              <div className="flex flex-wrap gap-2">
                {user.skills.map((skill) => (
                  <Badge key={skill} variant="secondary">
                    {skill}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Tabs defaultValue="bits">
        <TabsList className="w-full justify-start">
          <TabsTrigger value="bits">Bits</TabsTrigger>
          <TabsTrigger value="projects">Projects</TabsTrigger>
          <TabsTrigger value="activity">Activity</TabsTrigger>
          <TabsTrigger value="followers">Followers</TabsTrigger>
        </TabsList>
        <TabsContent value="bits" className="mt-6">
          <div className="grid grid-cols-1 gap-6">
            {/* Bits will be displayed here */}
            {Array.from({ length: 3 }).map((_, i) => (
              <Card key={i}>
                <CardContent className="p-6">
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <h3 className="font-semibold text-lg">Sample Bit {i + 1}</h3>
                      <Badge>JavaScript</Badge>
                    </div>
                    <p className="text-muted-foreground">
                      This is a sample bit showcasing some code or learning experience.
                    </p>
                    <div className="flex gap-4 text-sm text-muted-foreground">
                      <span>{10 * (i + 1)} likes</span>
                      <span>{2 * (i + 1)} comments</span>
                      <span>{i + 1} days ago</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
        <TabsContent value="projects" className="mt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Projects will be displayed here */}
            {Array.from({ length: 4 }).map((_, i) => (
              <Card key={i}>
                <CardContent className="p-6">
                  <div className="space-y-2">
                    <h3 className="font-semibold text-lg">Project {i + 1}</h3>
                    <p className="text-muted-foreground">
                      A sample project description showcasing your development skills.
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {["React", "TypeScript", "Node.js"].map((tech) => (
                        <Badge key={tech} variant="outline">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
        <TabsContent value="activity" className="mt-6">
          <Card>
            <CardContent className="p-6">
              <div className="space-y-6">
                {/* Activity timeline will be displayed here */}
                {Array.from({ length: 5 }).map((_, i) => (
                  <div key={i} className="flex gap-4">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                      <span className="text-primary font-medium">{i + 1}</span>
                    </div>
                    <div>
                      <p className="font-medium">Activity {i + 1}</p>
                      <p className="text-sm text-muted-foreground">
                        Description of the activity that happened {i + 1} days ago.
                      </p>
                      <p className="text-xs text-muted-foreground mt-1">{i + 1} days ago</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="followers" className="mt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Followers will be displayed here */}
            {Array.from({ length: 6 }).map((_, i) => (
              <Card key={i}>
                <CardContent className="p-4">
                  <div className="flex items-center gap-4">
                    <Avatar>
                      <AvatarImage src={`/placeholder.svg?height=40&width=40`} />
                      <AvatarFallback>U{i + 1}</AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-medium">User {i + 1}</p>
                      <p className="text-sm text-muted-foreground">@user{i + 1}</p>
                    </div>
                    <Button size="sm" variant="outline" className="ml-auto">
                      Follow
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
