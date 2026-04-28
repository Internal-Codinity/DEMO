import { Search, Filter, Compass } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import Navbar from "../../components/navbar"
import Footer from "../../components/footer"
import CourseCard from "../../components/course-card"
import EventCard from "../../components/event-card"
import LivestreamCard from "../../components/livestream-card"
import ProjectCard from "../../components/project-card"
import TechStackFilter from "../../components/tech-stack-filter"
import { mockCourses } from "../../data/courses"
import { mockEvents } from "../../data/events"
import { mockLivestreams } from "../../data/livestreams"
import { mockProjects } from "../../data/projects"
import { mockTechStacks } from "../../data/tech-stacks"

export default function ExplorePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-grow">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-background via-background to-accent-purple/20 py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto">
              <h1 className="text-3xl md:text-4xl font-bold mb-4">Explore Developer Content</h1>
              <p className="text-muted text-lg mb-8">
                Discover courses, events, livestreams, and projects from the developer community
              </p>

              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted h-5 w-5" />
                <Input
                  type="text"
                  placeholder="Search for topics, technologies, or creators..."
                  className="pl-10 h-12 text-base"
                />
                <Button className="absolute right-1 top-1/2 transform -translate-y-1/2 h-10">Search</Button>
              </div>
            </div>
          </div>
        </section>

        {/* Main Content */}
        <section className="py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row gap-8">
              {/* Sidebar */}
              <div className="w-full md:w-64 space-y-6">
                <Card>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-lg flex items-center">
                      <Filter className="h-5 w-5 mr-2" />
                      Filters
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <h3 className="font-medium mb-2">Technologies</h3>
                      <TechStackFilter
                        techStacks={mockTechStacks}
                        selectedTechStacks={[]}
                        onSelectTechStack={() => {}}
                        onRemoveTechStack={() => {}}
                        onClearTechStacks={() => {}}
                        variant="compact"
                      />
                    </div>

                    <div>
                      <h3 className="font-medium mb-2">Content Type</h3>
                      <div className="space-y-2">
                        <label className="flex items-center space-x-2">
                          <input type="checkbox" className="rounded border-border" />
                          <span>Courses</span>
                        </label>
                        <label className="flex items-center space-x-2">
                          <input type="checkbox" className="rounded border-border" />
                          <span>Livestreams</span>
                        </label>
                        <label className="flex items-center space-x-2">
                          <input type="checkbox" className="rounded border-border" />
                          <span>Events</span>
                        </label>
                        <label className="flex items-center space-x-2">
                          <input type="checkbox" className="rounded border-border" />
                          <span>Projects</span>
                        </label>
                      </div>
                    </div>

                    <div>
                      <h3 className="font-medium mb-2">Level</h3>
                      <div className="space-y-2">
                        <label className="flex items-center space-x-2">
                          <input type="checkbox" className="rounded border-border" />
                          <span>Beginner</span>
                        </label>
                        <label className="flex items-center space-x-2">
                          <input type="checkbox" className="rounded border-border" />
                          <span>Intermediate</span>
                        </label>
                        <label className="flex items-center space-x-2">
                          <input type="checkbox" className="rounded border-border" />
                          <span>Advanced</span>
                        </label>
                      </div>
                    </div>

                    <div>
                      <h3 className="font-medium mb-2">Price</h3>
                      <div className="space-y-2">
                        <label className="flex items-center space-x-2">
                          <input type="checkbox" className="rounded border-border" />
                          <span>Free</span>
                        </label>
                        <label className="flex items-center space-x-2">
                          <input type="checkbox" className="rounded border-border" />
                          <span>Paid</span>
                        </label>
                      </div>
                    </div>

                    <Button variant="outline" className="w-full">
                      Clear Filters
                    </Button>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-lg flex items-center">
                      <Compass className="h-5 w-5 mr-2" />
                      Trending Topics
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-2">
                      {mockTechStacks.slice(0, 8).map((tech) => (
                        <Button key={tech.id} variant="outline" size="sm" className="rounded-full">
                          {tech.name}
                        </Button>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Main Content */}
              <div className="flex-1">
                <Tabs defaultValue="all">
                  <TabsList className="mb-6">
                    <TabsTrigger value="all">All</TabsTrigger>
                    <TabsTrigger value="courses">Courses</TabsTrigger>
                    <TabsTrigger value="livestreams">Livestreams</TabsTrigger>
                    <TabsTrigger value="events">Events</TabsTrigger>
                    <TabsTrigger value="projects">Projects</TabsTrigger>
                  </TabsList>

                  <TabsContent value="all" className="space-y-8">
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <h2 className="text-xl font-bold">Featured Courses</h2>
                        <Button variant="ghost" size="sm">
                          View all
                        </Button>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {mockCourses.slice(0, 2).map((course) => (
                          <CourseCard key={course.id} course={course} variant="compact" />
                        ))}
                      </div>
                    </div>

                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <h2 className="text-xl font-bold">Live Now</h2>
                        <Button variant="ghost" size="sm">
                          View all
                        </Button>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {mockLivestreams
                          .filter((stream) => stream.status === "live")
                          .slice(0, 2)
                          .map((stream) => (
                            <LivestreamCard key={stream.id} livestream={stream} variant="compact" />
                          ))}
                      </div>
                    </div>

                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <h2 className="text-xl font-bold">Upcoming Events</h2>
                        <Button variant="ghost" size="sm">
                          View all
                        </Button>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {mockEvents
                          .filter((event) => event.status === "upcoming")
                          .slice(0, 2)
                          .map((event) => (
                            <EventCard key={event.id} event={event} variant="compact" />
                          ))}
                      </div>
                    </div>

                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <h2 className="text-xl font-bold">Featured Projects</h2>
                        <Button variant="ghost" size="sm">
                          View all
                        </Button>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {mockProjects
                          .filter((project) => project.featured)
                          .slice(0, 2)
                          .map((project) => (
                            <ProjectCard key={project.id} project={project} variant="compact" />
                          ))}
                      </div>
                    </div>
                  </TabsContent>

                  <TabsContent value="courses">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                      {mockCourses.map((course) => (
                        <CourseCard key={course.id} course={course} />
                      ))}
                    </div>
                  </TabsContent>

                  <TabsContent value="livestreams">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                      {mockLivestreams.map((stream) => (
                        <LivestreamCard key={stream.id} livestream={stream} />
                      ))}
                    </div>
                  </TabsContent>

                  <TabsContent value="events">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                      {mockEvents.map((event) => (
                        <EventCard key={event.id} event={event} />
                      ))}
                    </div>
                  </TabsContent>

                  <TabsContent value="projects">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                      {mockProjects.map((project) => (
                        <ProjectCard key={project.id} project={project} />
                      ))}
                    </div>
                  </TabsContent>
                </Tabs>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
