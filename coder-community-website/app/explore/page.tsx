import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  Award,
  Code,
  Compass,
  Filter,
  Github,
  Globe,
  Layers,
  Linkedin,
  MapPin,
  Search,
  Sparkles,
  Star,
  TrendingUpIcon as Trending,
  Users,
} from "lucide-react"

export default function ExplorePage() {
  // Mock data for developers
  const developers = [
    {
      id: 1,
      name: "Sarah Johnson",
      username: "sarahj",
      avatar: "/placeholder.svg?height=80&width=80",
      role: "Senior Frontend Developer",
      location: "San Francisco, CA",
      company: "TechCorp Inc.",
      skills: ["React", "TypeScript", "Next.js", "GraphQL"],
      github: {
        username: "sarahj",
        repos: 32,
        stars: 156,
        contributions: 842,
      },
      leetcode: {
        username: "sarahj213",
        solved: 156,
        ranking: 12456,
      },
      stackoverflow: {
        username: "sarah.johnson",
        reputation: 1243,
      },
      followers: 124,
      following: 87,
      featured: true,
    },
    {
      id: 2,
      name: "Michael Chen",
      username: "mikechen",
      avatar: "/placeholder.svg?height=80&width=80",
      role: "Full Stack Developer",
      location: "New York, NY",
      company: "InnovateTech",
      skills: ["Node.js", "React", "MongoDB", "Docker"],
      github: {
        username: "mikechen",
        repos: 28,
        stars: 98,
        contributions: 623,
      },
      leetcode: {
        username: "mikechen42",
        solved: 124,
        ranking: 18765,
      },
      stackoverflow: {
        username: "michael.chen",
        reputation: 876,
      },
      followers: 87,
      following: 56,
      featured: false,
    },
    {
      id: 3,
      name: "Emily Wilson",
      username: "emilyw",
      avatar: "/placeholder.svg?height=80&width=80",
      role: "DevOps Engineer",
      location: "Seattle, WA",
      company: "CloudTech Solutions",
      skills: ["AWS", "Kubernetes", "Docker", "Terraform", "CI/CD"],
      github: {
        username: "emilyw",
        repos: 24,
        stars: 132,
        contributions: 756,
      },
      leetcode: {
        username: "emilyw87",
        solved: 98,
        ranking: 24567,
      },
      stackoverflow: {
        username: "emily.wilson",
        reputation: 987,
      },
      followers: 103,
      following: 72,
      featured: true,
    },
    {
      id: 4,
      name: "David Lee",
      username: "davidlee",
      avatar: "/placeholder.svg?height=80&width=80",
      role: "Backend Developer",
      location: "Austin, TX",
      company: "DataSystems Inc.",
      skills: ["Python", "Django", "PostgreSQL", "Redis", "Celery"],
      github: {
        username: "davidlee",
        repos: 18,
        stars: 76,
        contributions: 512,
      },
      leetcode: {
        username: "davidlee123",
        solved: 112,
        ranking: 19876,
      },
      stackoverflow: {
        username: "david.lee",
        reputation: 765,
      },
      followers: 68,
      following: 45,
      featured: false,
    },
    {
      id: 5,
      name: "Lisa Taylor",
      username: "lisat",
      avatar: "/placeholder.svg?height=80&width=80",
      role: "UI/UX Designer & Developer",
      location: "Portland, OR",
      company: "DesignHub",
      skills: ["UI/UX", "Figma", "React", "CSS", "Tailwind CSS"],
      github: {
        username: "lisat",
        repos: 22,
        stars: 112,
        contributions: 487,
      },
      leetcode: {
        username: "lisat42",
        solved: 78,
        ranking: 32456,
      },
      stackoverflow: {
        username: "lisa.taylor",
        reputation: 654,
      },
      followers: 92,
      following: 63,
      featured: false,
    },
    {
      id: 6,
      name: "Alex Brown",
      username: "alexb",
      avatar: "/placeholder.svg?height=80&width=80",
      role: "Machine Learning Engineer",
      location: "Boston, MA",
      company: "AI Innovations",
      skills: ["Python", "TensorFlow", "PyTorch", "Data Science", "NLP"],
      github: {
        username: "alexb",
        repos: 26,
        stars: 187,
        contributions: 678,
      },
      leetcode: {
        username: "alexb789",
        solved: 134,
        ranking: 15678,
      },
      stackoverflow: {
        username: "alex.brown",
        reputation: 1087,
      },
      followers: 115,
      following: 82,
      featured: true,
    },
  ]

  // Mock data for trending topics
  const trendingTopics = [
    { name: "Next.js 13", count: 1243 },
    { name: "TypeScript", count: 982 },
    { name: "React Server Components", count: 756 },
    { name: "AI in Development", count: 621 },
    { name: "Web Performance", count: 543 },
  ]

  // Mock data for popular skills
  const popularSkills = [
    { name: "React", count: 3245 },
    { name: "JavaScript", count: 4567 },
    { name: "TypeScript", count: 2876 },
    { name: "Node.js", count: 2345 },
    { name: "Python", count: 2156 },
    { name: "AWS", count: 1987 },
    { name: "Docker", count: 1765 },
    { name: "Kubernetes", count: 1432 },
  ]

  // Mock data for top companies
  const topCompanies = [
    { name: "Google", developers: 156 },
    { name: "Microsoft", developers: 132 },
    { name: "Amazon", developers: 124 },
    { name: "Meta", developers: 98 },
    { name: "Netflix", developers: 76 },
  ]

  return (
    <div className="max-w-7xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold">Explore</h1>
        <div className="flex gap-3">
          <Button variant="outline">
            <Filter className="h-5 w-5 mr-2" />
            Filter
          </Button>
          <Button className="button-primary">
            <Compass className="h-5 w-5 mr-2" />
            Discover
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2 space-y-6">
          <Card>
            <CardContent className="p-4">
              <div className="relative">
                <Search className="absolute left-3 top-3 h-5 w-5 text-muted" />
                <input
                  type="text"
                  placeholder="Search developers, skills, companies..."
                  className="w-full pl-10 pr-4 py-2 bg-card border border-border rounded-lg"
                />
              </div>
            </CardContent>
          </Card>

          <Tabs defaultValue="developers">
            <TabsList className="grid grid-cols-4 w-[400px] mb-6">
              <TabsTrigger value="developers">Developers</TabsTrigger>
              <TabsTrigger value="companies">Companies</TabsTrigger>
              <TabsTrigger value="projects">Projects</TabsTrigger>
              <TabsTrigger value="jobs">Jobs</TabsTrigger>
            </TabsList>

            <TabsContent value="developers">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold">Top Developers</h2>
                <div className="flex items-center gap-2">
                  <select className="bg-card border border-border rounded-lg px-3 py-2 text-sm">
                    <option>Sort by: Featured</option>
                    <option>Most Followers</option>
                    <option>GitHub Stars</option>
                    <option>LeetCode Ranking</option>
                    <option>Stack Overflow Reputation</option>
                  </select>
                </div>
              </div>

              <div className="space-y-6">
                {developers.map((developer) => (
                  <Card key={developer.id} className={developer.featured ? "border-accent-orange" : ""}>
                    {developer.featured && (
                      <div className="bg-accent-orange text-white text-xs font-medium px-4 py-1">
                        Featured Developer
                      </div>
                    )}
                    <CardContent className="p-6">
                      <div className="flex flex-col md:flex-row gap-6">
                        <div className="flex flex-col items-center">
                          <Avatar className="h-24 w-24 mb-2">
                            <AvatarImage src={developer.avatar || "/placeholder.svg"} alt={developer.name} />
                            <AvatarFallback>{developer.name[0]}</AvatarFallback>
                          </Avatar>
                          <div className="text-center">
                            <div className="font-bold">{developer.name}</div>
                            <div className="text-sm text-muted">@{developer.username}</div>
                          </div>
                          <div className="flex gap-2 mt-3">
                            <Button variant="outline" size="sm" className="h-8 w-8 p-0">
                              <Github className="h-4 w-4" />
                            </Button>
                            <Button variant="outline" size="sm" className="h-8 w-8 p-0">
                              <Linkedin className="h-4 w-4" />
                            </Button>
                            <Button variant="outline" size="sm" className="h-8 w-8 p-0">
                              <Globe className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>

                        <div className="flex-1">
                          <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-4">
                            <div>
                              <div className="font-medium text-lg">{developer.role}</div>
                              <div className="flex items-center gap-1 text-sm text-muted">
                                <MapPin className="h-4 w-4" />
                                <span>{developer.location}</span>
                                {developer.company && (
                                  <>
                                    <span>•</span>
                                    <span>{developer.company}</span>
                                  </>
                                )}
                              </div>
                            </div>
                            <Button>Follow</Button>
                          </div>

                          <div className="flex flex-wrap gap-2 mb-4">
                            {developer.skills.map((skill) => (
                              <Badge key={skill} variant="outline" className="bg-card">
                                {skill}
                              </Badge>
                            ))}
                          </div>

                          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                            <div className="bg-card p-3 rounded-lg">
                              <div className="flex items-center gap-2 text-sm text-muted mb-1">
                                <Github className="h-4 w-4" />
                                <span>GitHub</span>
                              </div>
                              <div className="flex items-center justify-between">
                                <div className="text-xs text-muted">Repos</div>
                                <div className="font-medium">{developer.github.repos}</div>
                              </div>
                              <div className="flex items-center justify-between">
                                <div className="text-xs text-muted">Stars</div>
                                <div className="font-medium">{developer.github.stars}</div>
                              </div>
                            </div>

                            <div className="bg-card p-3 rounded-lg">
                              <div className="flex items-center gap-2 text-sm text-muted mb-1">
                                <Code className="h-4 w-4" />
                                <span>LeetCode</span>
                              </div>
                              <div className="flex items-center justify-between">
                                <div className="text-xs text-muted">Solved</div>
                                <div className="font-medium">{developer.leetcode.solved}</div>
                              </div>
                              <div className="flex items-center justify-between">
                                <div className="text-xs text-muted">Ranking</div>
                                <div className="font-medium">#{developer.leetcode.ranking}</div>
                              </div>
                            </div>

                            <div className="bg-card p-3 rounded-lg">
                              <div className="flex items-center gap-2 text-sm text-muted mb-1">
                                <Award className="h-4 w-4" />
                                <span>Stack Overflow</span>
                              </div>
                              <div className="flex items-center justify-between">
                                <div className="text-xs text-muted">Reputation</div>
                                <div className="font-medium">{developer.stackoverflow.reputation}</div>
                              </div>
                            </div>

                            <div className="bg-card p-3 rounded-lg">
                              <div className="flex items-center gap-2 text-sm text-muted mb-1">
                                <Users className="h-4 w-4" />
                                <span>Network</span>
                              </div>
                              <div className="flex items-center justify-between">
                                <div className="text-xs text-muted">Followers</div>
                                <div className="font-medium">{developer.followers}</div>
                              </div>
                              <div className="flex items-center justify-between">
                                <div className="text-xs text-muted">Following</div>
                                <div className="font-medium">{developer.following}</div>
                              </div>
                            </div>
                          </div>

                          <Button variant="outline" size="sm" className="w-full">
                            View Profile
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <div className="flex items-center justify-center mt-8">
                <Button variant="outline" className="mr-2">
                  Previous
                </Button>
                <Button className="mx-1 bg-accent-purple text-white">1</Button>
                <Button variant="outline" className="mx-1">
                  2
                </Button>
                <Button variant="outline" className="mx-1">
                  3
                </Button>
                <Button variant="outline" className="ml-2">
                  Next
                </Button>
              </div>
            </TabsContent>

            <TabsContent value="companies">
              <div className="text-center py-12">
                <h3 className="text-xl font-medium mb-2">Companies will appear here</h3>
                <p className="text-muted mb-6">Explore tech companies and their developer teams</p>
                <Button variant="outline">Browse Companies</Button>
              </div>
            </TabsContent>

            <TabsContent value="projects">
              <div className="text-center py-12">
                <h3 className="text-xl font-medium mb-2">Projects will appear here</h3>
                <p className="text-muted mb-6">Discover open source and community projects</p>
                <Button variant="outline">Browse Projects</Button>
              </div>
            </TabsContent>

            <TabsContent value="jobs">
              <div className="text-center py-12">
                <h3 className="text-xl font-medium mb-2">Jobs will appear here</h3>
                <p className="text-muted mb-6">Find developer job opportunities</p>
                <Button variant="outline">Browse Jobs</Button>
              </div>
            </TabsContent>
          </Tabs>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-lg flex items-center">
                <Trending className="h-5 w-5 mr-2 text-accent-orange" />
                Trending Topics
              </CardTitle>
              <CardDescription>Popular discussions in the community</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {trendingTopics.map((topic) => (
                  <div key={topic.name} className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-1 h-6 bg-accent-purple rounded-full" />
                      <span>{topic.name}</span>
                    </div>
                    <span className="text-xs text-muted">{topic.count} posts</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-lg flex items-center">
                <Sparkles className="h-5 w-5 mr-2 text-accent-blue" />
                Popular Skills
              </CardTitle>
              <CardDescription>Most in-demand developer skills</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {popularSkills.map((skill) => (
                  <Badge key={skill.name} variant="outline" className="bg-card">
                    {skill.name}
                    <span className="ml-1 text-xs text-muted">({skill.count})</span>
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-lg flex items-center">
                <Layers className="h-5 w-5 mr-2 text-accent-purple" />
                Top Companies
              </CardTitle>
              <CardDescription>Companies with most developers</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {topCompanies.map((company) => (
                  <div key={company.name} className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-card flex items-center justify-center">
                        {company.name[0]}
                      </div>
                      <span>{company.name}</span>
                    </div>
                    <span className="text-xs text-muted">{company.developers} developers</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-lg">Leaderboards</CardTitle>
              <CardDescription>Top performers in the community</CardDescription>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="github">
                <TabsList className="grid grid-cols-3 w-full mb-4">
                  <TabsTrigger value="github">GitHub</TabsTrigger>
                  <TabsTrigger value="leetcode">LeetCode</TabsTrigger>
                  <TabsTrigger value="stackoverflow">Stack Overflow</TabsTrigger>
                </TabsList>

                <TabsContent value="github" className="space-y-2">
                  {developers
                    .sort((a, b) => b.github.stars - a.github.stars)
                    .slice(0, 5)
                    .map((developer, index) => (
                      <div key={developer.id} className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <div className="w-6 h-6 rounded-full bg-card flex items-center justify-center text-xs">
                            {index + 1}
                          </div>
                          <Avatar className="h-8 w-8">
                            <AvatarImage src={developer.avatar || "/placeholder.svg"} alt={developer.name} />
                            <AvatarFallback>{developer.name[0]}</AvatarFallback>
                          </Avatar>
                          <span className="text-sm">{developer.name}</span>
                        </div>
                        <div className="flex items-center gap-1 text-sm">
                          <Star className="h-4 w-4 text-yellow-500" />
                          <span>{developer.github.stars}</span>
                        </div>
                      </div>
                    ))}
                </TabsContent>

                <TabsContent value="leetcode" className="space-y-2">
                  {developers
                    .sort((a, b) => a.leetcode.ranking - b.leetcode.ranking)
                    .slice(0, 5)
                    .map((developer, index) => (
                      <div key={developer.id} className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <div className="w-6 h-6 rounded-full bg-card flex items-center justify-center text-xs">
                            {index + 1}
                          </div>
                          <Avatar className="h-8 w-8">
                            <AvatarImage src={developer.avatar || "/placeholder.svg"} alt={developer.name} />
                            <AvatarFallback>{developer.name[0]}</AvatarFallback>
                          </Avatar>
                          <span className="text-sm">{developer.name}</span>
                        </div>
                        <div className="text-sm">#{developer.leetcode.ranking}</div>
                      </div>
                    ))}
                </TabsContent>

                <TabsContent value="stackoverflow" className="space-y-2">
                  {developers
                    .sort((a, b) => b.stackoverflow.reputation - a.stackoverflow.reputation)
                    .slice(0, 5)
                    .map((developer, index) => (
                      <div key={developer.id} className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <div className="w-6 h-6 rounded-full bg-card flex items-center justify-center text-xs">
                            {index + 1}
                          </div>
                          <Avatar className="h-8 w-8">
                            <AvatarImage src={developer.avatar || "/placeholder.svg"} alt={developer.name} />
                            <AvatarFallback>{developer.name[0]}</AvatarFallback>
                          </Avatar>
                          <span className="text-sm">{developer.name}</span>
                        </div>
                        <div className="text-sm">{developer.stackoverflow.reputation}</div>
                      </div>
                    ))}
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
