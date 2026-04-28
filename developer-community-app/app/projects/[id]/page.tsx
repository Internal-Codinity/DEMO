"use client"

import { useState } from "react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import {
  Star,
  GitFork,
  Eye,
  Calendar,
  MessageSquare,
  FileText,
  Code,
  Download,
  Link2,
  FileImage,
  GitBranch,
  Zap,
  ArrowUp,
  History,
  Layers,
  Upload,
  Plus,
  Github,
} from "lucide-react"
import { trendingProjects } from "@/mock-data/trending-projects"
import { buildLogs } from "@/mock-data/build-logs"
import { roadmaps } from "@/mock-data/roadmaps"
import ProjectChat from "@/components/project-chat"
import ProjectTimeline from "@/components/project-timeline"
import { useInteractiveHandlers } from "@/components/interactive-handlers"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"

export default function ProjectPage({ params }: { params: { id: string } }) {
  // For demo purposes, use the first project
  const project = trendingProjects[0]
  const projectRoadmap = roadmaps[0]
  const projectLogs = buildLogs.filter((log) => log.projectName === project.name)

  const {
    handleFollowProject,
    handleCloneProject,
    handleViewRepository,
    handleUploadArtifact,
    handleDownloadArtifact,
    handleCreateBounty,
    handleClaimBounty,
    handleCreateBuildLog,
    isLoading,
  } = useInteractiveHandlers()

  // Dialog states
  const [uploadDialogOpen, setUploadDialogOpen] = useState(false)
  const [bountyDialogOpen, setBountyDialogOpen] = useState(false)
  const [logDialogOpen, setLogDialogOpen] = useState(false)
  const [snapshotDialogOpen, setSnapshotDialogOpen] = useState(false)

  // Form states
  const [artifactForm, setArtifactForm] = useState({ name: "", description: "", type: "code" })
  const [bountyForm, setBountyForm] = useState({ title: "", description: "", reward: "", difficulty: "Medium" })

  const [logForm, setLogForm] = useState({ title: "", content: "", tags: [] })
  const [snapshotForm, setSnapshotForm] = useState({ title: "", description: "", insights: "" })

  // Handle form submissions
  const handleUploadArtifactSubmit = () => {
    // Simulate file upload
    const mockFile = new File([""], artifactForm.name, { type: "text/plain" })
    handleUploadArtifact(mockFile, params.id)
    setUploadDialogOpen(false)
    setArtifactForm({ name: "", description: "", type: "code" })
  }

  const handleCreateBountySubmit = () => {
    handleCreateBounty(params.id, bountyForm)
    setBountyDialogOpen(false)
    setBountyForm({ title: "", description: "", reward: "", difficulty: "Medium" })
  }

  const handleCreateLogSubmit = () => {
    handleCreateBuildLog(logForm.content, logForm.tags.length > 0 ? logForm.tags : ["update"], params.id)
    setLogDialogOpen(false)
    setLogForm({ title: "", content: "", tags: [] })
  }

  const handleCreateSnapshotSubmit = () => {
    // Handle snapshot creation
    setSnapshotDialogOpen(false)
    setSnapshotForm({ title: "", description: "", insights: "" })
  }

  return (
    <div className="space-y-8">
      {/* Project Header */}
      <div className="flex flex-col md:flex-row gap-6 items-start">
        <div className="w-full md:w-auto md:flex-1 space-y-6">
          <div className="flex justify-between items-start">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <h1 className="text-3xl font-bold">{project.name}</h1>
                {project.isNew && <Badge className="bg-accent-purple text-white">New</Badge>}
              </div>
              <p className="text-muted">{project.description}</p>
            </div>
            <Avatar>
              <AvatarImage src={project.author.avatar || "/placeholder.svg"} alt={project.author.name} />
              <AvatarFallback>{project.author.name[0]}</AvatarFallback>
            </Avatar>
          </div>

          <div className="flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <Badge key={tag} variant="secondary">
                #{tag}
              </Badge>
            ))}
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="flex items-center gap-2">
              <Star className="h-5 w-5 text-accent-orange" />
              <div>
                <p className="font-medium">{project.stats.stars}</p>
                <p className="text-xs text-muted">Stars</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <GitFork className="h-5 w-5" />
              <div>
                <p className="font-medium">{project.stats.forks}</p>
                <p className="text-xs text-muted">Forks</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Eye className="h-5 w-5" />
              <div>
                <p className="font-medium">{project.stats.views}</p>
                <p className="text-xs text-muted">Views</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="h-5 w-5" />
              <div>
                <p className="font-medium">{project.daysActive}</p>
                <p className="text-xs text-muted">Days Active</p>
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <p className="text-sm font-medium">Project Progress</p>
              <p className="text-sm font-medium">{project.progress}%</p>
            </div>
            <Progress value={project.progress} className="h-2" />
          </div>

          <div className="flex flex-wrap gap-2">
            <Button
              className="button-primary text-white"
              onClick={() => handleFollowProject(params.id)}
              disabled={isLoading}
            >
              Follow Project
            </Button>
            <Button
              variant="outline"
              className="flex items-center gap-1"
              onClick={() => handleCloneProject(params.id)}
              disabled={isLoading}
            >
              <GitBranch className="h-4 w-4" />
              <span>Clone Project</span>
            </Button>
            <Button variant="outline" onClick={() => handleViewRepository("https://github.com/example/repo")}>
              View Repository
            </Button>
          </div>
        </div>

        {project.thumbnail && (
          <div className="w-full md:w-1/3">
            <img
              src={project.thumbnail || "/placeholder.svg"}
              alt={project.name}
              className="w-full rounded-lg border border-border"
            />
          </div>
        )}
      </div>

      {/* Modular Project Anatomy */}
      <Card className="border-accent-blue border-2">
        <CardHeader className="pb-2">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-bold flex items-center gap-2">
              <Layers className="h-5 w-5 text-accent-blue" />
              Project Lifecycle
            </h2>
            <Button variant="ghost" size="sm">
              Edit
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="relative">
            <div className="absolute top-0 bottom-0 left-[50%] w-0.5 bg-border" />

            {[
              {
                stage: "Problem",
                status: "completed",
                description:
                  "Developers struggle with sharing their building process and getting feedback in real-time.",
                date: "Jan 15, 2024",
              },
              {
                stage: "Idea",
                status: "completed",
                description:
                  "Create a platform specifically for developers to build in public with structured logs and feedback mechanisms.",
                date: "Jan 28, 2024",
              },
              {
                stage: "Design",
                status: "completed",
                description: "Designed UI mockups and user flows for the core features of the platform.",
                date: "Feb 12, 2024",
              },
              {
                stage: "Prototype",
                status: "completed",
                description: "Built a working prototype with basic functionality for build logs and project showcases.",
                date: "Mar 5, 2024",
              },
              {
                stage: "Feedback",
                status: "in-progress",
                description: "Currently gathering feedback from early users and making improvements.",
                date: "Present",
              },
              {
                stage: "MVP",
                status: "not-started",
                description: "Launch the minimum viable product with core features.",
                date: "Planned",
              },
              {
                stage: "Launch",
                status: "not-started",
                description: "Public launch with marketing and community building.",
                date: "Planned",
              },
            ].map((phase, index) => (
              <div key={index} className="relative grid grid-cols-[1fr_1fr] gap-4 mb-8">
                <div className={`text-right pr-8 ${index % 2 === 1 ? "order-2" : ""}`}>
                  <h3 className="font-medium">{phase.stage}</h3>
                  <p className="text-sm text-muted">{phase.date}</p>
                </div>

                <div className={`relative pl-8 ${index % 2 === 1 ? "order-1" : ""}`}>
                  <div className="absolute left-[calc(0px-0.5rem)] top-1.5 h-3 w-3 rounded-full border-2 border-background bg-accent-blue" />
                  <div
                    className={`p-3 rounded-md border ${
                      phase.status === "completed"
                        ? "bg-accent-blue bg-opacity-10 border-accent-blue"
                        : phase.status === "in-progress"
                          ? "bg-accent-purple bg-opacity-10 border-accent-purple"
                          : "bg-card border-border"
                    }`}
                  >
                    <p className="text-sm">{phase.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Time Capsules & Retros */}
      <Card>
        <CardHeader className="pb-2">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-bold flex items-center gap-2">
              <History className="h-5 w-5 text-accent-purple" />
              Time Capsules & Retrospectives
            </h2>
            <Button variant="outline" size="sm" onClick={() => setSnapshotDialogOpen(true)}>
              Create New Snapshot
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[
              {
                id: "snapshot1",
                date: "April 15, 2024",
                title: "First Month Retrospective",
                description: "Looking back at our first month of development and what we've learned.",
                screenshot: "/placeholder.svg?height=200&width=400&text=April+Screenshot",
                insights: [
                  "Initial user feedback showed strong interest in the build logs feature",
                  "Need to improve onboarding flow based on drop-off metrics",
                  "Authentication system was more complex than anticipated",
                ],
              },
              {
                id: "snapshot2",
                date: "March 15, 2024",
                title: "Project Kickoff",
                description: "The very beginning of our journey building this platform.",
                screenshot: "/placeholder.svg?height=200&width=400&text=March+Screenshot",
                insights: [
                  "Started with a simple prototype focusing on core features",
                  "Decided on tech stack: Next.js, TailwindCSS, and Firebase",
                  "Mapped out the initial roadmap and milestones",
                ],
              },
            ].map((capsule, index) => (
              <Card key={index} className="border border-border">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="md:col-span-1">
                    <img
                      src={capsule.screenshot || "/placeholder.svg"}
                      alt={capsule.title}
                      className="w-full h-full object-cover rounded-l-lg"
                    />
                  </div>
                  <div className="p-4 md:col-span-2">
                    <div className="flex justify-between items-start">
                      <div>
                        <Badge variant="outline">{capsule.date}</Badge>
                        <h3 className="font-medium mt-2">{capsule.title}</h3>
                      </div>
                      <Button variant="ghost" size="sm">
                        View Full Snapshot
                      </Button>
                    </div>
                    <p className="text-sm text-muted mt-2">{capsule.description}</p>

                    <div className="mt-4">
                      <h4 className="text-sm font-medium">Key Insights:</h4>
                      <ul className="list-disc list-inside text-sm text-muted mt-2">
                        {capsule.insights.map((insight, i) => (
                          <li key={i}>{insight}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Artifact Vault */}
      <Card>
        <CardHeader className="pb-2">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-bold flex items-center gap-2">
              <Download className="h-5 w-5 text-accent-orange" />
              Artifact Vault
            </h2>
            <Button variant="outline" size="sm" onClick={() => setUploadDialogOpen(true)}>
              Upload Artifact
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              {
                id: "artifact1",
                type: "code",
                name: "Authentication Helpers",
                description: "Utility functions for JWT authentication and user management",
                icon: <Code className="h-10 w-10 text-accent-blue" />,
                link: "#",
              },
              {
                id: "artifact2",
                type: "figma",
                name: "UI Design System",
                description: "Complete design system with components and color schemes",
                icon: <FileImage className="h-10 w-10 text-accent-purple" />,
                link: "https://figma.com/file/example",
              },
              {
                id: "artifact3",
                type: "postman",
                name: "API Collection",
                description: "Postman collection with all API endpoints and examples",
                icon: <Link2 className="h-10 w-10 text-accent-orange" />,
                link: "#",
              },
              {
                id: "artifact4",
                type: "diagram",
                name: "Architecture Diagram",
                description: "System architecture showing all components and data flow",
                icon: <Layers className="h-10 w-10 text-green-500" />,
                link: "#",
              },
              {
                id: "artifact5",
                type: "document",
                name: "Technical Spec",
                description: "Detailed technical specification document",
                icon: <FileText className="h-10 w-10 text-blue-500" />,
                link: "#",
              },
            ].map((artifact, index) => (
              <Card key={index} className="border border-border">
                <CardContent className="p-4 flex flex-col items-center text-center">
                  <div className="h-16 w-16 rounded-full bg-card flex items-center justify-center mb-3">
                    {artifact.icon}
                  </div>
                  <h3 className="font-medium">{artifact.name}</h3>
                  <p className="text-sm text-muted mt-1">{artifact.description}</p>
                  <div className="mt-4 flex gap-2">
                    <Button size="sm" variant="outline">
                      Preview
                    </Button>
                    <Button size="sm" onClick={() => handleDownloadArtifact(artifact.id)}>
                      Download
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Build-to-Earn / Bounties */}
      <Card className="border-accent-orange border-2">
        <CardHeader className="pb-2">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-bold flex items-center gap-2">
              <Zap className="h-5 w-5 text-accent-orange" />
              Project Bounties
            </h2>
            <Button className="button-primary text-white" size="sm" onClick={() => setBountyDialogOpen(true)}>
              Create Bounty
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[
              {
                id: "bounty1",
                title: "Implement Dark Mode Toggle",
                description: "Create a toggle for switching between light and dark mode with proper theme persistence.",
                reward: "$50",
                difficulty: "Medium",
                status: "Open",
                tags: ["frontend", "ui", "theme"],
              },
              {
                id: "bounty2",
                title: "Fix Mobile Responsiveness Issues",
                description: "Address responsive design issues on the dashboard when viewed on mobile devices.",
                reward: "$30",
                difficulty: "Easy",
                status: "Open",
                tags: ["frontend", "responsive", "css"],
              },
              {
                id: "bounty3",
                title: "Add Email Notification System",
                description: "Implement an email notification system for user activity and mentions.",
                reward: "$100",
                difficulty: "Hard",
                status: "In Progress",
                assignee: {
                  name: "Alex Rivera",
                  username: "alexdev",
                  avatar: "/placeholder.svg?height=40&width=40&text=AR",
                },
                tags: ["backend", "email", "notifications"],
              },
            ].map((bounty, index) => (
              <Card key={index} className="border border-border">
                <CardContent className="p-4">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-medium">{bounty.title}</h3>
                      <p className="text-sm text-muted mt-1">{bounty.description}</p>
                    </div>
                    <Badge className="bg-accent-orange text-white">{bounty.reward}</Badge>
                  </div>

                  <div className="flex flex-wrap gap-2 mt-3">
                    {bounty.tags.map((tag) => (
                      <Badge key={tag} variant="secondary" className="text-xs">
                        #{tag}
                      </Badge>
                    ))}
                  </div>

                  <div className="flex justify-between items-center mt-4">
                    <div className="flex items-center gap-2">
                      <Badge variant="outline">{bounty.difficulty}</Badge>
                      <Badge variant={bounty.status === "Open" ? "default" : "secondary"}>{bounty.status}</Badge>
                    </div>

                    <div className="flex items-center gap-2">
                      {bounty.assignee ? (
                        <div className="flex items-center gap-2">
                          <span className="text-sm text-muted">Assigned to:</span>
                          <Avatar className="h-6 w-6">
                            <AvatarImage
                              src={bounty.assignee.avatar || "/placeholder.svg"}
                              alt={bounty.assignee.name}
                            />
                            <AvatarFallback>{bounty.assignee.name[0]}</AvatarFallback>
                          </Avatar>
                          <span className="text-sm">@{bounty.assignee.username}</span>
                        </div>
                      ) : (
                        <Button size="sm" onClick={() => handleClaimBounty(bounty.id)}>
                          Claim Bounty
                        </Button>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>

      <Tabs defaultValue="logs" className="space-y-4">
        <TabsList className="grid grid-cols-4 md:w-[600px]">
          <TabsTrigger value="logs">Build Logs</TabsTrigger>
          <TabsTrigger value="roadmap">Roadmap</TabsTrigger>
          <TabsTrigger value="chat">Public Chat</TabsTrigger>
          <TabsTrigger value="timeline">Timeline</TabsTrigger>
        </TabsList>

        <TabsContent value="logs" className="space-y-6">
          {projectLogs.length > 0 ? (
            projectLogs.map((log) => (
              <Card key={log.id} className="overflow-hidden">
                <CardContent className="p-4">
                  <div className="flex items-start gap-4">
                    <Avatar>
                      <AvatarImage src={log.author.avatar || "/placeholder.svg"} alt={log.author.name} />
                      <AvatarFallback>{log.author.name[0]}</AvatarFallback>
                    </Avatar>
                    <div className="space-y-3 w-full">
                      <div className="flex items-center gap-2">
                        <h3 className="font-semibold">{log.author.name}</h3>
                        <span className="text-sm text-muted">@{log.author.username}</span>
                        <span className="text-sm text-muted">•</span>
                        <span className="text-sm text-muted">{log.date}</span>
                      </div>

                      <h4 className="font-medium">{log.title}</h4>
                      <p className="text-muted">{log.content}</p>

                      {log.image && (
                        <div className="mt-4 rounded-md overflow-hidden border border-border">
                          <img
                            src={log.image || "/placeholder.svg"}
                            alt="Build update"
                            className="w-full object-cover"
                          />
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

                      <div className="flex items-center gap-5">
                        <Button variant="ghost" size="sm" className="flex items-center gap-1 text-muted">
                          <ArrowUp className="h-4 w-4" />
                          <span>{log.reactions.likes}</span>
                        </Button>
                        <Button variant="ghost" size="sm" className="flex items-center gap-1 text-muted">
                          <MessageSquare className="h-4 w-4" />
                          <span>{log.reactions.comments}</span>
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))
          ) : (
            <Card className="border border-dashed border-border p-8 flex flex-col items-center justify-center text-center space-y-4">
              <div className="h-16 w-16 rounded-full bg-card flex items-center justify-center">
                <FileText className="h-8 w-8 text-muted" />
              </div>
              <h3 className="text-xl font-medium">No Build Logs Yet</h3>
              <p className="text-muted max-w-md">Share your progress by creating build logs for this project.</p>
              <Button className="button-primary text-white" onClick={() => setLogDialogOpen(true)}>
                Create Build Log
              </Button>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="roadmap" className="space-y-6">
          <div className="space-y-6">
            {projectRoadmap.milestones.map((milestone) => {
              const tasksCompleted = milestone.tasks.filter((t) => t.status === "completed").length
              const totalTasks = milestone.tasks.length
              const progressPercentage = Math.round((tasksCompleted / totalTasks) * 100)

              return (
                <Card key={milestone.id}>
                  <CardContent className="p-4 space-y-4">
                    <div className="flex justify-between items-start gap-2">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <h3 className="font-semibold">{milestone.title}</h3>
                          <Badge variant={milestone.status === "completed" ? "default" : "outline"}>
                            {milestone.status === "completed"
                              ? "Completed"
                              : milestone.status === "in-progress"
                                ? "In Progress"
                                : "Planned"}
                          </Badge>
                        </div>
                        <p className="text-muted">{milestone.description}</p>
                        <div className="flex items-center gap-1 text-sm text-muted">
                          {milestone.status === "completed" ? (
                            <span>Completed {milestone.completedDate}</span>
                          ) : (
                            <span>Due {milestone.dueDate}</span>
                          )}
                        </div>
                      </div>

                      <Button variant="ghost" size="sm" className="flex items-center gap-1 text-muted">
                        <ArrowUp className="h-4 w-4" />
                        <span>{milestone.upvotes}</span>
                      </Button>
                    </div>

                    <div className="space-y-2">
                      <div className="flex justify-between items-center text-sm">
                        <span>
                          {tasksCompleted} of {totalTasks} tasks completed
                        </span>
                        <span className="font-medium">{progressPercentage}%</span>
                      </div>
                      <Progress value={progressPercentage} className="h-2" />
                    </div>

                    <div className="space-y-2">
                      {milestone.tasks.map((task) => (
                        <div key={task.id} className="flex items-center gap-2 text-sm">
                          <div
                            className={`h-4 w-4 rounded-full ${
                              task.status === "completed"
                                ? "bg-green-500"
                                : task.status === "in-progress"
                                  ? "bg-accent-blue"
                                  : "bg-muted"
                            }`}
                          />
                          <span className={task.status === "completed" ? "line-through text-muted" : ""}>
                            {task.title}
                          </span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </TabsContent>

        <TabsContent value="chat" className="space-y-6">
          {/* "In-Public" Dev Chats */}
          <ProjectChat />
        </TabsContent>

        <TabsContent value="timeline" className="space-y-6">
          <ProjectTimeline />
        </TabsContent>
      </Tabs>

      {/* Upload Artifact Dialog */}
      <Dialog open={uploadDialogOpen} onOpenChange={setUploadDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Upload Artifact</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="artifact-name">Name</Label>
              <Input
                id="artifact-name"
                value={artifactForm.name}
                onChange={(e) => setArtifactForm({ ...artifactForm, name: e.target.value })}
                placeholder="Authentication Utilities"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="artifact-description">Description</Label>
              <Textarea
                id="artifact-description"
                value={artifactForm.description}
                onChange={(e) => setArtifactForm({ ...artifactForm, description: e.target.value })}
                placeholder="A collection of utility functions for authentication"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="artifact-type">Type</Label>
              <select
                id="artifact-type"
                className="w-full p-2 rounded-md border border-border bg-background"
                value={artifactForm.type}
                onChange={(e) => setArtifactForm({ ...artifactForm, type: e.target.value })}
              >
                <option value="code">Code</option>
                <option value="figma">Figma Design</option>
                <option value="postman">API Collection</option>
                <option value="diagram">Diagram</option>
                <option value="document">Document</option>
              </select>
            </div>
            <div className="border-2 border-dashed border-border rounded-md p-6 flex flex-col items-center justify-center">
              <Upload className="h-10 w-10 text-muted mb-2" />
              <p className="text-sm text-muted">Drag and drop files here or click to browse</p>
              <Button variant="outline" size="sm" className="mt-2">
                Select File
              </Button>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setUploadDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleUploadArtifactSubmit} disabled={!artifactForm.name || isLoading}>
              {isLoading ? "Uploading..." : "Upload"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Create Bounty Dialog */}
      <Dialog open={bountyDialogOpen} onOpenChange={setBountyDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Create Bounty</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="bounty-title">Title</Label>
              <Input
                id="bounty-title"
                value={bountyForm.title}
                onChange={(e) => setBountyForm({ ...bountyForm, title: e.target.value })}
                placeholder="Implement Dark Mode Toggle"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="bounty-description">Description</Label>
              <Textarea
                id="bounty-description"
                value={bountyForm.description}
                onChange={(e) => setBountyForm({ ...bountyForm, description: e.target.value })}
                placeholder="Create a toggle for switching between light and dark mode with proper theme persistence."
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="bounty-reward">Reward</Label>
                <Input
                  id="bounty-reward"
                  value={bountyForm.reward}
                  onChange={(e) => setBountyForm({ ...bountyForm, reward: e.target.value })}
                  placeholder="$50"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="bounty-difficulty">Difficulty</Label>
                <select
                  id="bounty-difficulty"
                  className="w-full p-2 rounded-md border border-border bg-background"
                  value={bountyForm.difficulty}
                  onChange={(e) => setBountyForm({ ...bountyForm, difficulty: e.target.value })}
                >
                  <option value="Easy">Easy</option>
                  <option value="Medium">Medium</option>
                  <option value="Hard">Hard</option>
                </select>
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setBountyDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleCreateBountySubmit} disabled={!bountyForm.title || !bountyForm.reward || isLoading}>
              {isLoading ? "Creating..." : "Create Bounty"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Create Build Log Dialog */}
      <Dialog open={logDialogOpen} onOpenChange={setLogDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Create Build Log</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="log-title">Title</Label>
              <Input
                id="log-title"
                value={logForm.title}
                onChange={(e) => setLogForm({ ...logForm, title: e.target.value })}
                placeholder="Fixed authentication bug"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="log-content">Content</Label>
              <Textarea
                id="log-content"
                value={logForm.content}
                onChange={(e) => setLogForm({ ...logForm, content: e.target.value })}
                placeholder="Today I fixed a critical bug in the authentication system..."
                className="min-h-[120px]"
              />
            </div>
            <div className="space-y-2">
              <Label>Tags</Label>
              <div className="flex flex-wrap gap-2">
                {["bug", "feature", "ui", "backend", "frontend", "api", "auth", "performance"].map((tag) => (
                  <Badge
                    key={tag}
                    variant={logForm.tags.includes(tag) ? "default" : "outline"}
                    className="cursor-pointer"
                    onClick={() => {
                      if (logForm.tags.includes(tag)) {
                        setLogForm({ ...logForm, tags: logForm.tags.filter((t) => t !== tag) })
                      } else {
                        setLogForm({ ...logForm, tags: [...logForm.tags, tag] })
                      }
                    }}
                  >
                    #{tag}
                  </Badge>
                ))}
              </div>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" className="flex items-center gap-1">
                <Plus className="h-4 w-4" />
                <span>Add Image</span>
              </Button>
              <Button variant="outline" size="sm" className="flex items-center gap-1">
                <Code className="h-4 w-4" />
                <span>Add Code</span>
              </Button>
              <Button variant="outline" size="sm" className="flex items-center gap-1">
                <Github className="h-4 w-4" />
                <span>Link Commit</span>
              </Button>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setLogDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleCreateLogSubmit} disabled={!logForm.content || isLoading}>
              {isLoading ? "Creating..." : "Post Build Log"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Create Snapshot Dialog */}
      <Dialog open={snapshotDialogOpen} onOpenChange={setSnapshotDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Create Project Snapshot</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="snapshot-title">Title</Label>
              <Input
                id="snapshot-title"
                value={snapshotForm.title}
                onChange={(e) => setSnapshotForm({ ...snapshotForm, title: e.target.value })}
                placeholder="Monthly Retrospective"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="snapshot-description">Description</Label>
              <Textarea
                id="snapshot-description"
                value={snapshotForm.description}
                onChange={(e) => setSnapshotForm({ ...snapshotForm, description: e.target.value })}
                placeholder="Looking back at our progress this month and what we've learned."
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="snapshot-insights">Key Insights</Label>
              <Textarea
                id="snapshot-insights"
                value={snapshotForm.insights}
                onChange={(e) => setSnapshotForm({ ...snapshotForm, insights: e.target.value })}
                placeholder="Enter key insights separated by new lines"
                className="min-h-[100px]"
              />
              <p className="text-xs text-muted">Enter each insight on a new line</p>
            </div>
            <div className="border-2 border-dashed border-border rounded-md p-6 flex flex-col items-center justify-center">
              <Upload className="h-10 w-10 text-muted mb-2" />
              <p className="text-sm text-muted">Upload a screenshot of your project at this stage</p>
              <Button variant="outline" size="sm" className="mt-2">
                Select Screenshot
              </Button>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setSnapshotDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleCreateSnapshotSubmit} disabled={!snapshotForm.title || isLoading}>
              {isLoading ? "Creating..." : "Create Snapshot"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
