import type { Metadata } from "next"
import { Card, CardContent } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { PortfolioProjects } from "@/components/portfolio/portfolio-projects"
import { PortfolioSkills } from "@/components/portfolio/portfolio-skills"
import { PortfolioExperience } from "@/components/portfolio/portfolio-experience"
import { PortfolioEducation } from "@/components/portfolio/portfolio-education"
import { Edit, ExternalLink, Github, Linkedin, Mail, Twitter } from "lucide-react"

export const metadata: Metadata = {
  title: "Portfolio | DevBits",
  description: "Showcase your skills and projects with a professional portfolio.",
}

export default function PortfolioPage() {
  return (
    <div className="space-y-8">
      {/* Portfolio Header */}
      <Card>
        <CardContent className="p-6 md:p-8">
          <div className="flex flex-col md:flex-row gap-6">
            <div className="flex flex-col items-center md:items-start gap-4">
              <div className="h-32 w-32 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white text-4xl font-bold">
                AJ
              </div>

              <div className="flex flex-col items-center md:items-start gap-2">
                <Button variant="outline" size="sm" className="gap-2">
                  <Edit className="h-4 w-4" />
                  Edit Portfolio
                </Button>

                <Button variant="outline" size="sm" className="gap-2">
                  <ExternalLink className="h-4 w-4" />
                  View Public Page
                </Button>
              </div>
            </div>

            <div className="flex-1 space-y-4 text-center md:text-left">
              <div>
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2">
                  <div>
                    <h1 className="text-2xl md:text-3xl font-bold">Alex Johnson</h1>
                    <p className="text-xl text-muted-foreground">Full Stack Developer</p>
                  </div>
                  <div className="flex flex-wrap justify-center md:justify-start gap-2">
                    <Badge variant="secondary">Available for hire</Badge>
                    <Badge variant="outline">Remote</Badge>
                    <Badge variant="outline">Full-time</Badge>
                  </div>
                </div>
              </div>

              <p className="text-lg">
                I'm a passionate full-stack developer with 5+ years of experience building web applications with React,
                TypeScript, Node.js, and modern cloud technologies. I love creating intuitive user experiences and
                scalable backend systems.
              </p>

              <div className="flex flex-wrap justify-center md:justify-start gap-2 pt-2">
                <Button variant="outline" size="sm" className="gap-2" asChild>
                  <a href="https://github.com/alexjohnson" target="_blank" rel="noopener noreferrer">
                    <Github className="h-4 w-4" />
                    <span>GitHub</span>
                  </a>
                </Button>
                <Button variant="outline" size="sm" className="gap-2" asChild>
                  <a href="https://twitter.com/alexjohnson" target="_blank" rel="noopener noreferrer">
                    <Twitter className="h-4 w-4" />
                    <span>Twitter</span>
                  </a>
                </Button>
                <Button variant="outline" size="sm" className="gap-2" asChild>
                  <a href="https://linkedin.com/in/alexjohnson" target="_blank" rel="noopener noreferrer">
                    <Linkedin className="h-4 w-4" />
                    <span>LinkedIn</span>
                  </a>
                </Button>
                <Button variant="outline" size="sm" className="gap-2" asChild>
                  <a href="mailto:alex@example.com">
                    <Mail className="h-4 w-4" />
                    <span>Contact</span>
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Portfolio Content */}
      <Tabs defaultValue="projects" className="space-y-4">
        <TabsList>
          <TabsTrigger value="projects">Projects</TabsTrigger>
          <TabsTrigger value="skills">Skills</TabsTrigger>
          <TabsTrigger value="experience">Experience</TabsTrigger>
          <TabsTrigger value="education">Education</TabsTrigger>
        </TabsList>

        <TabsContent value="projects">
          <PortfolioProjects />
        </TabsContent>

        <TabsContent value="skills">
          <PortfolioSkills />
        </TabsContent>

        <TabsContent value="experience">
          <PortfolioExperience />
        </TabsContent>

        <TabsContent value="education">
          <PortfolioEducation />
        </TabsContent>
      </Tabs>
    </div>
  )
}
