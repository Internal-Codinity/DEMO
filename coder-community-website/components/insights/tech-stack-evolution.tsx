"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer, LineChart, Line } from "recharts"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { Calendar, Code, Download, Layers } from "lucide-react"
import { Button } from "@/components/ui/button"

export function TechStackEvolution() {
  // Mock data for tech stack evolution
  const techStackData = {
    yearly: [
      { year: 2020, React: 45, Node: 30, TypeScript: 15, Python: 10 },
      { year: 2021, React: 50, Node: 35, TypeScript: 25, Python: 15 },
      { year: 2022, React: 60, Node: 40, TypeScript: 45, Python: 20 },
      { year: 2023, React: 65, Node: 45, TypeScript: 60, Python: 25 },
    ],
    quarterly: [
      { quarter: "Q2 2022", React: 55, Node: 38, TypeScript: 35, Python: 18 },
      { quarter: "Q3 2022", React: 58, Node: 39, TypeScript: 40, Python: 19 },
      { quarter: "Q4 2022", React: 60, Node: 40, TypeScript: 45, Python: 20 },
      { quarter: "Q1 2023", React: 62, Node: 42, TypeScript: 50, Python: 22 },
      { quarter: "Q2 2023", React: 65, Node: 45, TypeScript: 60, Python: 25 },
    ],
  }

  // Mock data for skill growth
  const skillGrowthData = [
    { month: "Jan", value: 30 },
    { month: "Feb", value: 40 },
    { month: "Mar", value: 45 },
    { month: "Apr", value: 55 },
    { month: "May", value: 60 },
    { month: "Jun", value: 65 },
    { month: "Jul", value: 70 },
    { month: "Aug", value: 75 },
    { month: "Sep", value: 80 },
    { month: "Oct", value: 85 },
    { month: "Nov", value: 90 },
    { month: "Dec", value: 95 },
  ]

  // Mock data for top skills
  const topSkills = [
    { name: "React", level: 9, growth: "+15%" },
    { name: "TypeScript", level: 8, growth: "+25%" },
    { name: "Node.js", level: 7, growth: "+10%" },
    { name: "Next.js", level: 7, growth: "+30%" },
    { name: "Tailwind CSS", level: 8, growth: "+20%" },
  ]

  // Mock data for emerging skills
  const emergingSkills = ["GraphQL", "Docker", "Kubernetes", "AWS", "Rust"]

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="text-xl flex items-center">
              <Layers className="h-5 w-5 mr-2 text-accent-purple" />
              Tech Stack Evolution
            </CardTitle>
            <CardDescription>Track how your skills have evolved over time</CardDescription>
          </div>
          <Button variant="outline" size="sm">
            <Download className="h-4 w-4 mr-2" />
            Export
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="chart">
          <TabsList className="grid grid-cols-3 mb-6">
            <TabsTrigger value="chart">Chart View</TabsTrigger>
            <TabsTrigger value="skills">Skills Analysis</TabsTrigger>
            <TabsTrigger value="growth">Growth Trends</TabsTrigger>
          </TabsList>

          <TabsContent value="chart">
            <div className="space-y-6">
              <Tabs defaultValue="yearly">
                <div className="flex items-center justify-between mb-4">
                  <TabsList className="grid grid-cols-2 w-[200px]">
                    <TabsTrigger value="yearly">Yearly</TabsTrigger>
                    <TabsTrigger value="quarterly">Quarterly</TabsTrigger>
                  </TabsList>
                  <div className="flex items-center gap-2 text-sm text-muted">
                    <Calendar className="h-4 w-4" />
                    <span>2020 - 2023</span>
                  </div>
                </div>

                <TabsContent value="yearly">
                  <div className="h-[300px]">
                    <ChartContainer
                      config={{
                        React: {
                          label: "React",
                          color: "hsl(var(--accent-blue))",
                        },
                        Node: {
                          label: "Node.js",
                          color: "hsl(var(--accent-green))",
                        },
                        TypeScript: {
                          label: "TypeScript",
                          color: "hsl(var(--accent-purple))",
                        },
                        Python: {
                          label: "Python",
                          color: "hsl(var(--accent-orange))",
                        },
                      }}
                    >
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={techStackData.yearly}>
                          <CartesianGrid strokeDasharray="3 3" vertical={false} />
                          <XAxis dataKey="year" />
                          <YAxis />
                          <ChartTooltip content={<ChartTooltipContent />} />
                          <Bar dataKey="React" fill="hsl(var(--accent-blue))" stackId="a" />
                          <Bar dataKey="Node" fill="hsl(var(--accent-green))" stackId="a" />
                          <Bar dataKey="TypeScript" fill="hsl(var(--accent-purple))" stackId="a" />
                          <Bar dataKey="Python" fill="hsl(var(--accent-orange))" stackId="a" />
                        </BarChart>
                      </ResponsiveContainer>
                    </ChartContainer>
                  </div>
                </TabsContent>

                <TabsContent value="quarterly">
                  <div className="h-[300px]">
                    <ChartContainer
                      config={{
                        React: {
                          label: "React",
                          color: "hsl(var(--accent-blue))",
                        },
                        Node: {
                          label: "Node.js",
                          color: "hsl(var(--accent-green))",
                        },
                        TypeScript: {
                          label: "TypeScript",
                          color: "hsl(var(--accent-purple))",
                        },
                        Python: {
                          label: "Python",
                          color: "hsl(var(--accent-orange))",
                        },
                      }}
                    >
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={techStackData.quarterly}>
                          <CartesianGrid strokeDasharray="3 3" vertical={false} />
                          <XAxis dataKey="quarter" />
                          <YAxis />
                          <ChartTooltip content={<ChartTooltipContent />} />
                          <Bar dataKey="React" fill="hsl(var(--accent-blue))" stackId="a" />
                          <Bar dataKey="Node" fill="hsl(var(--accent-green))" stackId="a" />
                          <Bar dataKey="TypeScript" fill="hsl(var(--accent-purple))" stackId="a" />
                          <Bar dataKey="Python" fill="hsl(var(--accent-orange))" stackId="a" />
                        </BarChart>
                      </ResponsiveContainer>
                    </ChartContainer>
                  </div>
                </TabsContent>
              </Tabs>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="p-4 bg-card rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-3 h-3 rounded-full bg-accent-blue" />
                    <span className="font-medium">React</span>
                  </div>
                  <div className="text-2xl font-bold">65%</div>
                  <div className="text-xs text-muted">+15% from last year</div>
                </div>
                <div className="p-4 bg-card rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-3 h-3 rounded-full bg-accent-green" />
                    <span className="font-medium">Node.js</span>
                  </div>
                  <div className="text-2xl font-bold">45%</div>
                  <div className="text-xs text-muted">+10% from last year</div>
                </div>
                <div className="p-4 bg-card rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-3 h-3 rounded-full bg-accent-purple" />
                    <span className="font-medium">TypeScript</span>
                  </div>
                  <div className="text-2xl font-bold">60%</div>
                  <div className="text-xs text-muted">+25% from last year</div>
                </div>
                <div className="p-4 bg-card rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-3 h-3 rounded-full bg-accent-orange" />
                    <span className="font-medium">Python</span>
                  </div>
                  <div className="text-2xl font-bold">25%</div>
                  <div className="text-xs text-muted">+5% from last year</div>
                </div>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="skills">
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-lg">Top Skills</CardTitle>
                    <CardDescription>Your most proficient technologies</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {topSkills.map((skill) => (
                        <div key={skill.name} className="space-y-1">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <span className="font-medium">{skill.name}</span>
                              <Badge className="bg-green-500">{skill.growth}</Badge>
                            </div>
                            <span className="text-sm">{skill.level}/10</span>
                          </div>
                          <div className="h-2 bg-card rounded-full">
                            <div
                              className="h-full bg-accent-purple rounded-full"
                              style={{ width: `${skill.level * 10}%` }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-lg">Emerging Skills</CardTitle>
                    <CardDescription>Technologies you're starting to learn</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex flex-wrap gap-2 mb-4">
                        {emergingSkills.map((skill) => (
                          <Badge key={skill} variant="outline" className="bg-card">
                            {skill}
                          </Badge>
                        ))}
                      </div>

                      <div className="p-4 bg-card rounded-lg">
                        <div className="flex items-center gap-3 mb-3">
                          <div className="w-10 h-10 rounded-full bg-accent-blue/20 flex items-center justify-center">
                            <Code className="h-5 w-5 text-accent-blue" />
                          </div>
                          <div>
                            <div className="font-medium">Skill Recommendations</div>
                            <div className="text-xs text-muted">Based on your current stack</div>
                          </div>
                        </div>
                        <ul className="space-y-2 text-sm">
                          <li className="flex items-center gap-2">
                            <div className="w-1 h-1 rounded-full bg-accent-purple" />
                            <span>Consider learning GraphQL to complement your React skills</span>
                          </li>
                          <li className="flex items-center gap-2">
                            <div className="w-1 h-1 rounded-full bg-accent-purple" />
                            <span>Docker would enhance your Node.js backend development</span>
                          </li>
                          <li className="flex items-center gap-2">
                            <div className="w-1 h-1 rounded-full bg-accent-purple" />
                            <span>AWS skills are in high demand for full-stack developers</span>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg">Skill Distribution</CardTitle>
                  <CardDescription>Breakdown of your technology expertise</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="p-4 bg-card rounded-lg">
                      <div className="text-lg font-medium mb-2">Frontend</div>
                      <div className="text-3xl font-bold mb-1">65%</div>
                      <div className="flex flex-wrap gap-2">
                        <Badge variant="outline">React</Badge>
                        <Badge variant="outline">Next.js</Badge>
                        <Badge variant="outline">Tailwind CSS</Badge>
                      </div>
                    </div>
                    <div className="p-4 bg-card rounded-lg">
                      <div className="text-lg font-medium mb-2">Backend</div>
                      <div className="text-3xl font-bold mb-1">45%</div>
                      <div className="flex flex-wrap gap-2">
                        <Badge variant="outline">Node.js</Badge>
                        <Badge variant="outline">Express</Badge>
                        <Badge variant="outline">MongoDB</Badge>
                      </div>
                    </div>
                    <div className="p-4 bg-card rounded-lg">
                      <div className="text-lg font-medium mb-2">DevOps</div>
                      <div className="text-3xl font-bold mb-1">25%</div>
                      <div className="flex flex-wrap gap-2">
                        <Badge variant="outline">Git</Badge>
                        <Badge variant="outline">Docker</Badge>
                        <Badge variant="outline">AWS</Badge>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="growth">
            <div className="space-y-6">
              <div className="h-[300px]">
                <ChartContainer
                  config={{
                    value: {
                      label: "Skill Growth",
                      color: "hsl(var(--accent-purple))",
                    },
                  }}
                >
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={skillGrowthData}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} />
                      <XAxis dataKey="month" />
                      <YAxis />
                      <ChartTooltip content={<ChartTooltipContent />} />
                      <Line
                        type="monotone"
                        dataKey="value"
                        stroke="hsl(var(--accent-purple))"
                        strokeWidth={2}
                        dot={{ r: 4 }}
                        activeDot={{ r: 6 }}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </ChartContainer>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-lg">Fastest Growing Skills</CardTitle>
                    <CardDescription>Skills with the highest growth rate</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between p-3 bg-card rounded-lg">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-accent-purple/20 flex items-center justify-center">
                            <span className="font-bold">1</span>
                          </div>
                          <span>TypeScript</span>
                        </div>
                        <Badge className="bg-green-500">+25%</Badge>
                      </div>
                      <div className="flex items-center justify-between p-3 bg-card rounded-lg">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-accent-purple/20 flex items-center justify-center">
                            <span className="font-bold">2</span>
                          </div>
                          <span>Next.js</span>
                        </div>
                        <Badge className="bg-green-500">+30%</Badge>
                      </div>
                      <div className="flex items-center justify-between p-3 bg-card rounded-lg">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-accent-purple/20 flex items-center justify-center">
                            <span className="font-bold">3</span>
                          </div>
                          <span>Tailwind CSS</span>
                        </div>
                        <Badge className="bg-green-500">+20%</Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-lg">Growth Insights</CardTitle>
                    <CardDescription>Analysis of your skill development</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="p-4 bg-card rounded-lg">
                        <div className="font-medium mb-2">Overall Growth</div>
                        <div className="text-3xl font-bold mb-1">+18%</div>
                        <div className="text-sm text-muted">Compared to last year</div>
                      </div>
                      <div className="p-4 bg-card rounded-lg">
                        <div className="font-medium mb-2">Key Insights</div>
                        <ul className="space-y-2 text-sm">
                          <li className="flex items-center gap-2">
                            <div className="w-1 h-1 rounded-full bg-accent-purple" />
                            <span>Your TypeScript skills have grown significantly</span>
                          </li>
                          <li className="flex items-center gap-2">
                            <div className="w-1 h-1 rounded-full bg-accent-purple" />
                            <span>Frontend skills are growing faster than backend</span>
                          </li>
                          <li className="flex items-center gap-2">
                            <div className="w-1 h-1 rounded-full bg-accent-purple" />
                            <span>Consider focusing more on DevOps skills</span>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  )
}
