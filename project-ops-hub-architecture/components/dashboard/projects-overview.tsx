"use client"

import { useState } from "react"
import Link from "next/link"
import { ArrowRight, FileCode2, GitBranch } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { mockProjects } from "@/mock-data/projects"

export function ProjectsOverview() {
  const [view, setView] = useState<"grid" | "list">("grid")

  return (
    <div className="space-y-4 animate-fade-in">
      <div className="flex items-center justify-between">
        <Tabs defaultValue="all" className="w-[400px]">
          <TabsList>
            <TabsTrigger value="all">All Projects</TabsTrigger>
            <TabsTrigger value="active">Active</TabsTrigger>
            <TabsTrigger value="recent">Recent</TabsTrigger>
          </TabsList>
        </Tabs>

        <div className="flex items-center gap-2">
          <Button
            variant={view === "grid" ? "default" : "outline"}
            size="sm"
            onClick={() => setView("grid")}
            className="w-8 h-8 p-0 flex items-center justify-center"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="3" y="3" width="7" height="7" />
              <rect x="14" y="3" width="7" height="7" />
              <rect x="3" y="14" width="7" height="7" />
              <rect x="14" y="14" width="7" height="7" />
            </svg>
          </Button>
          <Button
            variant={view === "list" ? "default" : "outline"}
            size="sm"
            onClick={() => setView("list")}
            className="w-8 h-8 p-0 flex items-center justify-center"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="8" y1="6" x2="21" y2="6" />
              <line x1="8" y1="12" x2="21" y2="12" />
              <line x1="8" y1="18" x2="21" y2="18" />
              <line x1="3" y1="6" x2="3.01" y2="6" />
              <line x1="3" y1="12" x2="3.01" y2="12" />
              <line x1="3" y1="18" x2="3.01" y2="18" />
            </svg>
          </Button>
        </div>
      </div>

      <TabsContent value="all" className="m-0">
        {view === "grid" ? (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {mockProjects.slice(0, 6).map((project, index) => (
              <Card
                key={project.id}
                className="card-hover-effect animate-slide-in-up"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-lg font-bold">{project.name}</CardTitle>
                  <div className={`px-2 py-1 text-xs rounded-full ${project.statusColor}`}>{project.status}</div>
                </CardHeader>
                <CardContent>
                  <CardDescription className="mt-2 line-clamp-2">{project.description}</CardDescription>
                  <div className="mt-4 space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Tasks:</span>
                      <span>
                        {project.tasks.completed}/{project.tasks.total}
                      </span>
                    </div>
                    <Progress value={(project.tasks.completed / project.tasks.total) * 100} className="h-1.5" />
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Last Updated:</span>
                      <span>{project.lastUpdated}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Language:</span>
                      <span>{project.language}</span>
                    </div>
                  </div>
                </CardContent>
                <CardFooter className="flex justify-between">
                  <Button variant="outline" size="sm">
                    <GitBranch className="mr-2 h-4 w-4" />
                    {project.branch}
                  </Button>
                  <Button size="sm" asChild>
                    <Link href={`/projects/${project.id}`}>
                      View <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        ) : (
          <Card>
            <CardContent className="p-0">
              <div className="rounded-md border">
                <div className="grid grid-cols-12 gap-4 p-4 font-medium border-b">
                  <div className="col-span-3">Project</div>
                  <div className="col-span-3">Status</div>
                  <div className="col-span-2">Tasks</div>
                  <div className="col-span-2">Last Updated</div>
                  <div className="col-span-2">Actions</div>
                </div>
                <div className="divide-y">
                  {mockProjects.slice(0, 8).map((project, index) => (
                    <div
                      key={project.id}
                      className="grid grid-cols-12 gap-4 p-4 items-center animate-fade-in"
                      style={{ animationDelay: `${index * 0.05}s` }}
                    >
                      <div className="col-span-3">
                        <div className="flex items-center">
                          <FileCode2 className="h-5 w-5 mr-2 text-muted-foreground" />
                          <div>
                            <div className="font-medium">{project.name}</div>
                            <div className="text-xs text-muted-foreground">{project.language}</div>
                          </div>
                        </div>
                      </div>
                      <div className="col-span-3">
                        <div className={`px-2 py-1 text-xs rounded-full inline-block ${project.statusColor}`}>
                          {project.status}
                        </div>
                        <div className="text-xs text-muted-foreground mt-1">{project.branch}</div>
                      </div>
                      <div className="col-span-2">
                        <div className="text-sm">
                          {project.tasks.completed}/{project.tasks.total}
                        </div>
                        <Progress
                          value={(project.tasks.completed / project.tasks.total) * 100}
                          className="h-1.5 mt-1"
                        />
                      </div>
                      <div className="col-span-2 text-sm">{project.lastUpdated}</div>
                      <div className="col-span-2 flex gap-2">
                        <Button size="sm" asChild>
                          <Link href={`/projects/${project.id}`}>View</Link>
                        </Button>
                        <Button variant="outline" size="sm" asChild>
                          <Link href={`/projects/${project.id}/settings`}>Edit</Link>
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
            <CardFooter className="flex justify-center border-t p-4">
              <Button variant="outline" asChild>
                <Link href="/projects">
                  View All Projects <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </CardFooter>
          </Card>
        )}
      </TabsContent>

      <TabsContent value="active" className="m-0">
        {view === "grid" ? (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {mockProjects
              .filter((p) => p.status === "In Progress" || p.status === "Almost Done")
              .slice(0, 6)
              .map((project, index) => (
                <Card
                  key={project.id}
                  className="card-hover-effect animate-slide-in-up"
                  style={{ animationDelay: `${index * 0.05}s` }}
                >
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-lg font-bold">{project.name}</CardTitle>
                    <div className={`px-2 py-1 text-xs rounded-full ${project.statusColor}`}>{project.status}</div>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="mt-2 line-clamp-2">{project.description}</CardDescription>
                    <div className="mt-4 space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Tasks:</span>
                        <span>
                          {project.tasks.completed}/{project.tasks.total}
                        </span>
                      </div>
                      <Progress value={(project.tasks.completed / project.tasks.total) * 100} className="h-1.5" />
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Last Updated:</span>
                        <span>{project.lastUpdated}</span>
                      </div>
                    </div>
                  </CardContent>
                  <CardFooter className="flex justify-between">
                    <Button variant="outline" size="sm">
                      <GitBranch className="mr-2 h-4 w-4" />
                      {project.branch}
                    </Button>
                    <Button size="sm" asChild>
                      <Link href={`/projects/${project.id}`}>
                        View <ArrowRight className="ml-2 h-4 w-4" />
                      </Link>
                    </Button>
                  </CardFooter>
                </Card>
              ))}
          </div>
        ) : (
          <Card>
            <CardContent className="p-0">
              <div className="rounded-md border">
                <div className="grid grid-cols-12 gap-4 p-4 font-medium border-b">
                  <div className="col-span-3">Project</div>
                  <div className="col-span-3">Status</div>
                  <div className="col-span-2">Tasks</div>
                  <div className="col-span-2">Last Updated</div>
                  <div className="col-span-2">Actions</div>
                </div>
                <div className="divide-y">
                  {mockProjects
                    .filter((p) => p.status === "In Progress" || p.status === "Almost Done")
                    .slice(0, 8)
                    .map((project, index) => (
                      <div
                        key={project.id}
                        className="grid grid-cols-12 gap-4 p-4 items-center animate-fade-in"
                        style={{ animationDelay: `${index * 0.05}s` }}
                      >
                        <div className="col-span-3">
                          <div className="flex items-center">
                            <FileCode2 className="h-5 w-5 mr-2 text-muted-foreground" />
                            <div>
                              <div className="font-medium">{project.name}</div>
                              <div className="text-xs text-muted-foreground">{project.language}</div>
                            </div>
                          </div>
                        </div>
                        <div className="col-span-3">
                          <div className={`px-2 py-1 text-xs rounded-full inline-block ${project.statusColor}`}>
                            {project.status}
                          </div>
                          <div className="text-xs text-muted-foreground mt-1">{project.branch}</div>
                        </div>
                        <div className="col-span-2">
                          <div className="text-sm">
                            {project.tasks.completed}/{project.tasks.total}
                          </div>
                          <Progress
                            value={(project.tasks.completed / project.tasks.total) * 100}
                            className="h-1.5 mt-1"
                          />
                        </div>
                        <div className="col-span-2 text-sm">{project.lastUpdated}</div>
                        <div className="col-span-2 flex gap-2">
                          <Button size="sm" asChild>
                            <Link href={`/projects/${project.id}`}>View</Link>
                          </Button>
                          <Button variant="outline" size="sm" asChild>
                            <Link href={`/projects/${project.id}/settings`}>Edit</Link>
                          </Button>
                        </div>
                      </div>
                    ))}
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </TabsContent>

      <TabsContent value="recent" className="m-0">
        {view === "grid" ? (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {mockProjects
              .sort((a, b) => a.lastUpdated.localeCompare(b.lastUpdated))
              .slice(0, 6)
              .map((project, index) => (
                <Card
                  key={project.id}
                  className="card-hover-effect animate-slide-in-up"
                  style={{ animationDelay: `${index * 0.05}s` }}
                >
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-lg font-bold">{project.name}</CardTitle>
                    <div className={`px-2 py-1 text-xs rounded-full ${project.statusColor}`}>{project.status}</div>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="mt-2 line-clamp-2">{project.description}</CardDescription>
                    <div className="mt-4 space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Tasks:</span>
                        <span>
                          {project.tasks.completed}/{project.tasks.total}
                        </span>
                      </div>
                      <Progress value={(project.tasks.completed / project.tasks.total) * 100} className="h-1.5" />
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Last Updated:</span>
                        <span>{project.lastUpdated}</span>
                      </div>
                    </div>
                  </CardContent>
                  <CardFooter className="flex justify-between">
                    <Button variant="outline" size="sm">
                      <GitBranch className="mr-2 h-4 w-4" />
                      {project.branch}
                    </Button>
                    <Button size="sm" asChild>
                      <Link href={`/projects/${project.id}`}>
                        View <ArrowRight className="ml-2 h-4 w-4" />
                      </Link>
                    </Button>
                  </CardFooter>
                </Card>
              ))}
          </div>
        ) : (
          <Card>
            <CardContent className="p-0">
              <div className="rounded-md border">
                <div className="grid grid-cols-12 gap-4 p-4 font-medium border-b">
                  <div className="col-span-3">Project</div>
                  <div className="col-span-3">Status</div>
                  <div className="col-span-2">Tasks</div>
                  <div className="col-span-2">Last Updated</div>
                  <div className="col-span-2">Actions</div>
                </div>
                <div className="divide-y">
                  {mockProjects
                    .sort((a, b) => a.lastUpdated.localeCompare(b.lastUpdated))
                    .slice(0, 8)
                    .map((project, index) => (
                      <div
                        key={project.id}
                        className="grid grid-cols-12 gap-4 p-4 items-center animate-fade-in"
                        style={{ animationDelay: `${index * 0.05}s` }}
                      >
                        <div className="col-span-3">
                          <div className="flex items-center">
                            <FileCode2 className="h-5 w-5 mr-2 text-muted-foreground" />
                            <div>
                              <div className="font-medium">{project.name}</div>
                              <div className="text-xs text-muted-foreground">{project.language}</div>
                            </div>
                          </div>
                        </div>
                        <div className="col-span-3">
                          <div className={`px-2 py-1 text-xs rounded-full inline-block ${project.statusColor}`}>
                            {project.status}
                          </div>
                          <div className="text-xs text-muted-foreground mt-1">{project.branch}</div>
                        </div>
                        <div className="col-span-2">
                          <div className="text-sm">
                            {project.tasks.completed}/{project.tasks.total}
                          </div>
                          <Progress
                            value={(project.tasks.completed / project.tasks.total) * 100}
                            className="h-1.5 mt-1"
                          />
                        </div>
                        <div className="col-span-2 text-sm">{project.lastUpdated}</div>
                        <div className="col-span-2 flex gap-2">
                          <Button size="sm" asChild>
                            <Link href={`/projects/${project.id}`}>View</Link>
                          </Button>
                          <Button variant="outline" size="sm" asChild>
                            <Link href={`/projects/${project.id}/settings`}>Edit</Link>
                          </Button>
                        </div>
                      </div>
                    ))}
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </TabsContent>
    </div>
  )
}
