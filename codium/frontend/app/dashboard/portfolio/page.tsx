import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Edit, Github, ExternalLink, Plus } from "lucide-react"
import { getCurrentUser } from "@/lib/mock-data/utils"
import Link from "next/link"

export default function PortfolioPage() {
  const user = getCurrentUser()

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold">Portfolio</h1>
          <p className="text-muted-foreground">Showcase your projects and skills to the world</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <Edit className="h-4 w-4 mr-2" />
            Edit Portfolio
          </Button>
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            Add Project
          </Button>
        </div>
      </div>

      <Tabs defaultValue="projects">
        <TabsList>
          <TabsTrigger value="projects">Projects</TabsTrigger>
          <TabsTrigger value="skills">Skills</TabsTrigger>
          <TabsTrigger value="experience">Experience</TabsTrigger>
        </TabsList>
        <TabsContent value="projects" className="mt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {Array.from({ length: 4 }).map((_, i) => (
              <Card key={i} className="overflow-hidden">
                <div className="h-48 bg-gradient-to-r from-purple-500 via-pink-500 to-red-500 flex items-center justify-center">
                  <span className="text-white text-xl font-bold">Project {i + 1}</span>
                </div>
                <CardContent className="p-6">
                  <div className="space-y-4">
                    <div>
                      <h3 className="text-xl font-semibold">Project Title {i + 1}</h3>
                      <p className="text-sm text-muted-foreground">
                        {i % 2 === 0 ? "Personal Project" : "Client Work"} • Completed in 2023
                      </p>
                    </div>
                    <p>
                      A comprehensive description of this amazing project that showcases your skills and expertise in
                      software development.
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {["React", "TypeScript", "Node.js", "MongoDB", "Tailwind CSS"]
                        .slice(0, 3 + (i % 3))
                        .map((tech) => (
                          <Badge key={tech} variant="secondary">
                            {tech}
                          </Badge>
                        ))}
                    </div>
                    <div className="flex gap-2 pt-2">
                      <Button size="sm" variant="outline" asChild>
                        <Link href="#" target="_blank" rel="noopener noreferrer">
                          <Github className="h-4 w-4 mr-1" />
                          <span>View Code</span>
                        </Link>
                      </Button>
                      <Button size="sm" asChild>
                        <Link href="#" target="_blank" rel="noopener noreferrer">
                          <ExternalLink className="h-4 w-4 mr-1" />
                          <span>Live Demo</span>
                        </Link>
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
        <TabsContent value="skills" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Technical Skills</CardTitle>
              <CardDescription>Showcase your technical expertise and proficiency levels</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-8">
                <div className="space-y-4">
                  <h3 className="font-medium">Programming Languages</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {[
                      { name: "JavaScript", level: 90 },
                      { name: "TypeScript", level: 85 },
                      { name: "Python", level: 70 },
                      { name: "Java", level: 60 },
                    ].map((skill) => (
                      <div key={skill.name} className="space-y-2">
                        <div className="flex justify-between">
                          <span>{skill.name}</span>
                          <span className="text-muted-foreground">{skill.level}%</span>
                        </div>
                        <div className="h-2 bg-muted rounded-full overflow-hidden">
                          <div className="h-full bg-primary rounded-full" style={{ width: `${skill.level}%` }}></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <Separator />

                <div className="space-y-4">
                  <h3 className="font-medium">Frameworks & Libraries</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {[
                      { name: "React", level: 95 },
                      { name: "Next.js", level: 90 },
                      { name: "Node.js", level: 85 },
                      { name: "Express", level: 80 },
                    ].map((skill) => (
                      <div key={skill.name} className="space-y-2">
                        <div className="flex justify-between">
                          <span>{skill.name}</span>
                          <span className="text-muted-foreground">{skill.level}%</span>
                        </div>
                        <div className="h-2 bg-muted rounded-full overflow-hidden">
                          <div className="h-full bg-primary rounded-full" style={{ width: `${skill.level}%` }}></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <Separator />

                <div className="space-y-4">
                  <h3 className="font-medium">Tools & Technologies</h3>
                  <div className="flex flex-wrap gap-2">
                    {[
                      "Git",
                      "Docker",
                      "AWS",
                      "Firebase",
                      "MongoDB",
                      "PostgreSQL",
                      "GraphQL",
                      "REST API",
                      "CI/CD",
                      "Jest",
                      "Cypress",
                      "Webpack",
                    ].map((tool) => (
                      <Badge key={tool} variant="outline">
                        {tool}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="experience" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Professional Experience</CardTitle>
              <CardDescription>Your work history and professional journey</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-8">
                {[
                  {
                    title: "Senior Frontend Developer",
                    company: "Tech Innovations Inc.",
                    period: "2021 - Present",
                    description:
                      "Lead the frontend development team in building responsive and accessible web applications using React and Next.js. Implemented state management solutions and optimized performance.",
                  },
                  {
                    title: "Full Stack Developer",
                    company: "Digital Solutions Co.",
                    period: "2018 - 2021",
                    description:
                      "Developed full-stack applications using the MERN stack. Collaborated with designers and product managers to deliver high-quality software solutions.",
                  },
                  {
                    title: "Junior Web Developer",
                    company: "Web Creations LLC",
                    period: "2016 - 2018",
                    description:
                      "Built responsive websites and implemented frontend features using HTML, CSS, and JavaScript. Worked with backend APIs and databases.",
                  },
                ].map((exp, i) => (
                  <div key={i} className="relative pl-6 pb-6 border-l border-muted last:pb-0">
                    <div className="absolute left-0 top-0 -translate-x-1/2 w-4 h-4 rounded-full bg-primary"></div>
                    <div className="space-y-2">
                      <div>
                        <h3 className="text-lg font-semibold">{exp.title}</h3>
                        <p className="text-sm text-muted-foreground">
                          {exp.company} • {exp.period}
                        </p>
                      </div>
                      <p>{exp.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
