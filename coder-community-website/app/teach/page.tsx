import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { BookOpen, Clock, ExternalLink, FileText, Play, Plus, Star, Users } from "lucide-react"
import { Progress } from "@/components/ui/progress"

export default function TeachPage() {
  // Mock data for courses
  const courses = [
    {
      id: 1,
      title: "Advanced React Patterns",
      description: "Learn advanced React patterns and techniques for building scalable applications",
      instructor: {
        name: "Sarah Johnson",
        avatar: "/placeholder.svg?height=40&width=40",
        role: "Senior Frontend Developer",
      },
      level: "Advanced",
      duration: "4 hours",
      modules: 8,
      students: 1245,
      rating: 4.8,
      image: "/placeholder.svg?height=160&width=320",
      tags: ["React", "JavaScript", "Frontend"],
      progress: 65,
    },
    {
      id: 2,
      title: "Building APIs with Node.js",
      description: "A comprehensive guide to building RESTful APIs with Node.js and Express",
      instructor: {
        name: "Michael Chen",
        avatar: "/placeholder.svg?height=40&width=40",
        role: "Backend Developer",
      },
      level: "Intermediate",
      duration: "5 hours",
      modules: 10,
      students: 987,
      rating: 4.6,
      image: "/placeholder.svg?height=160&width=320",
      tags: ["Node.js", "Express", "API", "Backend"],
      progress: 30,
    },
    {
      id: 3,
      title: "TypeScript Fundamentals",
      description: "Master the basics of TypeScript and type-safe programming",
      instructor: {
        name: "Emily Wilson",
        avatar: "/placeholder.svg?height=40&width=40",
        role: "Software Engineer",
      },
      level: "Beginner",
      duration: "3 hours",
      modules: 6,
      students: 1876,
      rating: 4.9,
      image: "/placeholder.svg?height=160&width=320",
      tags: ["TypeScript", "JavaScript", "Programming"],
      progress: 100,
    },
  ]

  // Mock data for tutorials
  const tutorials = [
    {
      id: 1,
      title: "Setting up a Next.js 13 project with App Router",
      description: "Learn how to set up a new Next.js 13 project with the new App Router architecture",
      author: {
        name: "John Doe",
        avatar: "/placeholder.svg?height=40&width=40",
      },
      date: "May 10, 2023",
      readTime: "10 min read",
      views: 3245,
      likes: 156,
      tags: ["Next.js", "React", "Web Development"],
    },
    {
      id: 2,
      title: "Implementing authentication with NextAuth.js",
      description: "A step-by-step guide to adding authentication to your Next.js application",
      author: {
        name: "Jane Smith",
        avatar: "/placeholder.svg?height=40&width=40",
      },
      date: "May 5, 2023",
      readTime: "15 min read",
      views: 2876,
      likes: 132,
      tags: ["Next.js", "Authentication", "NextAuth.js"],
    },
    {
      id: 3,
      title: "Building a custom hook for form validation",
      description: "Create a reusable custom hook for form validation in React applications",
      author: {
        name: "Alex Brown",
        avatar: "/placeholder.svg?height=40&width=40",
      },
      date: "April 28, 2023",
      readTime: "8 min read",
      views: 1987,
      likes: 98,
      tags: ["React", "Hooks", "Form Validation"],
    },
  ]

  // Mock data for learning paths
  const learningPaths = [
    {
      id: 1,
      title: "Become a Full Stack Developer",
      description: "Master frontend and backend technologies to become a full stack developer",
      courses: 12,
      duration: "60 hours",
      level: "Beginner to Advanced",
      students: 3456,
      image: "/placeholder.svg?height=160&width=320",
      progress: 45,
    },
    {
      id: 2,
      title: "Cloud DevOps Engineer",
      description: "Learn cloud infrastructure, CI/CD, and DevOps practices",
      courses: 8,
      duration: "40 hours",
      level: "Intermediate to Advanced",
      students: 1876,
      image: "/placeholder.svg?height=160&width=320",
      progress: 20,
    },
    {
      id: 3,
      title: "Mobile App Development",
      description: "Build cross-platform mobile applications with React Native",
      courses: 10,
      duration: "50 hours",
      level: "Intermediate",
      students: 2345,
      image: "/placeholder.svg?height=160&width=320",
      progress: 0,
    },
  ]

  return (
    <div className="max-w-7xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold">Teach & Learn</h1>
        <div className="flex gap-3">
          <Button variant="outline">
            <BookOpen className="h-5 w-5 mr-2" />
            My Learning
          </Button>
          <Button className="button-primary">
            <Plus className="h-5 w-5 mr-2" />
            Create Course
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <Card className="md:col-span-2">
          <CardHeader className="pb-2">
            <CardTitle className="text-xl">Continue Learning</CardTitle>
            <CardDescription>Pick up where you left off</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {courses
                .filter((c) => c.progress > 0 && c.progress < 100)
                .map((course) => (
                  <div key={course.id} className="flex gap-4">
                    <div
                      className="w-24 h-24 rounded-lg bg-card flex-shrink-0"
                      style={{
                        backgroundImage: `url(${course.image})`,
                        backgroundSize: "cover",
                        backgroundPosition: "center",
                      }}
                    />
                    <div className="flex-1">
                      <h3 className="font-bold text-lg">{course.title}</h3>
                      <div className="flex items-center gap-2 text-xs text-muted mb-2">
                        <span>{course.level}</span>
                        <span>•</span>
                        <span>{course.duration}</span>
                        <span>•</span>
                        <span>{course.modules} modules</span>
                      </div>
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-xs text-muted">Progress</span>
                        <span className="text-xs font-medium">{course.progress}%</span>
                      </div>
                      <Progress value={course.progress} className="h-1.5 mb-3" />
                      <Button size="sm">
                        <Play className="h-4 w-4 mr-2" />
                        Continue
                      </Button>
                    </div>
                  </div>
                ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-xl">Learning Stats</CardTitle>
            <CardDescription>Your learning progress</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="p-4 bg-card rounded-lg text-center">
                <div className="text-3xl font-bold mb-1">12</div>
                <div className="text-xs text-muted">Courses Enrolled</div>
              </div>
              <div className="p-4 bg-card rounded-lg text-center">
                <div className="text-3xl font-bold mb-1">5</div>
                <div className="text-xs text-muted">Courses Completed</div>
              </div>
              <div className="p-4 bg-card rounded-lg text-center">
                <div className="text-3xl font-bold mb-1">32</div>
                <div className="text-xs text-muted">Hours Learned</div>
              </div>
              <div className="p-4 bg-card rounded-lg text-center">
                <div className="text-3xl font-bold mb-1">8</div>
                <div className="text-xs text-muted">Certificates Earned</div>
              </div>
            </div>
            <Button variant="outline" className="w-full">
              <FileText className="h-4 w-4 mr-2" />
              View Learning Report
            </Button>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="courses" className="mb-8">
        <TabsList className="grid grid-cols-4 w-[400px] mb-6">
          <TabsTrigger value="courses">Courses</TabsTrigger>
          <TabsTrigger value="tutorials">Tutorials</TabsTrigger>
          <TabsTrigger value="paths">Learning Paths</TabsTrigger>
          <TabsTrigger value="teaching">My Teaching</TabsTrigger>
        </TabsList>

        <TabsContent value="courses">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {courses.map((course) => (
              <Card key={course.id} className="overflow-hidden">
                <div
                  className="h-40 bg-card"
                  style={{
                    backgroundImage: `url(${course.image})`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                  }}
                />
                <CardContent className="p-6">
                  <div className="flex items-center gap-2 mb-2">
                    {course.tags.map((tag) => (
                      <Badge key={tag} variant="outline" className="bg-card">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                  <h3 className="font-bold text-xl mb-2">{course.title}</h3>
                  <p className="text-muted text-sm mb-4">{course.description}</p>
                  <div className="flex items-center gap-3 mb-4">
                    <Avatar className="h-8 w-8">
                      <AvatarImage src={course.instructor.avatar || "/placeholder.svg"} alt={course.instructor.name} />
                      <AvatarFallback>{course.instructor.name[0]}</AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="text-sm font-medium">{course.instructor.name}</div>
                      <div className="text-xs text-muted">{course.instructor.role}</div>
                    </div>
                  </div>
                  <div className="flex items-center justify-between text-sm text-muted mb-4">
                    <div className="flex items-center gap-1">
                      <Clock className="h-4 w-4" />
                      <span>{course.duration}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Users className="h-4 w-4" />
                      <span>{course.students} students</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Star className="h-4 w-4 text-yellow-500" />
                      <span>{course.rating}</span>
                    </div>
                  </div>
                  <Button className="w-full">Enroll Now</Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="tutorials">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {tutorials.map((tutorial) => (
              <Card key={tutorial.id}>
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <Avatar className="h-8 w-8">
                      <AvatarImage src={tutorial.author.avatar || "/placeholder.svg"} alt={tutorial.author.name} />
                      <AvatarFallback>{tutorial.author.name[0]}</AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="text-sm font-medium">{tutorial.author.name}</div>
                      <div className="text-xs text-muted">{tutorial.date}</div>
                    </div>
                  </div>
                  <h3 className="font-bold text-xl mb-2">{tutorial.title}</h3>
                  <p className="text-muted text-sm mb-4">{tutorial.description}</p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {tutorial.tags.map((tag) => (
                      <Badge key={tag} variant="outline" className="bg-card">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                  <div className="flex items-center justify-between text-sm text-muted mb-4">
                    <div className="flex items-center gap-1">
                      <Clock className="h-4 w-4" />
                      <span>{tutorial.readTime}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <ExternalLink className="h-4 w-4" />
                      <span>{tutorial.views} views</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Star className="h-4 w-4" />
                      <span>{tutorial.likes} likes</span>
                    </div>
                  </div>
                  <Button variant="outline" className="w-full">
                    Read Tutorial
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="paths">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {learningPaths.map((path) => (
              <Card key={path.id} className="overflow-hidden">
                <div
                  className="h-40 bg-card"
                  style={{
                    backgroundImage: `url(${path.image})`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                  }}
                />
                <CardContent className="p-6">
                  <h3 className="font-bold text-xl mb-2">{path.title}</h3>
                  <p className="text-muted text-sm mb-4">{path.description}</p>
                  <div className="flex items-center justify-between text-sm text-muted mb-4">
                    <div className="flex items-center gap-1">
                      <BookOpen className="h-4 w-4" />
                      <span>{path.courses} courses</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="h-4 w-4" />
                      <span>{path.duration}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Users className="h-4 w-4" />
                      <span>{path.students}</span>
                    </div>
                  </div>
                  {path.progress > 0 ? (
                    <div>
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-xs text-muted">Progress</span>
                        <span className="text-xs font-medium">{path.progress}%</span>
                      </div>
                      <Progress value={path.progress} className="h-1.5 mb-3" />
                      <Button className="w-full">Continue</Button>
                    </div>
                  ) : (
                    <Button className="w-full">Start Learning Path</Button>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="teaching">
          <div className="text-center py-12">
            <h3 className="text-xl font-medium mb-2">You haven't created any courses yet</h3>
            <p className="text-muted mb-6">Share your knowledge with the community by creating courses or tutorials</p>
            <div className="flex gap-4 justify-center">
              <Button className="button-primary">
                <Plus className="h-5 w-5 mr-2" />
                Create Course
              </Button>
              <Button variant="outline">
                <FileText className="h-5 w-5 mr-2" />
                Write Tutorial
              </Button>
            </div>
          </div>
        </TabsContent>
      </Tabs>

      <Card>
        <CardHeader>
          <CardTitle className="text-xl">Recommended for You</CardTitle>
          <CardDescription>Based on your interests and learning history</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-12 h-12 rounded-lg bg-accent-blue/20 flex items-center justify-center">
                    <BookOpen className="h-6 w-6 text-accent-blue" />
                  </div>
                  <div>
                    <h4 className="font-medium">Docker for Developers</h4>
                    <div className="text-xs text-muted">Intermediate • 6 hours</div>
                  </div>
                </div>
                <p className="text-sm text-muted mb-3">Learn how to containerize your applications with Docker</p>
                <Button variant="outline" size="sm" className="w-full">
                  View Course
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-12 h-12 rounded-lg bg-accent-purple/20 flex items-center justify-center">
                    <BookOpen className="h-6 w-6 text-accent-purple" />
                  </div>
                  <div>
                    <h4 className="font-medium">GraphQL Fundamentals</h4>
                    <div className="text-xs text-muted">Beginner • 4 hours</div>
                  </div>
                </div>
                <p className="text-sm text-muted mb-3">Build efficient APIs with GraphQL and Apollo Server</p>
                <Button variant="outline" size="sm" className="w-full">
                  View Course
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-12 h-12 rounded-lg bg-accent-orange/20 flex items-center justify-center">
                    <BookOpen className="h-6 w-6 text-accent-orange" />
                  </div>
                  <div>
                    <h4 className="font-medium">Testing React Applications</h4>
                    <div className="text-xs text-muted">Intermediate • 5 hours</div>
                  </div>
                </div>
                <p className="text-sm text-muted mb-3">Master testing React apps with Jest and React Testing Library</p>
                <Button variant="outline" size="sm" className="w-full">
                  View Course
                </Button>
              </CardContent>
            </Card>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
