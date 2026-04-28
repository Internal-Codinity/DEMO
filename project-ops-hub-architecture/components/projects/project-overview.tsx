import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export function ProjectOverview({ project }: { project: any }) {
  return (
    <div className="grid gap-4 md:grid-cols-7">
      <Card className="col-span-4">
        <CardHeader>
          <CardTitle>Project Details</CardTitle>
          <CardDescription>Overview of your project</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div>
              <h3 className="font-medium mb-1">Description</h3>
              <p className="text-sm text-muted-foreground">{project.description}</p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <h3 className="font-medium mb-1">Created</h3>
                <p className="text-sm text-muted-foreground">{project.created}</p>
              </div>
              <div>
                <h3 className="font-medium mb-1">Last Updated</h3>
                <p className="text-sm text-muted-foreground">{project.lastUpdated}</p>
              </div>
              <div>
                <h3 className="font-medium mb-1">Language</h3>
                <p className="text-sm text-muted-foreground">{project.language}</p>
              </div>
              <div>
                <h3 className="font-medium mb-1">Framework</h3>
                <p className="text-sm text-muted-foreground">{project.framework}</p>
              </div>
            </div>
            <div>
              <h3 className="font-medium mb-1">Repository</h3>
              <p className="text-sm text-muted-foreground">{project.repository}</p>
            </div>
          </div>
        </CardContent>
      </Card>
      <Card className="col-span-3">
        <CardHeader>
          <CardTitle>Activity</CardTitle>
          <CardDescription>Recent project activity</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {project.activity.map((item: any, index: number) => (
              <div key={index} className="flex items-start">
                <div className="mr-2 mt-0.5 h-2 w-2 rounded-full bg-primary" />
                <div className="space-y-1">
                  <p className="text-sm font-medium">{item.action}</p>
                  <p className="text-xs text-muted-foreground">{item.time}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
      <Card className="col-span-7">
        <CardHeader>
          <CardTitle>Project Resources</CardTitle>
          <CardDescription>Links and resources for this project</CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="documentation">
            <TabsList className="mb-4">
              <TabsTrigger value="documentation">Documentation</TabsTrigger>
              <TabsTrigger value="environments">Environments</TabsTrigger>
              <TabsTrigger value="dependencies">Dependencies</TabsTrigger>
            </TabsList>
            <TabsContent value="documentation">
              <div className="space-y-4">
                <div className="rounded-md border p-4">
                  <h3 className="font-medium mb-2">Project Documentation</h3>
                  <div className="grid gap-2">
                    {project.documentation.map((doc: any, index: number) => (
                      <div key={index} className="flex items-center justify-between">
                        <div className="text-sm">{doc.title}</div>
                        <div className="text-xs text-muted-foreground">{doc.lastUpdated}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </TabsContent>
            <TabsContent value="environments">
              <div className="space-y-4">
                <div className="rounded-md border p-4">
                  <h3 className="font-medium mb-2">Project Environments</h3>
                  <div className="grid gap-2">
                    {project.environments.map((env: any, index: number) => (
                      <div key={index} className="flex items-center justify-between">
                        <div className="flex items-center">
                          <div
                            className={`h-2 w-2 rounded-full mr-2 ${env.status === "Online" ? "bg-green-500" : "bg-red-500"}`}
                          />
                          <div className="text-sm">{env.name}</div>
                        </div>
                        <div className="text-xs text-muted-foreground">{env.url}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </TabsContent>
            <TabsContent value="dependencies">
              <div className="space-y-4">
                <div className="rounded-md border p-4">
                  <h3 className="font-medium mb-2">Project Dependencies</h3>
                  <div className="grid gap-2">
                    {project.dependencies.map((dep: any, index: number) => (
                      <div key={index} className="flex items-center justify-between">
                        <div className="text-sm">{dep.name}</div>
                        <div className="text-xs text-muted-foreground">{dep.version}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  )
}
