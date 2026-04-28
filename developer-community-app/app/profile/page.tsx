import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Calendar } from "@/components/ui/calendar"
import { Textarea } from "@/components/ui/textarea"
import { buildLogs } from "@/mock-data/build-logs"
import { streakData } from "@/mock-data/streaks"
import { Github, Twitter, Globe, Linkedin, CalendarIcon, Bookmark, Code, FileText, Award } from "lucide-react"

export default function ProfilePage() {
  const userData = {
    name: "Sarah Chen",
    username: "sarahcodes",
    avatar: "/placeholder.svg?height=120&width=120&text=SC",
    bio: "Full-stack developer passionate about building in public. Currently working on CodeCraft and contributing to open source.",
    location: "San Francisco, CA",
    website: "https://sarahchen.dev",
    github: "sarahcodes",
    twitter: "sarahcodes",
    linkedin: "sarahchen",
    joinedDate: "January 2023",
    stats: {
      projects: 5,
      buildDays: 78,
      followers: 342,
      following: 128,
    },
    skills: ["React", "TypeScript", "Node.js", "Next.js", "GraphQL", "TailwindCSS"],
  }

  // Get streak data
  const userStreak = streakData[0]

  return (
    <div className="space-y-8">
      {/* Profile Header */}
      <div className="flex flex-col md:flex-row gap-6 items-start">
        <Avatar className="h-24 w-24 border-4 border-border">
          <AvatarImage src={userData.avatar || "/placeholder.svg"} alt={userData.name} />
          <AvatarFallback>
            {userData.name
              .split(" ")
              .map((n) => n[0])
              .join("")}
          </AvatarFallback>
        </Avatar>

        <div className="flex-1 space-y-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold">{userData.name}</h1>
              <p className="text-muted">@{userData.username}</p>
            </div>
            <div className="flex gap-2">
              <Button variant="outline">Follow</Button>
              <Button className="button-primary text-white">Message</Button>
            </div>
          </div>

          <p className="text-muted">{userData.bio}</p>

          <div className="flex flex-wrap gap-4 text-sm text-muted">
            {userData.location && (
              <div className="flex items-center gap-1">
                <span>📍</span>
                <span>{userData.location}</span>
              </div>
            )}
            {userData.website && (
              <a
                href={userData.website}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1 hover:text-foreground"
              >
                <Globe className="h-4 w-4" />
                <span>{new URL(userData.website).hostname}</span>
              </a>
            )}
            {userData.github && (
              <a
                href={`https://github.com/${userData.github}`}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1 hover:text-foreground"
              >
                <Github className="h-4 w-4" />
                <span>{userData.github}</span>
              </a>
            )}
            {userData.twitter && (
              <a
                href={`https://twitter.com/${userData.twitter}`}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1 hover:text-foreground"
              >
                <Twitter className="h-4 w-4" />
                <span>{userData.twitter}</span>
              </a>
            )}
            {userData.linkedin && (
              <a
                href={`https://linkedin.com/in/${userData.linkedin}`}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1 hover:text-foreground"
              >
                <Linkedin className="h-4 w-4" />
                <span>{userData.linkedin}</span>
              </a>
            )}
            <div className="flex items-center gap-1">
              <CalendarIcon className="h-4 w-4" />
              <span>Joined {userData.joinedDate}</span>
            </div>
          </div>

          <div className="flex flex-wrap gap-4">
            <div className="text-center">
              <p className="text-xl font-bold">{userData.stats.projects}</p>
              <p className="text-sm text-muted">Projects</p>
            </div>
            <div className="text-center">
              <p className="text-xl font-bold">{userData.stats.buildDays}</p>
              <p className="text-sm text-muted">Build Days</p>
            </div>
            <div className="text-center">
              <p className="text-xl font-bold">{userData.stats.followers}</p>
              <p className="text-sm text-muted">Followers</p>
            </div>
            <div className="text-center">
              <p className="text-xl font-bold">{userData.stats.following}</p>
              <p className="text-sm text-muted">Following</p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {userData.skills.map((skill) => (
              <Badge key={skill} variant="secondary">
                {skill}
              </Badge>
            ))}
          </div>
        </div>
      </div>

      {/* Dev Diary / Daily Journal (Hero Section) */}
      <Card className="border-accent-purple border-2">
        <CardHeader className="pb-2">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-bold flex items-center gap-2">
              <FileText className="h-5 w-5 text-accent-purple" />
              Dev Diary
            </h2>
            <Button variant="ghost" size="sm" className="text-muted">
              View All Entries
            </Button>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <h3 className="font-medium">Today's Journal</h3>
              <Badge variant="outline" className="text-xs">
                Private
              </Badge>
            </div>
            <Textarea
              placeholder="What's on your mind today? Share your thoughts, blockers, ideas, or learnings..."
              className="min-h-[120px]"
            />
            <div className="flex justify-between items-center">
              <div className="flex gap-2">
                <Button variant="outline" size="sm">
                  <Code className="h-4 w-4 mr-1" />
                  Add Code
                </Button>
                <Button variant="outline" size="sm">
                  <Bookmark className="h-4 w-4 mr-1" />
                  Save Draft
                </Button>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="sm">
                  Publish
                </Button>
                <Button className="button-primary text-white" size="sm">
                  Save Private
                </Button>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="font-medium">Recent Journal Entries</h3>

            <div className="space-y-3">
              {[
                {
                  date: "Yesterday",
                  title: "Debugging the authentication flow",
                  excerpt: "Spent most of the day tracking down a subtle bug in the JWT refresh mechanism...",
                  isPublic: true,
                  tags: ["debugging", "auth"],
                },
                {
                  date: "3 days ago",
                  title: "Ideas for improving the UI",
                  excerpt: "Brainstorming some ideas to make the dashboard more intuitive. Thinking about...",
                  isPublic: false,
                  tags: ["ui", "ideas"],
                },
                {
                  date: "1 week ago",
                  title: "Learning GraphQL subscriptions",
                  excerpt: "Started implementing real-time features using GraphQL subscriptions today...",
                  isPublic: true,
                  tags: ["learning", "graphql"],
                },
              ].map((entry, index) => (
                <div key={index} className="p-3 border border-border rounded-md">
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="font-medium">{entry.title}</h4>
                      <p className="text-sm text-muted">{entry.date}</p>
                    </div>
                    <Badge variant={entry.isPublic ? "default" : "outline"}>
                      {entry.isPublic ? "Public" : "Private"}
                    </Badge>
                  </div>
                  <p className="text-sm text-muted mt-2">{entry.excerpt}</p>
                  <div className="flex gap-2 mt-2">
                    {entry.tags.map((tag) => (
                      <Badge key={tag} variant="secondary" className="text-xs">
                        #{tag}
                      </Badge>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Open Build Templates & Starters (Pinned by devs in their profiles) */}
      <Card>
        <CardHeader className="pb-2">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-bold flex items-center gap-2">
              <Award className="h-5 w-5 text-accent-orange" />
              Pinned Templates & Starters
            </h2>
            <Button variant="ghost" size="sm" className="text-muted">
              View All
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              {
                name: "Next.js SaaS Starter",
                description:
                  "A complete SaaS starter kit with authentication, subscription payments, and user dashboard",
                stars: 128,
                forks: 42,
                tags: ["nextjs", "saas", "typescript"],
              },
              {
                name: "React Native Social App Template",
                description: "Mobile social network starter with authentication, profiles, and real-time chat",
                stars: 87,
                forks: 23,
                tags: ["react-native", "mobile", "social"],
              },
              {
                name: "AI Agent Boilerplate",
                description: "Start building AI agents with this template featuring OpenAI integration and memory",
                stars: 156,
                forks: 38,
                tags: ["ai", "openai", "agents"],
              },
              {
                name: "Chrome Extension Starter",
                description: "Build browser extensions quickly with this React-based template and build system",
                stars: 64,
                forks: 18,
                tags: ["extension", "chrome", "react"],
              },
            ].map((template, index) => (
              <Card key={index} className="border border-border">
                <CardContent className="p-4 space-y-3">
                  <div>
                    <h3 className="font-medium">{template.name}</h3>
                    <p className="text-sm text-muted">{template.description}</p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {template.tags.map((tag) => (
                      <Badge key={tag} variant="secondary" className="text-xs">
                        #{tag}
                      </Badge>
                    ))}
                  </div>
                  <div className="flex justify-between items-center">
                    <div className="flex gap-3 text-sm text-muted">
                      <span>⭐ {template.stars}</span>
                      <span>🍴 {template.forks}</span>
                    </div>
                    <Button size="sm">Use Template</Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>

      <Tabs defaultValue="activity" className="space-y-4">
        <TabsList className="grid grid-cols-4 md:w-[600px]">
          <TabsTrigger value="activity">Activity</TabsTrigger>
          <TabsTrigger value="projects">Projects</TabsTrigger>
          <TabsTrigger value="streaks">Streaks</TabsTrigger>
          <TabsTrigger value="contributions">Contributions</TabsTrigger>
        </TabsList>

        <TabsContent value="activity" className="space-y-6">
          {buildLogs
            .filter((log) => log.author.username === "sarahcodes")
            .map((log) => (
              <Card key={log.id} className="overflow-hidden">
                <CardContent className="p-4">
                  <div className="space-y-3">
                    <div className="flex items-center gap-2 text-sm text-muted">
                      <span>{log.date}</span>
                      {log.projectName && (
                        <>
                          <span>•</span>
                          <Badge variant="outline" className="bg-card text-foreground">
                            {log.projectName}
                          </Badge>
                        </>
                      )}
                    </div>
                    <h4 className="font-medium">{log.title}</h4>
                    <p className="text-muted">{log.content}</p>

                    {log.image && (
                      <div className="mt-4 rounded-md overflow-hidden border border-border">
                        <img src={log.image || "/placeholder.svg"} alt="Build update" className="w-full object-cover" />
                      </div>
                    )}

                    {log.codeSnippet && (
                      <div className="bg-background/50 p-3 rounded-md border border-border overflow-x-auto">
                        <pre className="text-xs text-muted">{log.codeSnippet}</pre>
                      </div>
                    )}

                    <div className="flex flex-wrap gap-2 mt-1">
                      {log.tags.map((tag) => (
                        <Badge key={tag} variant="secondary" className="text-xs">
                          #{tag}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
        </TabsContent>

        <TabsContent value="streaks" className="space-y-6">
          <Card>
            <CardContent className="p-4 space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="h-12 w-12 rounded-full bg-card flex items-center justify-center">
                    <span className="text-2xl">🔥</span>
                  </div>
                  <div>
                    <p className="text-3xl font-bold">{userStreak.currentStreak}</p>
                    <p className="text-sm text-muted">day streak</p>
                  </div>
                </div>
                <div>
                  <p className="text-sm text-muted">Longest streak: {userStreak.longestStreak} days</p>
                  <p className="text-sm text-muted">Total build days: {userStreak.totalDays}</p>
                </div>
              </div>

              <Calendar
                mode="default"
                className="rounded-md border"
                modifiers={{
                  active: (date) => {
                    const dateStr = date.toISOString().split("T")[0]
                    return userStreak.calendar.some((day) => day.date === dateStr && day.status === "active")
                  },
                }}
                modifiersClassNames={{
                  active: "bg-accent-orange text-white",
                }}
              />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="projects" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[1, 2, 3, 4].map((i) => (
              <Card key={i} className="overflow-hidden">
                <div className="h-40 bg-gradient-to-r from-accent-blue to-accent-purple" />
                <CardContent className="p-4 space-y-3">
                  <h3 className="font-semibold text-lg">Project {i}</h3>
                  <p className="text-muted">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <Badge variant="secondary">React</Badge>
                    <Badge variant="secondary">TypeScript</Badge>
                    <Badge variant="secondary">TailwindCSS</Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <div className="text-sm text-muted">Updated 3 days ago</div>
                    <Button variant="outline" size="sm">
                      View Project
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="contributions" className="space-y-6">
          <Card>
            <CardContent className="p-4">
              <p className="text-muted">Contribution graph will be displayed here.</p>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
