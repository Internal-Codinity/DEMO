import Link from "next/link"
import { BookOpen, Calendar, Code, Lightbulb, Play, Users } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import Navbar from "../components/navbar"
import Footer from "../components/footer"
import CourseCard from "../components/course-card"
import EventCard from "../components/event-card"
import LivestreamCard from "../components/livestream-card"
import { mockCourses } from "../data/courses"
import { mockEvents } from "../data/events"
import { mockLivestreams } from "../data/livestreams"

export default function HomePage() {
  // Get featured courses
  const featuredCourses = mockCourses.slice(0, 3)

  // Get upcoming events
  const upcomingEvents = mockEvents.filter((event) => event.status === "upcoming").slice(0, 2)

  // Get live streams
  const liveStreams = mockLivestreams
    .filter((stream) => stream.status === "live" || stream.status === "scheduled")
    .slice(0, 2)

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-grow">
        {/* Hero Section */}
        <section className="relative py-20 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-accent-purple/20 z-0"></div>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
                  <span className="bg-gradient-to-r from-accent-orange to-accent-purple bg-clip-text text-transparent">
                    Teach in Public.
                  </span>
                  <br />
                  <span className="text-foreground">Learn Together.</span>
                </h1>
                <p className="mt-6 text-xl text-muted max-w-lg">
                  A community platform for developers to teach, share knowledge, and grow together through courses,
                  livestreams, and events.
                </p>
                <div className="mt-8 flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
                  <Button size="lg" className="bg-gradient-to-r from-accent-orange to-accent-purple hover:opacity-90">
                    Start Learning
                  </Button>
                  <Button size="lg" variant="outline">
                    Become a Teacher
                  </Button>
                </div>
                <div className="mt-8 flex items-center text-muted">
                  <div className="flex -space-x-2">
                    {[1, 2, 3, 4].map((i) => (
                      <img
                        key={i}
                        src={`/placeholder.svg?height=40&width=40`}
                        alt={`User ${i}`}
                        className="w-10 h-10 rounded-full border-2 border-background"
                      />
                    ))}
                  </div>
                  <div className="ml-4">
                    <span className="text-foreground font-medium">Join 10,000+ developers</span>
                    <br />
                    <span className="text-sm">Learning and teaching together</span>
                  </div>
                </div>
              </div>
              <div className="relative">
                <div className="absolute -inset-4 bg-gradient-to-r from-accent-orange/20 to-accent-purple/20 rounded-lg blur-lg"></div>
                <div className="relative bg-card border border-border rounded-lg overflow-hidden shadow-xl">
                  <img src="/placeholder.svg?height=400&width=600" alt="Platform Preview" className="w-full h-auto" />
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-background to-transparent p-4">
                    <div className="flex items-center">
                      <div className="bg-accent-orange text-white p-2 rounded-full">
                        <Play className="h-4 w-4" />
                      </div>
                      <div className="ml-3">
                        <p className="text-sm font-medium text-foreground">Live Now</p>
                        <p className="text-xs text-muted">Building a Full-Stack App</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-16 bg-card">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-foreground">How It Works</h2>
              <p className="mt-4 text-lg text-muted max-w-2xl mx-auto">
                A complete platform for developers to teach, learn, and build community
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              <Card>
                <CardContent className="p-6">
                  <div className="w-12 h-12 rounded-full bg-accent-orange/20 flex items-center justify-center mb-4">
                    <BookOpen className="h-6 w-6 text-accent-orange" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">Learn Through Courses</h3>
                  <p className="text-muted">
                    Access self-paced courses or join cohort-based learning with structured curriculum and hands-on
                    projects.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="w-12 h-12 rounded-full bg-accent-purple/20 flex items-center justify-center mb-4">
                    <Play className="h-6 w-6 text-accent-purple" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">Live Coding Sessions</h3>
                  <p className="text-muted">
                    Watch and interact with live coding streams, ask questions, and follow along with instructors in
                    real-time.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="w-12 h-12 rounded-full bg-accent-blue/20 flex items-center justify-center mb-4">
                    <Users className="h-6 w-6 text-accent-blue" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">Community Events</h3>
                  <p className="text-muted">
                    Participate in hackathons, workshops, and showcases to connect with other developers and build your
                    portfolio.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="w-12 h-12 rounded-full bg-accent-blue/20 flex items-center justify-center mb-4">
                    <Code className="h-6 w-6 text-accent-blue" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">Code Showcase</h3>
                  <p className="text-muted">
                    Share code snippets, get feedback, and learn from others' implementations and solutions.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="w-12 h-12 rounded-full bg-accent-orange/20 flex items-center justify-center mb-4">
                    <Calendar className="h-6 w-6 text-accent-orange" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">Structured Learning</h3>
                  <p className="text-muted">
                    Follow learning paths with milestones, assignments, and capstone projects to track your progress.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="w-12 h-12 rounded-full bg-accent-purple/20 flex items-center justify-center mb-4">
                    <Lightbulb className="h-6 w-6 text-accent-purple" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">Teach & Earn</h3>
                  <p className="text-muted">
                    Share your expertise, build your brand, and earn income by creating courses and hosting live
                    sessions.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Featured Courses Section */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-2xl font-bold text-foreground">Featured Courses</h2>
              <Link href="/courses" className="text-accent-purple hover:underline">
                View all courses
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredCourses.map((course) => (
                <CourseCard key={course.id} course={course} />
              ))}
            </div>
          </div>
        </section>

        {/* Live & Events Section */}
        <section className="py-16 bg-muted/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {/* Live Streams */}
              <div>
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-2xl font-bold text-foreground">Live Now</h2>
                  <Link href="/live" className="text-accent-purple hover:underline">
                    View all streams
                  </Link>
                </div>

                <div className="space-y-6">
                  {liveStreams.map((stream) => (
                    <LivestreamCard key={stream.id} livestream={stream} variant="compact" />
                  ))}
                </div>
              </div>

              {/* Upcoming Events */}
              <div>
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-2xl font-bold text-foreground">Upcoming Events</h2>
                  <Link href="/events" className="text-accent-purple hover:underline">
                    View all events
                  </Link>
                </div>

                <div className="space-y-6">
                  {upcomingEvents.map((event) => (
                    <EventCard key={event.id} event={event} variant="compact" />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-accent-purple/20 to-accent-orange/20 z-0"></div>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="text-center max-w-3xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to start your teaching journey?</h2>
              <p className="text-lg text-muted mb-8">
                Join thousands of developers who are sharing their knowledge and building their personal brand through
                teaching.
              </p>
              <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-4">
                <Button size="lg" className="bg-gradient-to-r from-accent-purple to-accent-orange hover:opacity-90">
                  Start Teaching
                </Button>
                <Button size="lg" variant="outline">
                  Explore Platform
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
