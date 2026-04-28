"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Progress } from "@/components/ui/progress"
import { AlertTriangle, TrendingDown, Clock, DollarSign, Users, BookOpen, ExternalLink } from "lucide-react"
import type { Node } from "@/lib/types"

interface FailureTimelineProps {
  nodes: Node[]
}

interface FailureCase {
  id: string
  name: string
  category: "startup" | "product" | "technology" | "platform"
  description: string
  founded: string
  failed: string
  duration: number // in months
  peakValuation?: number
  totalFunding?: number
  employees?: number
  technologies: string[]
  failureReasons: string[]
  lessonsLearned: string[]
  timeline: TimelineEvent[]
  impact: "low" | "medium" | "high"
  logo?: string
  website?: string
}

interface TimelineEvent {
  date: string
  title: string
  description: string
  type: "milestone" | "warning" | "crisis" | "closure"
  impact: "positive" | "neutral" | "negative"
}

export function FailureTimeline({ nodes }: FailureTimelineProps) {
  const [isLoading, setIsLoading] = useState(true)
  const [failures, setFailures] = useState<FailureCase[]>([])
  const [filteredFailures, setFilteredFailures] = useState<FailureCase[]>([])
  const [selectedCategory, setSelectedCategory] = useState<string>("all")
  const [selectedTech, setSelectedTech] = useState<string>("all")
  const [selectedFailure, setSelectedFailure] = useState<FailureCase | null>(null)
  const [activeTab, setActiveTab] = useState("timeline")

  // Generate mock failure data
  useEffect(() => {
    const techNodes = nodes.filter(
      (node) => node.type === "tech" || node.type === "language" || node.type === "framework" || node.type === "tool",
    )

    const failureCases: FailureCase[] = [
      {
        id: "theranos",
        name: "Theranos",
        category: "startup",
        description:
          "Blood testing company that claimed to revolutionize medical diagnostics with proprietary technology.",
        founded: "2003",
        failed: "2018",
        duration: 180,
        peakValuation: 9000000000,
        totalFunding: 945000000,
        employees: 800,
        technologies: ["Proprietary Hardware", "Medical Devices", "Software"],
        failureReasons: [
          "Fraudulent claims about technology capabilities",
          "Lack of scientific validation",
          "Regulatory violations",
          "Misleading investors and patients",
          "Poor corporate governance",
        ],
        lessonsLearned: [
          "Importance of scientific validation in healthcare",
          "Need for regulatory compliance",
          "Transparency with investors and stakeholders",
          "Proper board oversight and governance",
          "Ethical responsibility in healthcare innovation",
        ],
        timeline: [
          {
            date: "2003",
            title: "Company Founded",
            description: "Elizabeth Holmes founded Theranos with the vision of revolutionizing blood testing.",
            type: "milestone",
            impact: "positive",
          },
          {
            date: "2013",
            title: "Major Funding Round",
            description: "Raised significant funding, reaching unicorn status.",
            type: "milestone",
            impact: "positive",
          },
          {
            date: "2015",
            title: "WSJ Investigation",
            description: "Wall Street Journal published exposé questioning the technology.",
            type: "warning",
            impact: "negative",
          },
          {
            date: "2016",
            title: "Regulatory Sanctions",
            description: "CMS banned Holmes from owning or operating a lab for two years.",
            type: "crisis",
            impact: "negative",
          },
          {
            date: "2018",
            title: "Company Dissolved",
            description: "Theranos officially shut down operations.",
            type: "closure",
            impact: "negative",
          },
        ],
        impact: "high",
        logo: "/placeholder.svg?height=60&width=60",
      },
      {
        id: "quibi",
        name: "Quibi",
        category: "platform",
        description: "Short-form video streaming platform designed for mobile viewing.",
        founded: "2018",
        failed: "2020",
        duration: 24,
        peakValuation: 1750000000,
        totalFunding: 1750000000,
        employees: 200,
        technologies: ["React Native", "Node.js", "AWS", "Video Streaming", "Mobile Apps"],
        failureReasons: [
          "Poor market timing (launched during COVID-19)",
          "Misunderstanding of target audience",
          "High content costs with low user engagement",
          "Competition from established platforms",
          "Lack of social features and sharing capabilities",
        ],
        lessonsLearned: [
          "Market timing is crucial for new platforms",
          "Understanding user behavior and preferences",
          "Importance of social features in content platforms",
          "Cost structure must align with user engagement",
          "Adaptability during unexpected market changes",
        ],
        timeline: [
          {
            date: "2018",
            title: "Company Founded",
            description: "Jeffrey Katzenberg and Meg Whitman founded Quibi.",
            type: "milestone",
            impact: "positive",
          },
          {
            date: "2019",
            title: "Major Funding",
            description: "Raised $1.75B from major investors and studios.",
            type: "milestone",
            impact: "positive",
          },
          {
            date: "2020-04",
            title: "Platform Launch",
            description: "Launched during COVID-19 pandemic with mobile-first approach.",
            type: "milestone",
            impact: "neutral",
          },
          {
            date: "2020-07",
            title: "Low User Retention",
            description: "Reports showed poor user retention and engagement metrics.",
            type: "warning",
            impact: "negative",
          },
          {
            date: "2020-10",
            title: "Shutdown Announced",
            description: "Company announced it would shut down operations.",
            type: "closure",
            impact: "negative",
          },
        ],
        impact: "medium",
        logo: "/placeholder.svg?height=60&width=60",
      },
      {
        id: "google-plus",
        name: "Google+",
        category: "product",
        description: "Google's attempt to create a social networking platform to compete with Facebook.",
        founded: "2011",
        failed: "2019",
        duration: 96,
        technologies: ["Java", "JavaScript", "Google Infrastructure", "Android", "Web Technologies"],
        failureReasons: [
          "Late entry into established social media market",
          "Forced integration with other Google services",
          "Privacy and data security issues",
          "Lack of compelling unique features",
          "Poor user adoption and engagement",
        ],
        lessonsLearned: [
          "First-mover advantage in social networks",
          "Forced adoption strategies can backfire",
          "Privacy and security are critical for social platforms",
          "Need for clear value proposition",
          "Network effects are difficult to overcome",
        ],
        timeline: [
          {
            date: "2011",
            title: "Google+ Launched",
            description: "Google launched its social networking platform.",
            type: "milestone",
            impact: "positive",
          },
          {
            date: "2013",
            title: "Integration with YouTube",
            description: "Forced Google+ integration with YouTube comments.",
            type: "warning",
            impact: "negative",
          },
          {
            date: "2015",
            title: "Restructuring",
            description: "Google restructured Google+ and removed forced integrations.",
            type: "crisis",
            impact: "negative",
          },
          {
            date: "2018",
            title: "Data Breach Revealed",
            description: "Security vulnerability exposed user data.",
            type: "crisis",
            impact: "negative",
          },
          {
            date: "2019",
            title: "Service Discontinued",
            description: "Google+ was officially shut down for consumers.",
            type: "closure",
            impact: "negative",
          },
        ],
        impact: "medium",
        logo: "/placeholder.svg?height=60&width=60",
      },
      {
        id: "vine",
        name: "Vine",
        category: "platform",
        description: "Short-form video hosting service where users could share six-second-long looping video clips.",
        founded: "2012",
        failed: "2017",
        duration: 60,
        technologies: ["iOS", "Android", "Ruby on Rails", "Video Processing", "Mobile APIs"],
        failureReasons: [
          "Failure to monetize effectively",
          "Competition from Instagram and Snapchat",
          "Lack of creator monetization tools",
          "Technical limitations and slow feature development",
          "Loss of key content creators to other platforms",
        ],
        lessonsLearned: [
          "Creator economy requires proper monetization tools",
          "Platform differentiation is crucial in competitive markets",
          "Technical innovation must keep pace with user needs",
          "Retaining top creators is essential for platform success",
          "Revenue models must be established early",
        ],
        timeline: [
          {
            date: "2012",
            title: "Vine Founded",
            description: "Dom Hofmann, Rus Yusupov, and Colin Kroll founded Vine.",
            type: "milestone",
            impact: "positive",
          },
          {
            date: "2012-10",
            title: "Twitter Acquisition",
            description: "Twitter acquired Vine before its public launch.",
            type: "milestone",
            impact: "positive",
          },
          {
            date: "2013",
            title: "Public Launch",
            description: "Vine launched publicly and gained rapid popularity.",
            type: "milestone",
            impact: "positive",
          },
          {
            date: "2016",
            title: "Creator Exodus",
            description: "Top creators began leaving for other platforms with better monetization.",
            type: "warning",
            impact: "negative",
          },
          {
            date: "2017",
            title: "Service Discontinued",
            description: "Twitter announced Vine would be discontinued.",
            type: "closure",
            impact: "negative",
          },
        ],
        impact: "medium",
        logo: "/placeholder.svg?height=60&width=60",
      },
      {
        id: "segway",
        name: "Segway PT",
        category: "product",
        description: "Self-balancing personal transporter that was predicted to revolutionize transportation.",
        founded: "1999",
        failed: "2020",
        duration: 252,
        technologies: ["Embedded Systems", "Gyroscopic Technology", "Electric Motors", "Battery Technology"],
        failureReasons: [
          "High price point limiting mass adoption",
          "Safety concerns and regulatory restrictions",
          "Limited practical use cases",
          "Overhyped marketing promises",
          "Competition from cheaper alternatives",
        ],
        lessonsLearned: [
          "Price accessibility is crucial for mass market products",
          "Safety and regulatory approval needed before launch",
          "Marketing hype must align with practical utility",
          "Market education takes time and resources",
          "Product-market fit is essential for success",
        ],
        timeline: [
          {
            date: "1999",
            title: "Development Begins",
            description: "Dean Kamen began developing the Segway technology.",
            type: "milestone",
            impact: "positive",
          },
          {
            date: "2001",
            title: "Product Unveiled",
            description: "Segway PT was unveiled with massive media attention.",
            type: "milestone",
            impact: "positive",
          },
          {
            date: "2006",
            title: "Ownership Change",
            description: "Company sold to British entrepreneur Jimi Heselden.",
            type: "warning",
            impact: "neutral",
          },
          {
            date: "2015",
            title: "Acquired by Ninebot",
            description: "Chinese company Ninebot acquired Segway Inc.",
            type: "crisis",
            impact: "negative",
          },
          {
            date: "2020",
            title: "Production Ended",
            description: "Production of the original Segway PT ended.",
            type: "closure",
            impact: "negative",
          },
        ],
        impact: "low",
        logo: "/placeholder.svg?height=60&width=60",
      },
    ]

    // Add more technology-specific failures based on available nodes
    techNodes.forEach((node) => {
      if (Math.random() > 0.7) {
        // 30% chance to generate a failure case for each tech
        const failureCase: FailureCase = {
          id: `failure-${node.id}`,
          name: `${node.label} Startup Failure`,
          category: "startup",
          description: `A startup that attempted to build innovative solutions using ${node.label} but failed to achieve market success.`,
          founded: (2015 + Math.floor(Math.random() * 8)).toString(),
          failed: (2018 + Math.floor(Math.random() * 5)).toString(),
          duration: 12 + Math.floor(Math.random() * 48),
          peakValuation: Math.floor(Math.random() * 100000000) + 5000000,
          totalFunding: Math.floor(Math.random() * 50000000) + 1000000,
          employees: Math.floor(Math.random() * 200) + 10,
          technologies: [node.label, "AWS", "Docker"],
          failureReasons: [
            "Poor product-market fit",
            "Insufficient funding runway",
            "Strong competition from established players",
            "Technical challenges with scaling",
            "Team and leadership issues",
          ],
          lessonsLearned: [
            "Validate market demand before building",
            "Ensure sufficient funding for development cycles",
            "Understand competitive landscape",
            "Plan for technical scalability early",
            "Build strong team and culture",
          ],
          timeline: [
            {
              date: (2015 + Math.floor(Math.random() * 8)).toString(),
              title: "Company Founded",
              description: `Founded with vision to innovate using ${node.label}.`,
              type: "milestone",
              impact: "positive",
            },
            {
              date: (2017 + Math.floor(Math.random() * 3)).toString(),
              title: "Product Launch",
              description: "Launched initial product to market.",
              type: "milestone",
              impact: "positive",
            },
            {
              date: (2018 + Math.floor(Math.random() * 3)).toString(),
              title: "Growth Challenges",
              description: "Faced challenges with user acquisition and retention.",
              type: "warning",
              impact: "negative",
            },
            {
              date: (2019 + Math.floor(Math.random() * 3)).toString(),
              title: "Funding Issues",
              description: "Unable to secure additional funding rounds.",
              type: "crisis",
              impact: "negative",
            },
            {
              date: (2020 + Math.floor(Math.random() * 3)).toString(),
              title: "Operations Ceased",
              description: "Company shut down operations.",
              type: "closure",
              impact: "negative",
            },
          ],
          impact: "low",
          logo: "/placeholder.svg?height=60&width=60",
        }

        failureCases.push(failureCase)
      }
    })

    setFailures(failureCases)
    setFilteredFailures(failureCases)
    setIsLoading(false)
  }, [nodes])

  // Filter failures based on selected criteria
  useEffect(() => {
    let filtered = [...failures]

    if (selectedCategory !== "all") {
      filtered = filtered.filter((failure) => failure.category === selectedCategory)
    }

    if (selectedTech !== "all") {
      filtered = filtered.filter((failure) =>
        failure.technologies.some((tech) => tech.toLowerCase().includes(selectedTech.toLowerCase())),
      )
    }

    setFilteredFailures(filtered)
  }, [failures, selectedCategory, selectedTech])

  // Get unique technologies
  const allTechnologies = Array.from(new Set(failures.flatMap((f) => f.technologies))).sort()

  // Format currency
  const formatCurrency = (amount: number) => {
    if (amount >= 1000000000) {
      return `$${(amount / 1000000000).toFixed(1)}B`
    } else if (amount >= 1000000) {
      return `$${(amount / 1000000).toFixed(1)}M`
    } else if (amount >= 1000) {
      return `$${(amount / 1000).toFixed(1)}K`
    }
    return `$${amount}`
  }

  // Get impact color
  const getImpactColor = (impact: string) => {
    switch (impact) {
      case "high":
        return "text-red-500 border-red-500"
      case "medium":
        return "text-yellow-500 border-yellow-500"
      case "low":
        return "text-green-500 border-green-500"
      default:
        return "text-gray-500 border-gray-500"
    }
  }

  // Get timeline event color
  const getTimelineEventColor = (type: string, impact: string) => {
    if (type === "closure") return "bg-red-500"
    if (type === "crisis") return "bg-orange-500"
    if (type === "warning") return "bg-yellow-500"
    if (impact === "positive") return "bg-green-500"
    return "bg-gray-500"
  }

  return (
    <Card className="w-full border-primary/10 bg-gradient-to-b from-background to-background/50 shadow-glow-sm">
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <AlertTriangle className="h-5 w-5 text-primary" />
            <CardTitle className="text-lg">Tech Failure Timeline</CardTitle>
          </div>
          <div className="flex items-center gap-2">
            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger className="w-[150px]">
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                <SelectItem value="startup">Startups</SelectItem>
                <SelectItem value="product">Products</SelectItem>
                <SelectItem value="technology">Technologies</SelectItem>
                <SelectItem value="platform">Platforms</SelectItem>
              </SelectContent>
            </Select>

            <Select value={selectedTech} onValueChange={setSelectedTech}>
              <SelectTrigger className="w-[150px]">
                <SelectValue placeholder="Technology" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Technologies</SelectItem>
                {allTechnologies.map((tech) => (
                  <SelectItem key={tech} value={tech}>
                    {tech}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
        <CardDescription>Learn from notable failures in the technology industry</CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="timeline" className="w-full" onValueChange={setActiveTab}>
          <TabsList className="mb-6">
            <TabsTrigger value="timeline" className="flex items-center gap-1">
              <Clock className="h-4 w-4" />
              <span>Timeline</span>
            </TabsTrigger>
            <TabsTrigger value="analysis" className="flex items-center gap-1">
              <TrendingDown className="h-4 w-4" />
              <span>Analysis</span>
            </TabsTrigger>
            <TabsTrigger value="lessons" className="flex items-center gap-1">
              <BookOpen className="h-4 w-4" />
              <span>Lessons</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="timeline" className="space-y-6">
            {selectedFailure ? (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
                <div className="flex items-center justify-between">
                  <h2 className="text-2xl font-bold">{selectedFailure.name}</h2>
                  <Button variant="outline" onClick={() => setSelectedFailure(null)}>
                    Back to List
                  </Button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <Card className="p-4 text-center">
                    <div className="text-lg font-bold text-blue-500">{selectedFailure.duration}</div>
                    <div className="text-sm text-muted-foreground">Months Active</div>
                  </Card>
                  {selectedFailure.peakValuation && (
                    <Card className="p-4 text-center">
                      <div className="text-lg font-bold text-purple-500">
                        {formatCurrency(selectedFailure.peakValuation)}
                      </div>
                      <div className="text-sm text-muted-foreground">Peak Valuation</div>
                    </Card>
                  )}
                  {selectedFailure.totalFunding && (
                    <Card className="p-4 text-center">
                      <div className="text-lg font-bold text-green-500">
                        {formatCurrency(selectedFailure.totalFunding)}
                      </div>
                      <div className="text-sm text-muted-foreground">Total Funding</div>
                    </Card>
                  )}
                  {selectedFailure.employees && (
                    <Card className="p-4 text-center">
                      <div className="text-lg font-bold text-amber-500">{selectedFailure.employees}</div>
                      <div className="text-sm text-muted-foreground">Peak Employees</div>
                    </Card>
                  )}
                </div>

                <Card className="p-6">
                  <h3 className="font-semibold mb-4">Timeline of Events</h3>
                  <div className="relative">
                    <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-muted"></div>
                    <div className="space-y-6">
                      {selectedFailure.timeline.map((event, index) => (
                        <div key={index} className="flex items-start gap-4">
                          <div
                            className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${getTimelineEventColor(event.type, event.impact)}`}
                          >
                            <span className="text-white text-xs font-bold">{index + 1}</span>
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <h4 className="font-medium">{event.title}</h4>
                              <Badge variant="outline" className="text-xs">
                                {event.date}
                              </Badge>
                              <Badge
                                variant={
                                  event.impact === "positive"
                                    ? "default"
                                    : event.impact === "negative"
                                      ? "destructive"
                                      : "secondary"
                                }
                                className="text-xs"
                              >
                                {event.type}
                              </Badge>
                            </div>
                            <p className="text-sm text-muted-foreground">{event.description}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </Card>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Card className="p-4">
                    <h3 className="font-semibold mb-4">Technologies Used</h3>
                    <div className="flex flex-wrap gap-2">
                      {selectedFailure.technologies.map((tech) => (
                        <Badge key={tech} variant="outline">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </Card>

                  <Card className="p-4">
                    <h3 className="font-semibold mb-4">Impact Level</h3>
                    <Badge variant="outline" className={`${getImpactColor(selectedFailure.impact)} text-lg p-2`}>
                      {selectedFailure.impact.toUpperCase()}
                    </Badge>
                  </Card>
                </div>
              </motion.div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredFailures.map((failure) => (
                  <motion.div
                    key={failure.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <Card
                      className="overflow-hidden hover:shadow-md transition-shadow cursor-pointer h-full"
                      onClick={() => setSelectedFailure(failure)}
                    >
                      <div className="p-4 space-y-3 h-full flex flex-col">
                        <div className="flex items-center gap-3">
                          <div className="h-12 w-12 rounded-md bg-muted flex items-center justify-center overflow-hidden">
                            <img
                              src={failure.logo || "/placeholder.svg"}
                              alt={failure.name}
                              className="h-full w-full object-cover"
                            />
                          </div>
                          <div className="flex-1">
                            <h3 className="font-semibold">{failure.name}</h3>
                            <div className="flex items-center gap-2 text-xs text-muted-foreground">
                              <span>
                                {failure.founded} - {failure.failed}
                              </span>
                              <Badge variant="outline" className="text-xs">
                                {failure.category}
                              </Badge>
                            </div>
                          </div>
                        </div>

                        <p className="text-sm text-muted-foreground flex-grow">{failure.description}</p>

                        <div className="grid grid-cols-2 gap-2 text-xs">
                          <div className="flex items-center gap-1">
                            <Clock className="h-3 w-3 text-blue-500" />
                            <span>{failure.duration} months</span>
                          </div>
                          {failure.peakValuation && (
                            <div className="flex items-center gap-1">
                              <DollarSign className="h-3 w-3 text-green-500" />
                              <span>{formatCurrency(failure.peakValuation)}</span>
                            </div>
                          )}
                          {failure.employees && (
                            <div className="flex items-center gap-1">
                              <Users className="h-3 w-3 text-purple-500" />
                              <span>{failure.employees} employees</span>
                            </div>
                          )}
                          <div className="flex items-center gap-1">
                            <AlertTriangle className="h-3 w-3 text-amber-500" />
                            <Badge variant="outline" className={`${getImpactColor(failure.impact)} text-xs`}>
                              {failure.impact}
                            </Badge>
                          </div>
                        </div>

                        <div className="flex flex-wrap gap-1">
                          {failure.technologies.slice(0, 3).map((tech) => (
                            <Badge key={tech} variant="secondary" className="text-xs">
                              {tech}
                            </Badge>
                          ))}
                          {failure.technologies.length > 3 && (
                            <Badge variant="secondary" className="text-xs">
                              +{failure.technologies.length - 3}
                            </Badge>
                          )}
                        </div>
                      </div>
                    </Card>
                  </motion.div>
                ))}
              </div>
            )}
          </TabsContent>

          <TabsContent value="analysis" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <Card className="p-4 text-center">
                <div className="text-2xl font-bold text-red-500">{filteredFailures.length}</div>
                <div className="text-sm text-muted-foreground">Total Failures</div>
              </Card>
              <Card className="p-4 text-center">
                <div className="text-2xl font-bold text-blue-500">
                  {Math.round(filteredFailures.reduce((acc, f) => acc + f.duration, 0) / filteredFailures.length)}
                </div>
                <div className="text-sm text-muted-foreground">Avg Duration (months)</div>
              </Card>
              <Card className="p-4 text-center">
                <div className="text-2xl font-bold text-green-500">
                  {formatCurrency(
                    filteredFailures.filter((f) => f.totalFunding).reduce((acc, f) => acc + (f.totalFunding || 0), 0),
                  )}
                </div>
                <div className="text-sm text-muted-foreground">Total Funding Lost</div>
              </Card>
              <Card className="p-4 text-center">
                <div className="text-2xl font-bold text-purple-500">
                  {filteredFailures.filter((f) => f.impact === "high").length}
                </div>
                <div className="text-sm text-muted-foreground">High Impact Failures</div>
              </Card>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="p-4">
                <h3 className="font-semibold mb-4">Failure Reasons Analysis</h3>
                <div className="space-y-2">
                  {(() => {
                    const reasonCounts: Record<string, number> = {}
                    filteredFailures.forEach((failure) => {
                      failure.failureReasons.forEach((reason) => {
                        reasonCounts[reason] = (reasonCounts[reason] || 0) + 1
                      })
                    })

                    return Object.entries(reasonCounts)
                      .sort(([, a], [, b]) => b - a)
                      .slice(0, 8)
                      .map(([reason, count]) => {
                        const percentage = (count / filteredFailures.length) * 100
                        return (
                          <div key={reason} className="space-y-1">
                            <div className="flex justify-between text-sm">
                              <span>{reason}</span>
                              <span>{count} cases</span>
                            </div>
                            <Progress value={percentage} className="h-2" />
                          </div>
                        )
                      })
                  })()}
                </div>
              </Card>

              <Card className="p-4">
                <h3 className="font-semibold mb-4">Failures by Category</h3>
                <div className="space-y-2">
                  {["startup", "product", "technology", "platform"].map((category) => {
                    const count = filteredFailures.filter((f) => f.category === category).length
                    const percentage = (count / filteredFailures.length) * 100
                    return (
                      <div key={category} className="space-y-1">
                        <div className="flex justify-between text-sm">
                          <span className="capitalize">{category}</span>
                          <span>{count} cases</span>
                        </div>
                        <Progress value={percentage} className="h-2" />
                      </div>
                    )
                  })}
                </div>
              </Card>

              <Card className="p-4">
                <h3 className="font-semibold mb-4">Technology Involvement</h3>
                <div className="space-y-2">
                  {(() => {
                    const techCounts: Record<string, number> = {}
                    filteredFailures.forEach((failure) => {
                      failure.technologies.forEach((tech) => {
                        techCounts[tech] = (techCounts[tech] || 0) + 1
                      })
                    })

                    return Object.entries(techCounts)
                      .sort(([, a], [, b]) => b - a)
                      .slice(0, 8)
                      .map(([tech, count]) => {
                        const percentage = (count / filteredFailures.length) * 100
                        return (
                          <div key={tech} className="space-y-1">
                            <div className="flex justify-between text-sm">
                              <span>{tech}</span>
                              <span>{count} failures</span>
                            </div>
                            <Progress value={percentage} className="h-2" />
                          </div>
                        )
                      })
                  })()}
                </div>
              </Card>

              <Card className="p-4">
                <h3 className="font-semibold mb-4">Impact Distribution</h3>
                <div className="space-y-2">
                  {["high", "medium", "low"].map((impact) => {
                    const count = filteredFailures.filter((f) => f.impact === impact).length
                    const percentage = (count / filteredFailures.length) * 100
                    return (
                      <div key={impact} className="space-y-1">
                        <div className="flex justify-between text-sm">
                          <span className="capitalize">{impact} Impact</span>
                          <span>{count} cases</span>
                        </div>
                        <Progress value={percentage} className="h-2" />
                      </div>
                    )
                  })}
                </div>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="lessons" className="space-y-6">
            <Card className="p-6">
              <h3 className="font-semibold mb-4">Key Lessons Learned</h3>
              <div className="space-y-4">
                {(() => {
                  const lessonCounts: Record<string, number> = {}
                  filteredFailures.forEach((failure) => {
                    failure.lessonsLearned.forEach((lesson) => {
                      lessonCounts[lesson] = (lessonCounts[lesson] || 0) + 1
                    })
                  })

                  return Object.entries(lessonCounts)
                    .sort(([, a], [, b]) => b - a)
                    .slice(0, 10)
                    .map(([lesson, count], index) => (
                      <div key={lesson} className="flex items-start gap-3 p-3 rounded-md bg-muted/50">
                        <div className="w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xs font-bold shrink-0">
                          {index + 1}
                        </div>
                        <div className="flex-1">
                          <p className="text-sm">{lesson}</p>
                          <p className="text-xs text-muted-foreground mt-1">
                            Observed in {count} failure case{count > 1 ? "s" : ""}
                          </p>
                        </div>
                      </div>
                    ))
                })()}
              </div>
            </Card>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="p-4">
                <h3 className="font-semibold mb-4">Prevention Strategies</h3>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-start gap-2">
                    <span className="text-green-500">•</span>
                    <span>Validate market demand before significant investment</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-500">•</span>
                    <span>Maintain transparent communication with stakeholders</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-500">•</span>
                    <span>Plan for adequate funding runway and cash flow</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-500">•</span>
                    <span>Build strong technical foundations and scalability</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-500">•</span>
                    <span>Establish proper governance and oversight</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-500">•</span>
                    <span>Monitor competitive landscape and adapt quickly</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-500">•</span>
                    <span>Focus on user experience and retention</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-500">•</span>
                    <span>Ensure regulatory compliance from the start</span>
                  </li>
                </ul>
              </Card>

              <Card className="p-4">
                <h3 className="font-semibold mb-4">Warning Signs</h3>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-start gap-2">
                    <span className="text-red-500">•</span>
                    <span>Declining user engagement and retention metrics</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-500">•</span>
                    <span>Difficulty raising additional funding rounds</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-500">•</span>
                    <span>Key team members or executives leaving</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-500">•</span>
                    <span>Regulatory investigations or compliance issues</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-500">•</span>
                    <span>Negative media coverage or public perception</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-500">•</span>
                    <span>Technical debt and scalability problems</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-500">•</span>
                    <span>Lack of clear revenue model or path to profitability</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-500">•</span>
                    <span>Strong competitive pressure and market saturation</span>
                  </li>
                </ul>
              </Card>
            </div>

            <Card className="p-4">
              <h3 className="font-semibold mb-4">Resources for Further Learning</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <h4 className="font-medium text-sm">Books</h4>
                  <ul className="text-sm space-y-1">
                    <li className="flex items-center gap-2">
                      <ExternalLink className="h-3 w-3" />
                      <span>"The Lean Startup" by Eric Ries</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <ExternalLink className="h-3 w-3" />
                      <span>"Blitzscaling" by Reid Hoffman</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <ExternalLink className="h-3 w-3" />
                      <span>"The Hard Thing About Hard Things" by Ben Horowitz</span>
                    </li>
                  </ul>
                </div>
                <div className="space-y-2">
                  <h4 className="font-medium text-sm">Case Studies</h4>
                  <ul className="text-sm space-y-1">
                    <li className="flex items-center gap-2">
                      <ExternalLink className="h-3 w-3" />
                      <span>Harvard Business School Case Studies</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <ExternalLink className="h-3 w-3" />
                      <span>CB Insights Failure Reports</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <ExternalLink className="h-3 w-3" />
                      <span>Autopsy.io Startup Failure Stories</span>
                    </li>
                  </ul>
                </div>
              </div>
            </Card>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  )
}
