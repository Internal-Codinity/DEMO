"use client"

import { useState } from "react"
import { Users, GitBranch, CheckSquare, Clock, Activity, Settings } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

interface RightPanelProps {
  activeView: "dashboard" | "server" | "project" | "collaboration"
  activeServer: string | null
}

// Sample collaborators data
const collaborators = [
  { id: "1", name: "John Doe", avatar: "/placeholder.svg?height=32&width=32", status: "online", role: "Owner" },
  { id: "2", name: "Sarah Chen", avatar: "/placeholder.svg?height=32&width=32", status: "online", role: "Admin" },
  { id: "3", name: "Alex Kim", avatar: "/placeholder.svg?height=32&width=32", status: "online", role: "Developer" },
  {
    id: "4",
    name: "Miguel Rodriguez",
    avatar: "/placeholder.svg?height=32&width=32",
    status: "idle",
    role: "Developer",
  },
  { id: "5", name: "Priya Sharma", avatar: "/placeholder.svg?height=32&width=32", status: "offline", role: "Designer" },
]

// Sample tasks data
const tasks = [
  { id: "1", title: "Fix authentication bug", status: "in-progress", assignee: "John Doe", priority: "high" },
  { id: "2", title: "Update API documentation", status: "todo", assignee: "Sarah Chen", priority: "medium" },
  { id: "3", title: "Implement dark mode", status: "in-progress", assignee: "Alex Kim", priority: "low" },
  { id: "4", title: "Optimize database queries", status: "review", assignee: "Miguel Rodriguez", priority: "high" },
  { id: "5", title: "Design new logo", status: "done", assignee: "Priya Sharma", priority: "medium" },
]

// Sample git branches data
const branches = [
  { name: "main", lastCommit: "Update README.md", author: "John Doe", time: "2 hours ago" },
  { name: "feature/auth", lastCommit: "Add OAuth support", author: "Sarah Chen", time: "1 day ago" },
  { name: "bugfix/login", lastCommit: "Fix login redirect", author: "Alex Kim", time: "3 days ago" },
]

