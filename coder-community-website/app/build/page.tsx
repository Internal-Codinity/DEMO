import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Progress } from "@/components/ui/progress"
import {
  Calendar,
  CheckCircle,
  Clock,
  Code,
  FileCode,
  Github,
  Globe,
  Layers,
  Plus,
  PlusCircle,
  Settings,
  Users,
} from "lucide-react"

export default function BuildPage() {
  // Mock data for projects
  const projects = [
    {
      id: 1,
      name: "DevProfile",
      description: "Developer profile aggregator and portfolio generator",
      status: "In Progress",
      progress: 65,
      team: [
        { name: "John Doe", avatar: "/placeholder.svg?height=32&width=32" },
        { name: "Sarah Johnson", avatar: "/placeholder.svg?height=32&width=32" },
        { name: "Michael Chen", avatar: "/placeholder.svg?height=32&width=32" },
      ],
      technologies: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
      lastUpdated: "2 hours ago",
      tasks: { completed: 24, total: 42 },
      deadline: "June 15, 2023",
    },
    {
      id: 2,
      name: "API Gateway Service",
      description: "Microservice API gateway with rate limiting and caching",
      status: "Planning",
      progress: 15,
      team: [
        { name: "John Doe", avatar: "/placeholder.svg?height=32&width=32" },
        { name: "Emily Wilson", avatar: "/placeholder.svg?height=32&width=32" },
      ],
      technologies: ["Node.js", "Express", "Redis", "Docker"],
      lastUpdated: "1 day ago",
      tasks: { completed: 5, total: 35 },
      deadline: "July 10, 2023",
    },
    {
      id: 3,
      name: "React Dashboard UI",
      description: "A modern dashboard UI kit built with React and Tailwind CSS",
      status: "Completed",
      progress: 100,
      team: [
        { name: "John Doe", avatar: "/placeholder.svg?height=32&width=32" },
        { name: "David Lee", avatar: "/placeholder.svg?height=32&width=32" },
        { name: "Lisa Taylor", avatar: "/placeholder.svg?height=32&width=32" },
        { name: "Alex Brown", avatar: "/placeholder.svg?height=32&width=32" },
      ],
      technologies: ["React", "Tailwind CSS", "Chart.js", "TypeScript"],
      lastUpdated: "2 weeks ago",
      tasks: { completed: 38, total: 38 },
      deadline: "Completed",
    },
  ]

  // Mock data for tasks
  const tasks = [
    {
      id: 1,
      title: "Design user profile page",
      project: "DevProfile",
      priority: "High",
      status: "In Progress",
      dueDate: "May 20, 2023",
      assignee: { name: "John Doe", avatar: "/placeholder.svg?height=32&width=32" },
    },
    {
      id: 2,
      title: "Implement authentication flow",
      project: "DevProfile",
      priority: "High",
      status: "To Do",
      dueDate: "May 25, 2023",
      assignee: { name: "Sarah Johnson", avatar: "/placeholder.svg?height=32&width=32" },
    },
    {
      id: 3,
      title: "Set up CI/CD pipeline",
      project: "API Gateway Service",
      priority: "Medium",
      status: "To Do",
      dueDate: "June 5, 2023",
      assignee: { name: "Emily Wilson", avatar: "/placeholder.svg?height=32&width=32" },
    },
    {
      id: 4,
      title: "Write API documentation",
      project: "API Gateway Service",
      priority: "Low",
      status: "To Do",
      dueDate: "June 10, 2023",
      assignee: { name: "John Doe", avatar: "/placeholder.svg?height=32&width=32" },
    },
    {
      id: 5,
      title: "Fix responsive layout issues",
      project: "React Dashboard UI",
      priority: "Medium",
      status: "Completed",
      dueDate: "May 5, 2023",
      assignee: { name: "David Lee", avatar: "/placeholder.svg?height=32&width=32" },
    },
  ]

  // Mock data for team members
  const teamMembers = [
    {
      name: "Sarah Johnson",
      role: "Frontend Developer",
      avatar: "/placeholder.svg?height=40&width=40",
      projects: 3,
      tasks: { completed: 18, total: 24 },
    },
    {
      name: "Michael Chen",
      role: "Backend Developer",
      avatar: "/placeholder.svg?height=40&width=40",
      projects: 2,
      tasks: { completed: 12, total: 15 },
    },
    {
      name: "Emily Wilson",
      role: "DevOps Engineer",
      avatar: "/placeholder.svg?height=40&width=40",
      projects: 2,
      tasks: { completed: 8, total: 10 },
    },
    {
      name: "David Lee",
      role: "UI/UX Designer",
      avatar: "/placeholder.svg?height=40&width=40",
      projects: 3,
      tasks: { completed: 15, total: 18 },
    },
  ]

  return (
    <div className="max-w-7xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold">Build</h1>
        <div className="flex gap-3">
          <Button variant="outline">
            <Settings className="h-5 w-5 mr-2" />
            Settings
          </Button>
          <Button className="button-primary">
            <Plus className="h-5 w-5 mr-2" />
            New Project
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-accent-purple/20 flex items-center justify-center">
                <Layers className="h-6 w-6 text-accent-purple" />
              </div>
              <div>
                <div className="text-sm text-muted">Total Projects</div>
                <div className="text-2xl font-bold">8</div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-accent-blue/20 flex items-center justify-center">
                <CheckCircle className="h-6 w-6 text-accent-blue" />
              </div>
              <div>
                <div className="text-sm text-muted">Completed</div>
                <div className="text-2xl font-bold">3</div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-accent-orange/20 flex items-center justify-center">
                <Code className="h-6 w-6 text-accent-orange" />
              </div>
              <div>
                <div className="text-sm text-muted">In Progress</div>
                <div className="text-2xl font-bold">4</div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-green-500/20 flex items-center justify-center">
                <Users className="h-6 w-6 text-green-500" />
              </div>
              <div>
                <div className="text-sm text-muted">Team Members</div>
                <div className="text-2xl font-bold">6</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="md:col-span-2">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-xl">Projects</CardTitle>
                <Button size="sm">
                  <PlusCircle className="h-4 w-4 mr-2" />
                  Add Project
                </Button>
              </div>
              <CardDescription>Manage your development projects</CardDescription>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="all">
                <TabsList className="grid grid-cols-4 w-[400px] mb-6">
                  <TabsTrigger value="all">All</TabsTrigger>
                  <TabsTrigger value="active">Active</TabsTrigger>
                  <TabsTrigger value="completed">Completed</TabsTrigger>
                  <TabsTrigger value="archived">Archived</TabsTrigger>
                </TabsList>

                <TabsContent value="all" className="space-y-6">
                  {projects.map((project) => (
                    <Card key={project.id}>
                      <CardContent className="p-6">
                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
                          <div>
                            <h3 className="text-xl font-bold">{project.name}</h3>
                            <p className="text-muted">{project.description}</p>
                          </div>
                          <Badge
                            className={
                              project.status === "Completed"
                                ? "bg-green-500"
                                : project.status === "In Progress"
                                  ? "bg-accent-blue"
                                  : "bg-accent-purple"
                            }
                          >
                            {project.status}
                          </Badge>
                        </div>

                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm text-muted">Progress</span>
                          <span className="text-sm font-medium">{project.progress}%</span>
                        </div>
                        <Progress value={project.progress} className="h-2 mb-4" />

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                          <div className="flex items-center gap-2">
                            <Clock className="h-4 w-4 text-muted" />
                            <span className="text-sm">Updated {project.lastUpdated}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Calendar className="h-4 w-4 text-muted" />
                            <span className="text-sm">Deadline: {project.deadline}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <CheckCircle className="h-4 w-4 text-muted" />
                            <span className="text-sm">
                              Tasks: {project.tasks.completed}/{project.tasks.total}
                            </span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Users className="h-4 w-4 text-muted" />
                            <span className="text-sm">Team: {project.team.length} members</span>
                          </div>
                        </div>

                        <div className="flex flex-wrap gap-2 mb-4">
                          {project.technologies.map((tech) => (
                            <Badge key={tech} variant="outline" className="bg-card">
                              {tech}
                            </Badge>
                          ))}
                        </div>

                        <div className="flex items-center justify-between">
                          <div className="flex -space-x-2">
                            {project.team.map((member, index) => (
                              <Avatar key={index} className="border-2 border-background h-8 w-8">
                                <AvatarImage src={member.avatar || "/placeholder.svg"} alt={member.name} />
                                <AvatarFallback>{member.name[0]}</AvatarFallback>
                              </Avatar>
                            ))}
                          </div>
                          <div className="flex gap-2">
                            <Button variant="outline" size="sm" asChild>
                              <a href="#" target="_blank" rel="noopener noreferrer">
                                <Github className="h-4 w-4 mr-2" />
                                Repo
                              </a>
                            </Button>
                            <Button variant="outline" size="sm" asChild>
                              <a href="#" target="_blank" rel="noopener noreferrer">
                                <Globe className="h-4 w-4 mr-2" />
                                Demo
                              </a>
                            </Button>
                            <Button size="sm">View Project</Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </TabsContent>

                <TabsContent value="active">
                  <div className="space-y-6">
                    {projects
                      .filter((p) => p.status !== "Completed")
                      .map((project) => (
                        <Card key={project.id}>
                          <CardContent className="p-6">
                            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
                              <div>
                                <h3 className="text-xl font-bold">{project.name}</h3>
                                <p className="text-muted">{project.description}</p>
                              </div>
                              <Badge
                                className={project.status === "In Progress" ? "bg-accent-blue" : "bg-accent-purple"}
                              >
                                {project.status}
                              </Badge>
                            </div>

                            <div className="flex items-center justify-between mb-2">
                              <span className="text-sm text-muted">Progress</span>
                              <span className="text-sm font-medium">{project.progress}%</span>
                            </div>
                            <Progress value={project.progress} className="h-2 mb-4" />

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                              <div className="flex items-center gap-2">
                                <Clock className="h-4 w-4 text-muted" />
                                <span className="text-sm">Updated {project.lastUpdated}</span>
                              </div>
                              <div className="flex items-center gap-2">
                                <Calendar className="h-4 w-4 text-muted" />
                                <span className="text-sm">Deadline: {project.deadline}</span>
                              </div>
                              <div className="flex items-center gap-2">
                                <CheckCircle className="h-4 w-4 text-muted" />
                                <span className="text-sm">
                                  Tasks: {project.tasks.completed}/{project.tasks.total}
                                </span>
                              </div>
                              <div className="flex items-center gap-2">
                                <Users className="h-4 w-4 text-muted" />
                                <span className="text-sm">Team: {project.team.length} members</span>
                              </div>
                            </div>

                            <div className="flex flex-wrap gap-2 mb-4">
                              {project.technologies.map((tech) => (
                                <Badge key={tech} variant="outline" className="bg-card">
                                  {tech}
                                </Badge>
                              ))}
                            </div>

                            <div className="flex items-center justify-between">
                              <div className="flex -space-x-2">
                                {project.team.map((member, index) => (
                                  <Avatar key={index} className="border-2 border-background h-8 w-8">
                                    <AvatarImage src={member.avatar || "/placeholder.svg"} alt={member.name} />
                                    <AvatarFallback>{member.name[0]}</AvatarFallback>
                                  </Avatar>
                                ))}
                              </div>
                              <div className="flex gap-2">
                                <Button variant="outline" size="sm" asChild>
                                  <a href="#" target="_blank" rel="noopener noreferrer">
                                    <Github className="h-4 w-4 mr-2" />
                                    Repo
                                  </a>
                                </Button>
                                <Button variant="outline" size="sm" asChild>
                                  <a href="#" target="_blank" rel="noopener noreferrer">
                                    <Globe className="h-4 w-4 mr-2" />
                                    Demo
                                  </a>
                                </Button>
                                <Button size="sm">View Project</Button>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                  </div>
                </TabsContent>

                <TabsContent value="completed">
                  <div className="space-y-6">
                    {projects
                      .filter((p) => p.status === "Completed")
                      .map((project) => (
                        <Card key={project.id}>
                          <CardContent className="p-6">
                            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
                              <div>
                                <h3 className="text-xl font-bold">{project.name}</h3>
                                <p className="text-muted">{project.description}</p>
                              </div>
                              <Badge className="bg-green-500">{project.status}</Badge>
                            </div>

                            <div className="flex items-center justify-between mb-2">
                              <span className="text-sm text-muted">Progress</span>
                              <span className="text-sm font-medium">{project.progress}%</span>
                            </div>
                            <Progress value={project.progress} className="h-2 mb-4" />

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                              <div className="flex items-center gap-2">
                                <Clock className="h-4 w-4 text-muted" />
                                <span className="text-sm">Updated {project.lastUpdated}</span>
                              </div>
                              <div className="flex items-center gap-2">
                                <Calendar className="h-4 w-4 text-muted" />
                                <span className="text-sm">Deadline: {project.deadline}</span>
                              </div>
                              <div className="flex items-center gap-2">
                                <CheckCircle className="h-4 w-4 text-muted" />
                                <span className="text-sm">
                                  Tasks: {project.tasks.completed}/{project.tasks.total}
                                </span>
                              </div>
                              <div className="flex items-center gap-2">
                                <Users className="h-4 w-4 text-muted" />
                                <span className="text-sm">Team: {project.team.length} members</span>
                              </div>
                            </div>

                            <div className="flex flex-wrap gap-2 mb-4">
                              {project.technologies.map((tech) => (
                                <Badge key={tech} variant="outline" className="bg-card">
                                  {tech}
                                </Badge>
                              ))}
                            </div>

                            <div className="flex items-center justify-between">
                              <div className="flex -space-x-2">
                                {project.team.map((member, index) => (
                                  <Avatar key={index} className="border-2 border-background h-8 w-8">
                                    <AvatarImage src={member.avatar || "/placeholder.svg"} alt={member.name} />
                                    <AvatarFallback>{member.name[0]}</AvatarFallback>
                                  </Avatar>
                                ))}
                              </div>
                              <div className="flex gap-2">
                                <Button variant="outline" size="sm" asChild>
                                  <a href="#" target="_blank" rel="noopener noreferrer">
                                    <Github className="h-4 w-4 mr-2" />
                                    Repo
                                  </a>
                                </Button>
                                <Button variant="outline" size="sm" asChild>
                                  <a href="#" target="_blank" rel="noopener noreferrer">
                                    <Globe className="h-4 w-4 mr-2" />
                                    Demo
                                  </a>
                                </Button>
                                <Button size="sm">View Project</Button>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                  </div>
                </TabsContent>

                <TabsContent value="archived">
                  <div className="text-center py-12">
                    <h3 className="text-xl font-medium mb-2">No archived projects</h3>
                    <p className="text-muted">Projects you archive will appear here</p>
                  </div>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </div>

        <div>
          <Card className="mb-6">
            <CardHeader>
              <CardTitle className="text-xl">Team</CardTitle>
              <CardDescription>Project collaborators</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {teamMembers.map((member) => (
                  <div key={member.name} className="flex items-center gap-3">
                    <Avatar>
                      <AvatarImage src={member.avatar || "/placeholder.svg"} alt={member.name} />
                      <AvatarFallback>{member.name[0]}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1 min-w-0">
                      <div className="font-medium">{member.name}</div>
                      <div className="text-xs text-muted">{member.role}</div>
                    </div>
                    <div className="text-right text-xs">
                      <div>{member.projects} projects</div>
                      <div className="text-muted">
                        {member.tasks.completed}/{member.tasks.total} tasks
                      </div>
                    </div>
                  </div>
                ))}
                <Button variant="outline" size="sm" className="w-full">
                  <PlusCircle className="h-4 w-4 mr-2" />
                  Invite Member
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-xl">Recent Activity</CardTitle>
              <CardDescription>Latest project updates</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex gap-3">
                  <div className="w-10 h-10 rounded-full bg-accent-blue/20 flex items-center justify-center shrink-0">
                    <FileCode className="h-5 w-5 text-accent-blue" />
                  </div>
                  <div>
                    <p className="text-sm">
                      <span className="font-medium">Sarah Johnson</span> pushed 3 commits to{" "}
                      <span className="font-medium">DevProfile</span>
                    </p>
                    <p className="text-xs text-muted">2 hours ago</p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <div className="w-10 h-10 rounded-full bg-accent-purple/20 flex items-center justify-center shrink-0">
                    <CheckCircle className="h-5 w-5 text-accent-purple" />
                  </div>
                  <div>
                    <p className="text-sm">
                      <span className="font-medium">Michael Chen</span> completed task{" "}
                      <span className="font-medium">Implement user authentication</span>
                    </p>
                    <p className="text-xs text-muted">5 hours ago</p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <div className="w-10 h-10 rounded-full bg-accent-orange/20 flex items-center justify-center shrink-0">
                    <Users className="h-5 w-5 text-accent-orange" />
                  </div>
                  <div>
                    <p className="text-sm">
                      <span className="font-medium">Emily Wilson</span> joined project{" "}
                      <span className="font-medium">API Gateway Service</span>
                    </p>
                    <p className="text-xs text-muted">1 day ago</p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <div className="w-10 h-10 rounded-full bg-green-500/20 flex items-center justify-center shrink-0">
                    <Layers className="h-5 w-5 text-green-500" />
                  </div>
                  <div>
                    <p className="text-sm">
                      <span className="font-medium">John Doe</span> created project{" "}
                      <span className="font-medium">API Gateway Service</span>
                    </p>
                    <p className="text-xs text-muted">1 day ago</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="text-xl">Tasks</CardTitle>
            <Button size="sm">
              <PlusCircle className="h-4 w-4 mr-2" />
              Add Task
            </Button>
          </div>
          <CardDescription>Track and manage project tasks</CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="all">
            <TabsList className="grid grid-cols-4 w-[400px] mb-6">
              <TabsTrigger value="all">All</TabsTrigger>
              <TabsTrigger value="todo">To Do</TabsTrigger>
              <TabsTrigger value="inprogress">In Progress</TabsTrigger>
              <TabsTrigger value="completed">Completed</TabsTrigger>
            </TabsList>

            <TabsContent value="all">
              <div className="rounded-md border">
                <div className="grid grid-cols-12 gap-4 p-4 font-medium text-sm border-b">
                  <div className="col-span-4">Task</div>
                  <div className="col-span-2">Project</div>
                  <div className="col-span-2">Priority</div>
                  <div className="col-span-2">Due Date</div>
                  <div className="col-span-1">Assignee</div>
                  <div className="col-span-1">Status</div>
                </div>
                {tasks.map((task) => (
                  <div
                    key={task.id}
                    className="grid grid-cols-12 gap-4 p-4 border-b last:border-0 items-center text-sm"
                  >
                    <div className="col-span-4 font-medium">{task.title}</div>
                    <div className="col-span-2">{task.project}</div>
                    <div className="col-span-2">
                      <Badge
                        className={
                          task.priority === "High"
                            ? "bg-red-500"
                            : task.priority === "Medium"
                              ? "bg-yellow-500"
                              : "bg-green-500"
                        }
                      >
                        {task.priority}
                      </Badge>
                    </div>
                    <div className="col-span-2">{task.dueDate}</div>
                    <div className="col-span-1">
                      <Avatar className="h-8 w-8">
                        <AvatarImage src={task.assignee.avatar || "/placeholder.svg"} alt={task.assignee.name} />
                        <AvatarFallback>{task.assignee.name[0]}</AvatarFallback>
                      </Avatar>
                    </div>
                    <div className="col-span-1">
                      <Badge
                        className={
                          task.status === "Completed"
                            ? "bg-green-500"
                            : task.status === "In Progress"
                              ? "bg-accent-blue"
                              : "bg-accent-purple"
                        }
                      >
                        {task.status}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="todo">
              <div className="rounded-md border">
                <div className="grid grid-cols-12 gap-4 p-4 font-medium text-sm border-b">
                  <div className="col-span-4">Task</div>
                  <div className="col-span-2">Project</div>
                  <div className="col-span-2">Priority</div>
                  <div className="col-span-2">Due Date</div>
                  <div className="col-span-1">Assignee</div>
                  <div className="col-span-1">Action</div>
                </div>
                {tasks
                  .filter((t) => t.status === "To Do")
                  .map((task) => (
                    <div
                      key={task.id}
                      className="grid grid-cols-12 gap-4 p-4 border-b last:border-0 items-center text-sm"
                    >
                      <div className="col-span-4 font-medium">{task.title}</div>
                      <div className="col-span-2">{task.project}</div>
                      <div className="col-span-2">
                        <Badge
                          className={
                            task.priority === "High"
                              ? "bg-red-500"
                              : task.priority === "Medium"
                                ? "bg-yellow-500"
                                : "bg-green-500"
                          }
                        >
                          {task.priority}
                        </Badge>
                      </div>
                      <div className="col-span-2">{task.dueDate}</div>
                      <div className="col-span-1">
                        <Avatar className="h-8 w-8">
                          <AvatarImage src={task.assignee.avatar || "/placeholder.svg"} alt={task.assignee.name} />
                          <AvatarFallback>{task.assignee.name[0]}</AvatarFallback>
                        </Avatar>
                      </div>
                      <div className="col-span-1">
                        <Button size="sm" variant="outline">
                          Start
                        </Button>
                      </div>
                    </div>
                  ))}
              </div>
            </TabsContent>

            <TabsContent value="inprogress">
              <div className="rounded-md border">
                <div className="grid grid-cols-12 gap-4 p-4 font-medium text-sm border-b">
                  <div className="col-span-4">Task</div>
                  <div className="col-span-2">Project</div>
                  <div className="col-span-2">Priority</div>
                  <div className="col-span-2">Due Date</div>
                  <div className="col-span-1">Assignee</div>
                  <div className="col-span-1">Action</div>
                </div>
                {tasks
                  .filter((t) => t.status === "In Progress")
                  .map((task) => (
                    <div
                      key={task.id}
                      className="grid grid-cols-12 gap-4 p-4 border-b last:border-0 items-center text-sm"
                    >
                      <div className="col-span-4 font-medium">{task.title}</div>
                      <div className="col-span-2">{task.project}</div>
                      <div className="col-span-2">
                        <Badge
                          className={
                            task.priority === "High"
                              ? "bg-red-500"
                              : task.priority === "Medium"
                                ? "bg-yellow-500"
                                : "bg-green-500"
                          }
                        >
                          {task.priority}
                        </Badge>
                      </div>
                      <div className="col-span-2">{task.dueDate}</div>
                      <div className="col-span-1">
                        <Avatar className="h-8 w-8">
                          <AvatarImage src={task.assignee.avatar || "/placeholder.svg"} alt={task.assignee.name} />
                          <AvatarFallback>{task.assignee.name[0]}</AvatarFallback>
                        </Avatar>
                      </div>
                      <div className="col-span-1">
                        <Button size="sm" variant="outline">
                          Complete
                        </Button>
                      </div>
                    </div>
                  ))}
              </div>
            </TabsContent>

            <TabsContent value="completed">
              <div className="rounded-md border">
                <div className="grid grid-cols-12 gap-4 p-4 font-medium text-sm border-b">
                  <div className="col-span-4">Task</div>
                  <div className="col-span-2">Project</div>
                  <div className="col-span-2">Priority</div>
                  <div className="col-span-2">Due Date</div>
                  <div className="col-span-1">Assignee</div>
                  <div className="col-span-1">Status</div>
                </div>
                {tasks
                  .filter((t) => t.status === "Completed")
                  .map((task) => (
                    <div
                      key={task.id}
                      className="grid grid-cols-12 gap-4 p-4 border-b last:border-0 items-center text-sm"
                    >
                      <div className="col-span-4 font-medium">{task.title}</div>
                      <div className="col-span-2">{task.project}</div>
                      <div className="col-span-2">
                        <Badge
                          className={
                            task.priority === "High"
                              ? "bg-red-500"
                              : task.priority === "Medium"
                                ? "bg-yellow-500"
                                : "bg-green-500"
                          }
                        >
                          {task.priority}
                        </Badge>
                      </div>
                      <div className="col-span-2">{task.dueDate}</div>
                      <div className="col-span-1">
                        <Avatar className="h-8 w-8">
                          <AvatarImage src={task.assignee.avatar || "/placeholder.svg"} alt={task.assignee.name} />
                          <AvatarFallback>{task.assignee.name[0]}</AvatarFallback>
                        </Avatar>
                      </div>
                      <div className="col-span-1">
                        <CheckCircle className="h-5 w-5 text-green-500" />
                      </div>
                    </div>
                  ))}
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  )
}
