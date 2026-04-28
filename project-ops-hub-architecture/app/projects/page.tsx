import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight, FileCode2, GitBranch, Plus } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { mockProjects } from "@/mock-data/projects"

export const metadata: Metadata = {
  title: "Projects - ProjectOps Hub",
  description: "Manage your software development projects",
}

export default function ProjectsPage() {
  return (
    <div className="flex min-h-screen w-full flex-col">
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold tracking-tight">Projects</h1>
          <div className="flex items-center gap-2">
            <Button asChild>
              <Link href="/projects/new">
                <Plus className="mr-2 h-4 w-4" />
                New Project
              </Link>
            </Button>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <Input placeholder="Search projects..." className="max-w-sm" />
        </div>

        <Tabs defaultValue="all">
          <TabsList>
            <TabsTrigger value="all">All</TabsTrigger>
            <TabsTrigger value="active">Active</TabsTrigger>
            <TabsTrigger value="archived">Archived</TabsTrigger>
          </TabsList>

          <TabsContent value="all" className="mt-4">
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {mockProjects.map((project) => (
                <Card key={project.id}>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-lg font-bold">{project.name}</CardTitle>
                    <div className={`px-2 py-1 text-xs rounded-full ${project.statusColor}`}>{project.status}</div>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="mt-2">{project.description}</CardDescription>
                    <div className="mt-4 space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Tasks:</span>
                        <span>
                          {project.tasks.completed}/{project.tasks.total}
                        </span>
                      </div>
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

              <Card className="flex flex-col items-center justify-center p-6 border-dashed">
                <FileCode2 className="h-10 w-10 text-muted-foreground mb-4" />
                <h3 className="text-lg font-medium mb-2">Create a new project</h3>
                <p className="text-sm text-muted-foreground text-center mb-4">
                  Start a new development project with templates and best practices
                </p>
                <Button asChild>
                  <Link href="/projects/new">
                    <Plus className="mr-2 h-4 w-4" />
                    New Project
                  </Link>
                </Button>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="active" className="mt-4">
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {mockProjects
                .filter((project) => project.status === "Active")
                .map((project) => (
                  <Card key={project.id}>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                      <CardTitle className="text-lg font-bold">{project.name}</CardTitle>
                      <div className={`px-2 py-1 text-xs rounded-full ${project.statusColor}`}>{project.status}</div>
                    </CardHeader>
                    <CardContent>
                      <CardDescription className="mt-2">{project.description}</CardDescription>
                      <div className="mt-4 space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="text-muted-foreground">Tasks:</span>
                          <span>
                            {project.tasks.completed}/{project.tasks.total}
                          </span>
                        </div>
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
          </TabsContent>

          <TabsContent value="archived" className="mt-4">
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {mockProjects
                .filter((project) => project.status === "Archived")
                .map((project) => (
                  <Card key={project.id}>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                      <CardTitle className="text-lg font-bold">{project.name}</CardTitle>
                      <div className={`px-2 py-1 text-xs rounded-full ${project.statusColor}`}>{project.status}</div>
                    </CardHeader>
                    <CardContent>
                      <CardDescription className="mt-2">{project.description}</CardDescription>
                      <div className="mt-4 space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="text-muted-foreground">Tasks:</span>
                          <span>
                            {project.tasks.completed}/{project.tasks.total}
                          </span>
                        </div>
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
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}
