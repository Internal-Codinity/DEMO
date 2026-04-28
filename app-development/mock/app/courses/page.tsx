import { Search, Filter } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import Navbar from "../../components/navbar"
import TechStackFilter from "../../components/tech-stack-filter"
import CourseCard from "../../components/course-card"
import { mockCourses } from "../../data/courses"
import { mockTechStacks } from "../../data/tech-stacks"

export default function CoursesPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-grow">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-background via-background to-accent-blue/20 py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto">
              <h1 className="text-3xl md:text-4xl font-bold mb-4">Learn from Expert Developers</h1>
              <p className="text-muted text-lg mb-8">
                Discover courses on the latest technologies and level up your skills
              </p>

              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted h-5 w-5" />
                <Input
                  type="text"
                  placeholder="Search for courses by title, instructor, or technology..."
                  className="pl-10 h-12 text-base"
                />
                <Button className="absolute right-1 top-1/2 transform -translate-y-1/2 h-10">Search</Button>
              </div>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-8 border-b border-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
              <div>
                <div className="text-3xl font-bold text-accent-blue">{mockCourses.length}</div>
                <div className="text-sm text-muted">Courses</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-accent-blue">
                  {mockCourses.reduce((acc, course) => acc + course.enrolledStudents, 0).toLocaleString()}
                </div>
                <div className="text-sm text-muted">Students</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-accent-blue">
                  {Math.round((mockCourses.reduce((acc, course) => acc + course.rating, 0) / mockCourses.length) * 10) /
                    10}
                </div>
                <div className="text-sm text-muted">Avg. Rating</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-accent-blue">
                  {Math.round(mockCourses.reduce((acc, course) => acc + course.totalDuration, 0) / 60)}+
                </div>
                <div className="text-sm text-muted">Hours of Content</div>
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
                      <h3 className="font-medium mb-2">Level</h3>
                      <div className="space-y-2">
                        {["Beginner", "Intermediate", "Advanced"].map((level) => (
                          <div key={level} className="flex items-center">
                            <input
                              type="checkbox"
                              id={`level-${level.toLowerCase()}`}
                              className="h-4 w-4 rounded border-border text-accent-blue focus:ring-accent-blue"
                            />
                            <label htmlFor={`level-${level.toLowerCase()}`} className="ml-2 text-sm">
                              {level}
                            </label>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h3 className="font-medium mb-2">Duration</h3>
                      <div className="space-y-2">
                        {[
                          { label: "Under 1 hour", value: "0-1" },
                          { label: "1-3 hours", value: "1-3" },
                          { label: "3-6 hours", value: "3-6" },
                          { label: "6+ hours", value: "6+" },
                        ].map((duration) => (
                          <div key={duration.value} className="flex items-center">
                            <input
                              type="checkbox"
                              id={`duration-${duration.value}`}
                              className="h-4 w-4 rounded border-border text-accent-blue focus:ring-accent-blue"
                            />
                            <label htmlFor={`duration-${duration.value}`} className="ml-2 text-sm">
                              {duration.label}
                            </label>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h3 className="font-medium mb-2">Rating</h3>
                      <div className="space-y-2">
                        {[4, 3, 2, 1].map((rating) => (
                          <div key={rating} className="flex items-center">
                            <input
                              type="checkbox"
                              id={`rating-${rating}`}
                              className="h-4 w-4 rounded border-border text-accent-blue focus:ring-accent-blue"
                            />
                            <label htmlFor={`rating-${rating}`} className="ml-2 text-sm flex items-center">
                              {rating}+ stars
                            </label>
                          </div>
                        ))}
                      </div>
                    </div>

                    <Button variant="outline" className="w-full">
                      Reset Filters
                    </Button>
                  </CardContent>
                </Card>
              </div>

              {/* Course Grid */}
              <div className="flex-1">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-2xl font-bold">All Courses</h2>
                  <div className="flex items-center space-x-2">
                    <span className="text-sm text-muted">Sort by:</span>
                    <select className="text-sm border rounded-md border-border bg-background px-2 py-1">
                      <option>Most Popular</option>
                      <option>Newest</option>
                      <option>Highest Rated</option>
                      <option>Price: Low to High</option>
                      <option>Price: High to Low</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {mockCourses.map((course) => (
                    <CourseCard key={course.id} course={course} />
                  ))}
                </div>

                <div className="mt-8 flex justify-center">
                  <nav className="flex items-center space-x-2">
                    <Button variant="outline" size="sm" disabled>
                      Previous
                    </Button>
                    <Button variant="outline" size="sm" className="bg-accent-blue text-white">
                      1
                    </Button>
                    <Button variant="outline" size="sm">
                      2
                    </Button>
                    <Button variant="outline" size="sm">
                      3
                    </Button>
                    <span className="px-2">...</span>
                    <Button variant="outline" size="sm">
                      10
                    </Button>
                    <Button variant="outline" size="sm">
                      Next
                    </Button>
                  </nav>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}