export function RightPanel({ activeView, activeServer }: RightPanelProps) {
  const [activeTab, setActiveTab] = useState<string>("collaborators")

  // Set default active tab based on the view
  useState(() => {
    if (activeView === "server") {
      setActiveTab("metrics")
    } else if (activeView === "project") {
      setActiveTab("tasks")
    } else if (activeView === "collaboration") {
      setActiveTab("collaborators")
    }
  })

  return (
    <div className="w-80 border-l border-border bg-card">
      <div className="flex h-12 items-center justify-between border-b border-border px-4">
        <h2 className="text-sm font-medium">Details</h2>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-3 p-1 px-2">
          {activeView === "server" && (
            <>
              <TabsTrigger value="metrics">Metrics</TabsTrigger>
              <TabsTrigger value="env">Environment</TabsTrigger>
              <TabsTrigger value="logs">Logs</TabsTrigger>
            </>
          )}

          {(activeView === "project" || activeView === "dashboard") && (
            <>
              <TabsTrigger value="collaborators">Team</TabsTrigger>
              <TabsTrigger value="tasks">Tasks</TabsTrigger>
              <TabsTrigger value="git">Git</TabsTrigger>
            </>
          )}

          {activeView === "collaboration" && (
            <>
              <TabsTrigger value="collaborators">People</TabsTrigger>
              <TabsTrigger value="activity">Activity</TabsTrigger>
              <TabsTrigger value="settings">Settings</TabsTrigger>
            </>
          )}
        </TabsList>

        {/* Server Tabs */}
        <TabsContent value="metrics" className="p-4">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm">Resource Usage</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <div className="mb-1 flex items-center justify-between">
                  <span className="text-xs text-muted-foreground">CPU</span>
                  <span className="text-xs">24%</span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-secondary">
                  <div className="h-full w-[24%] bg-primary" />
                </div>
              </div>

              <div>
                <div className="mb-1 flex items-center justify-between">
                  <span className="text-xs text-muted-foreground">Memory</span>
                  <span className="text-xs">512MB / 2GB</span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-secondary">
                  <div className="h-full w-[25%] bg-primary" />
                </div>
              </div>

              <div>
                <div className="mb-1 flex items-center justify-between">
                  <span className="text-xs text-muted-foreground">Disk</span>
                  <span className="text-xs">2.1GB / 10GB</span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-secondary">
                  <div className="h-full w-[21%] bg-primary" />
                </div>
              </div>

              <div>
                <div className="mb-1 flex items-center justify-between">
                  <span className="text-xs text-muted-foreground">Network</span>
                  <span className="text-xs">1.2MB/s</span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-secondary">
                  <div className="h-full w-[12%] bg-primary" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="mt-4">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm">Uptime</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center">
                <p className="text-2xl font-bold">3d 12h 45m</p>
                <p className="text-xs text-muted-foreground">Last restart: May 13, 2023</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="env" className="p-4">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm">Environment Variables</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2 font-mono text-xs">
                <div className="flex justify-between rounded bg-secondary p-2">
                  <span className="text-muted-foreground">PORT</span>
                  <span>3000</span>
                </div>
                <div className="flex justify-between rounded bg-secondary p-2">
                  <span className="text-muted-foreground">NODE_ENV</span>
                  <span>development</span>
                </div>
                <div className="flex justify-between rounded bg-secondary p-2">
                  <span className="text-muted-foreground">DATABASE_URL</span>
                  <span>postgres://user:****@localhost:5432/db</span>
                </div>
                <div className="flex justify-between rounded bg-secondary p-2">
                  <span className="text-muted-foreground">API_KEY</span>
                  <span>********</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="logs" className="p-4">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm">Server Logs</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-[400px] overflow-auto rounded bg-secondary p-2 font-mono text-xs">
                <div className="text-muted-foreground">[2023-05-16 10:15:32] INFO Server started on port 3000</div>
                <div className="text-muted-foreground">[2023-05-16 10:15:33] INFO Connected to database</div>
                <div className="text-muted-foreground">
                  [2023-05-16 10:16:01] INFO User authenticated: john@example.com
                </div>
                <div className="text-yellow-400">[2023-05-16 10:16:45] WARN High memory usage detected</div>
                <div className="text-muted-foreground">[2023-05-16 10:17:12] INFO API request: GET /api/users</div>
                <div className="text-red-400">[2023-05-16 10:18:03] ERROR Failed to connect to external API</div>
                <div className="text-muted-foreground">[2023-05-16 10:18:30] INFO Retrying connection...</div>
                <div className="text-muted-foreground">[2023-05-16 10:18:35] INFO Connection established</div>
                <div className="text-muted-foreground">
                  [2023-05-16 10:19:01] INFO User logged out: john@example.com
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Project Tabs */}
        <TabsContent value="collaborators" className="p-4">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-medium">Team Members</h3>
              <Button size="sm" variant="outline" className="h-8">
                <Users className="mr-2 h-3.5 w-3.5" />
                <span className="text-xs">Invite</span>
              </Button>
            </div>

            <div className="space-y-2">
              {collaborators.map((user) => (
                <div key={user.id} className="flex items-center justify-between rounded-md p-2 hover:bg-secondary">
                  <div className="flex items-center gap-2">
                    <div className="relative">
                      <Avatar className="h-8 w-8">
                        <AvatarImage src={user.avatar || "/placeholder.svg"} />
                        <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <span
                        className={`absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full border-2 border-background ${
                          user.status === "online"
                            ? "bg-green-500"
                            : user.status === "idle"
                              ? "bg-yellow-500"
                              : "bg-gray-400"
                        }`}
                      />
                    </div>
                    <div>
                      <p className="text-sm font-medium">{user.name}</p>
                      <p className="text-xs text-muted-foreground">{user.role}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </TabsContent>

        <TabsContent value="tasks" className="p-4">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-medium">Tasks</h3>
              <Button size="sm" variant="outline" className="h-8">
                <CheckSquare className="mr-2 h-3.5 w-3.5" />
                <span className="text-xs">Add Task</span>
              </Button>
            </div>

            <div className="space-y-2">
              {tasks.map((task) => (
                <div key={task.id} className="rounded-md border border-border p-2">
                  <div className="flex items-center justify-between">
                    <h4 className="text-sm font-medium">{task.title}</h4>
                    <Badge
                      variant={
                        task.priority === "high" ? "destructive" : task.priority === "medium" ? "outline" : "secondary"
                      }
                      className="text-[10px]"
                    >
                      {task.priority}
                    </Badge>
                  </div>
                  <div className="mt-2 flex items-center justify-between">
                    <Badge
                      variant={
                        task.status === "in-progress"
                          ? "default"
                          : task.status === "review"
                            ? "outline"
                            : task.status === "done"
                              ? "secondary"
                              : "outline"
                      }
                      className="text-[10px]"
                    >
                      {task.status}
                    </Badge>
                    <span className="text-xs text-muted-foreground">{task.assignee}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </TabsContent>

        <TabsContent value="git" className="p-4">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-medium">Git Branches</h3>
              <Button size="sm" variant="outline" className="h-8">
                <GitBranch className="mr-2 h-3.5 w-3.5" />
                <span className="text-xs">New Branch</span>
              </Button>
            </div>

            <div className="space-y-2">
              {branches.map((branch, index) => (
                <div key={index} className="rounded-md border border-border p-2">
                  <div className="flex items-center gap-2">
                    <GitBranch className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm font-medium">{branch.name}</span>
                  </div>
                  <p className="mt-1 text-xs">{branch.lastCommit}</p>
                  <div className="mt-1 flex items-center justify-between">
                    <span className="text-xs text-muted-foreground">{branch.author}</span>
                    <span className="text-xs text-muted-foreground">{branch.time}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </TabsContent>

        {/* Collaboration Tabs */}
        <TabsContent value="activity" className="p-4">
          <div className="space-y-4">
            <h3 className="text-sm font-medium">Recent Activity</h3>

            <div className="space-y-3">
              <div className="flex gap-3">
                <Clock className="h-4 w-4 text-muted-foreground" />
                <div>
                  <p className="text-sm">
                    <span className="font-medium">Sarah Chen</span> committed to{" "}
                    <span className="font-medium">main</span>
                  </p>
                  <p className="text-xs text-muted-foreground">10 minutes ago</p>
                </div>
              </div>

              <div className="flex gap-3">
                <Activity className="h-4 w-4 text-muted-foreground" />
                <div>
                  <p className="text-sm">
                    <span className="font-medium">Alex Kim</span> deployed to{" "}
                    <span className="font-medium">production</span>
                  </p>
                  <p className="text-xs text-muted-foreground">1 hour ago</p>
                </div>
              </div>

              <div className="flex gap-3">
                <Users className="h-4 w-4 text-muted-foreground" />
                <div>
                  <p className="text-sm">
                    <span className="font-medium">John Doe</span> added{" "}
                    <span className="font-medium">Priya Sharma</span> to the project
                  </p>
                  <p className="text-xs text-muted-foreground">3 hours ago</p>
                </div>
              </div>

              <div className="flex gap-3">
                <GitBranch className="h-4 w-4 text-muted-foreground" />
                <div>
                  <p className="text-sm">
                    <span className="font-medium">Miguel Rodriguez</span> created branch{" "}
                    <span className="font-medium">feature/auth</span>
                  </p>
                  <p className="text-xs text-muted-foreground">Yesterday</p>
                </div>
              </div>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="settings" className="p-4">
          <div className="space-y-4">
            <h3 className="text-sm font-medium">Collaboration Settings</h3>

            <div className="space-y-3">
              <div className="flex items-center justify-between rounded-md border border-border p-3">
                <div className="flex items-center gap-2">
                  <Settings className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm">Access Control</span>
                </div>
                <Button size="sm" variant="outline" className="h-7 text-xs">
                  Configure
                </Button>
              </div>

              <div className="flex items-center justify-between rounded-md border border-border p-3">
                <div className="flex items-center gap-2">
                  <Settings className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm">Notifications</span>
                </div>
                <Button size="sm" variant="outline" className="h-7 text-xs">
                  Configure
                </Button>
              </div>

              <div className="flex items-center justify-between rounded-md border border-border p-3">
                <div className="flex items-center gap-2">
                  <Settings className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm">Integrations</span>
                </div>
                <Button size="sm" variant="outline" className="h-7 text-xs">
                  Configure
                </Button>
              </div>
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
