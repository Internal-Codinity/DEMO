"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Download, ExternalLink, Github, Globe, Share2, FileText, Calendar, MessageSquare, Plus } from "lucide-react"
import { getUserPortfolio } from "@/lib/data-utils"
import { useToast } from "@/hooks/use-toast"
import { SharePortfolioDialog } from "@/components/share-portfolio-dialog"
import { ExportPortfolioDialog } from "@/components/export-portfolio-dialog"

export default function PortfolioPage() {
  const { toast } = useToast()
  const portfolioData = getUserPortfolio()

  const [user, setUser] = useState(portfolioData.user)
  const [projects, setProjects] = useState(portfolioData.projects)
  const [skills, setSkills] = useState(portfolioData.skills)
  const [timeline, setTimeline] = useState(portfolioData.timeline)

  // Dialog states
  const [addProjectOpen, setAddProjectOpen] = useState(false)
  const [addTimelineEntryOpen, setAddTimelineEntryOpen] = useState(false)
  const [addSkillOpen, setAddSkillOpen] = useState(false)
  const [reflectionOpen, setReflectionOpen] = useState(false)
  const [reflectionItemTitle, setReflectionItemTitle] = useState("")
  const [sharePortfolioOpen, setSharePortfolioOpen] = useState(false)
  const [exportPortfolioOpen, setExportPortfolioOpen] = useState(false)

  // Handle adding a new project
  const handleAddProject = (newProject: any) => {
    setProjects([newProject, ...projects])
  }

  // Handle adding a new timeline entry
  const handleAddTimelineEntry = (newEntry: any) => {
    setTimeline([newEntry, ...timeline])
  }

  // Handle adding a new skill
  const handleAddSkill = (newSkill: any) => {
    setSkills([...skills, newSkill])
  }

  // Handle opening reflection dialog
  const handleOpenReflection = (title: string) => {
    setReflectionItemTitle(title)
    setReflectionOpen(true)
  }

  // Handle saving reflection
  const handleSaveReflection = (reflection: string) => {
    toast({
      title: "Reflection Saved",
      description: `Your reflection for "${reflectionItemTitle}" has been saved`,
    })
  }

  // Handle portfolio visibility toggle
  const handlePortfolioVisibilityChange = (checked: boolean) => {
    setUser({
      ...user,
      settings: {
        ...user.settings,
        publicPortfolio: checked,
      },
    })

    toast({
      title: checked ? "Portfolio Public" : "Portfolio Private",
      description: checked ? "Your portfolio is now visible to others" : "Your portfolio is now private",
    })
  }

  // Handle bio update
  const handleBioUpdate = (e: React.FocusEvent<HTMLTextAreaElement>) => {
    if (e.target.value !== user.bio) {
      setUser({
        ...user,
        bio: e.target.value,
      })

      toast({
        title: "Bio Updated",
        description: "Your bio has been updated successfully",
      })
    }
  }

  return (
    <div className="container py-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">My Portfolio</h1>
          <p className="text-muted-foreground">Showcase your skills and projects</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" className="gap-2" onClick={() => setExportPortfolioOpen(true)}>
            <Download className="h-4 w-4" />
            Export
          </Button>
          <Button className="gap-2" onClick={() => setSharePortfolioOpen(true)}>
            <Share2 className="h-4 w-4" />
            Share
          </Button>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <div className="md:col-span-1">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-center">
                <div className="h-24 w-24 rounded-full bg-primary/10 flex items-center justify-center text-3xl font-bold">
                  {user.name.charAt(0)}
                </div>
              </div>
              <CardTitle className="text-center mt-2">{user.name}</CardTitle>
              <CardDescription className="text-center">{user.title}</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <Label htmlFor="public-portfolio">Public Portfolio</Label>
                  <Switch
                    id="public-portfolio"
                    checked={user.settings.publicPortfolio}
                    onCheckedChange={handlePortfolioVisibilityChange}
                  />
                </div>

                <div className="space-y-2">
                  <h3 className="text-sm font-medium">About</h3>
                  <Textarea
                    defaultValue={user.bio}
                    placeholder="Write a short bio about yourself"
                    className="min-h-[100px]"
                    onBlur={handleBioUpdate}
                  />
                </div>

                <div className="space-y-2">
                  <h3 className="text-sm font-medium">Contact</h3>
                  <div className="grid gap-1">
                    <a href={`mailto:${user.email}`} className="text-sm text-primary hover:underline">
                      {user.email}
                    </a>
                    {user.website && (
                      <a
                        href={user.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm text-primary hover:underline flex items-center gap-1"
                      >
                        <Globe className="h-3 w-3" />
                        {user.website.replace(/^https?:\/\//, "")}
                      </a>
                    )}
                    {user.github && (
                      <a
                        href={user.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm text-primary hover:underline flex items-center gap-1"
                      >
                        <Github className="h-3 w-3" />
                        {user.github.replace(/^https?:\/\/github\.com\//, "")}
                      </a>
                    )}
                  </div>
                </div>

                <div className="space-y-2">
                  <h3 className="text-sm font-medium">Top Skills</h3>
                  <div className="flex flex-wrap gap-2">
                    {skills.slice(0, 5).map((skill) => (
                      <Badge key={skill.name} variant="secondary">
                        {skill.name}
                      </Badge>
                    ))}
                  </div>
                </div>

                <Button variant="outline" className="w-full gap-1">
                  <FileText className="h-4 w-4" />
                  Edit Resume Info
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="md:col-span-2">
          <Tabs defaultValue="timeline">
            <TabsList className="mb-4">
              <TabsTrigger value="timeline">Timeline</TabsTrigger>
              <TabsTrigger value="projects">Projects</TabsTrigger>
              <TabsTrigger value="skills">Skills</TabsTrigger>
            </TabsList>

            <TabsContent value="timeline">
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle>Learning Timeline</CardTitle>
                      <CardDescription>Your journey as a developer</CardDescription>
                    </div>
                    <Button variant="outline" size="sm" className="gap-1" onClick={() => setAddTimelineEntryOpen(true)}>
                      <Plus className="h-4 w-4" />
                      Add Entry
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="relative border-l border-muted pl-6 ml-3">
                    {timeline.map((item, index) => (
                      <div key={item.id} className={`mb-8 ${index === timeline.length - 1 ? "mb-0" : ""}`}>
                        <div className="absolute w-3 h-3 bg-primary rounded-full -left-[6.5px] mt-1.5"></div>
                        <div className="flex items-center gap-2 mb-1">
                          <Calendar className="h-3 w-3 text-muted-foreground" />
                          <time className="text-sm font-normal leading-none text-muted-foreground">{item.date}</time>
                        </div>
                        <div className="flex items-start gap-2">
                          <div className="flex-1">
                            <h3 className="text-lg font-semibold">{item.title}</h3>
                            <p className="mb-2 text-sm text-muted-foreground">{item.description}</p>
                          </div>
                          <div className="flex items-center gap-1">
                            {item.link && (
                              <Button size="sm" variant="ghost" className="h-8 px-2" asChild>
                                <a href={item.link} target="_blank" rel="noopener noreferrer">
                                  <ExternalLink className="h-3 w-3 mr-1" />
                                  View
                                </a>
                              </Button>
                            )}
                            <Button
                              size="sm"
                              variant="ghost"
                              className="h-8 px-2"
                              onClick={() => handleOpenReflection(item.title)}
                            >
                              <MessageSquare className="h-3 w-3 mr-1" />
                              Reflect
                            </Button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="projects">
              <div className="grid gap-6 md:grid-cols-2">
                {projects.map((project) => (
                  <Card key={project.id}>
                    <CardHeader className="pb-2">
                      <div className="aspect-video bg-muted rounded-md flex items-center justify-center mb-2">
                        {project.image ? (
                          <img
                            src={project.image || "/placeholder.svg"}
                            alt={project.title}
                            className="w-full h-full object-cover rounded-md"
                          />
                        ) : (
                          <div className="text-muted-foreground">No Preview</div>
                        )}
                      </div>
                      <CardTitle>{project.title}</CardTitle>
                      <CardDescription>{project.description}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        <div className="flex flex-wrap gap-2">
                          {project.technologies.map((tech) => (
                            <Badge key={tech} variant="outline">
                              {tech}
                            </Badge>
                          ))}
                        </div>

                        <div className="flex items-center gap-2">
                          {project.github && (
                            <Button variant="outline" size="sm" asChild>
                              <a
                                href={project.github}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-1"
                              >
                                <Github className="h-3 w-3" />
                                Code
                              </a>
                            </Button>
                          )}
                          {project.liveUrl && (
                            <Button size="sm" asChild>
                              <a
                                href={project.liveUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-1"
                              >
                                <ExternalLink className="h-3 w-3" />
                                Live Demo
                              </a>
                            </Button>
                          )}
                          <Button size="sm" variant="ghost" onClick={() => handleOpenReflection(project.title)}>
                            <MessageSquare className="h-3 w-3 mr-1" />
                            Add Reflection
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
                <Card
                  className="flex flex-col items-center justify-center p-6 border-dashed cursor-pointer hover:bg-muted/50 transition-colors"
                  onClick={() => setAddProjectOpen(true)}
                >
                  <div className="p-3 bg-muted rounded-full mb-3">
                    <Plus className="h-6 w-6 text-muted-foreground" />
                  </div>
                  <h3 className="text-lg font-medium mb-1">Add Showcase Project</h3>
                  <p className="text-sm text-muted-foreground text-center mb-4">Add a new project to your portfolio</p>
                  <Button>Add Project</Button>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="skills">
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle>Skills & Expertise</CardTitle>
                      <CardDescription>Skills tracked from your learning progress</CardDescription>
                    </div>
                    <Button variant="outline" size="sm" className="gap-1" onClick={() => setAddSkillOpen(true)}>
                      <Plus className="h-4 w-4" />
                      Add Skill
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    {Object.entries(
                      skills.reduce(
                        (acc, skill) => {
                          acc[skill.category] = acc[skill.category] || []
                          acc[skill.category].push(skill)
                          return acc
                        },
                        {} as Record<string, typeof skills>,
                      ),
                    ).map(([category, categorySkills]) => (
                      <div key={category} className="space-y-3">
                        <h3 className="text-lg font-medium">{category}</h3>
                        <div className="space-y-4">
                          {categorySkills.map((skill) => (
                            <div key={skill.name} className="space-y-1">
                              <div className="flex items-center justify-between">
                                <span className="text-sm font-medium">{skill.name}</span>
                                <span className="text-sm text-muted-foreground">{skill.level}%</span>
                              </div>
                              <div className="w-full bg-muted rounded-full h-2">
                                <div
                                  className="bg-primary h-2 rounded-full transition-all duration-300"
                                  style={{ width: `${skill.level}%` }}
                                />
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>

      {/* Dialogs */}
      {addProjectOpen && <div>Add Project Dialog would be rendered here</div>}
      {addTimelineEntryOpen && <div>Add Timeline Entry Dialog would be rendered here</div>}
      {addSkillOpen && <div>Add Skill Dialog would be rendered here</div>}
      {reflectionOpen && <div>Reflection Dialog would be rendered here</div>}
      {sharePortfolioOpen && (
        <SharePortfolioDialog
          open={sharePortfolioOpen}
          onOpenChange={setSharePortfolioOpen}
          portfolioUrl="https://devpath.io/portfolio/alexjohnson"
          portfolioTitle={`${user.name}'s Portfolio`}
        />
      )}
      {exportPortfolioOpen && (
        <ExportPortfolioDialog
          open={exportPortfolioOpen}
          onOpenChange={setExportPortfolioOpen}
          portfolioData={{ user, projects, skills, timeline }}
        />
      )}
    </div>
  )
}
