"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Skeleton } from "@/components/ui/skeleton"
import { Search, Building, TrendingUp, Globe, DollarSign, Users, Calendar, ExternalLink } from "lucide-react"
import type { Node } from "@/lib/types"

interface StartupExplorerProps {
  nodes: Node[]
}

interface Startup {
  id: string
  name: string
  description: string
  founded: string
  location: string
  funding: number
  employees: number
  stage: "Seed" | "Series A" | "Series B" | "Series C" | "Series D" | "IPO" | "Acquired"
  website: string
  logo?: string
  techStack: string[]
  industry: string[]
}

export function StartupExplorer({ nodes }: StartupExplorerProps) {
  const [isLoading, setIsLoading] = useState(true)
  const [startups, setStartups] = useState<Startup[]>([])
  const [filteredStartups, setFilteredStartups] = useState<Startup[]>([])
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedTech, setSelectedTech] = useState<string>("")
  const [selectedIndustry, setSelectedIndustry] = useState<string>("")
  const [selectedStage, setSelectedStage] = useState<string>("")
  const [activeTab, setActiveTab] = useState("trending")

  // Generate mock startup data based on nodes
  useEffect(() => {
    if (!nodes || nodes.length === 0) return

    // Get tech nodes for tech stacks
    const techNodes = nodes.filter(
      (node) => node.type === "tech" || node.type === "framework" || node.type === "language" || node.type === "tool",
    )

    // Define industries
    const industries = [
      "FinTech",
      "HealthTech",
      "EdTech",
      "E-commerce",
      "AI/ML",
      "Cybersecurity",
      "DevTools",
      "Gaming",
      "Blockchain",
      "SaaS",
    ]

    // Define funding stages
    const stages: Array<Startup["stage"]> = ["Seed", "Series A", "Series B", "Series C", "Series D", "IPO", "Acquired"]

    // Define locations
    const locations = [
      "San Francisco, CA",
      "New York, NY",
      "Austin, TX",
      "Boston, MA",
      "Seattle, WA",
      "London, UK",
      "Berlin, Germany",
      "Tel Aviv, Israel",
      "Bangalore, India",
      "Singapore",
    ]

    // Generate startups
    const generatedStartups: Startup[] = []

    // Generate 30 startups
    for (let i = 0; i < 30; i++) {
      // Random tech stack (3-6 technologies)
      const techStackSize = Math.floor(Math.random() * 4) + 3
      const techStack = techNodes
        .sort(() => 0.5 - Math.random())
        .slice(0, techStackSize)
        .map((node) => node.label)

      // Random industries (1-2)
      const industryCount = Math.floor(Math.random() * 2) + 1
      const selectedIndustries = industries.sort(() => 0.5 - Math.random()).slice(0, industryCount)

      // Random founding year (2010-2023)
      const foundedYear = 2010 + Math.floor(Math.random() * 14)

      // Random funding amount ($100K - $500M)
      const fundingBase = Math.pow(10, Math.floor(Math.random() * 4) + 5) // 10^5 to 10^8
      const funding = Math.round(fundingBase * (0.1 + Math.random() * 0.9))

      // Random employees (5-1000)
      const employeesBase = Math.pow(10, Math.floor(Math.random() * 3)) // 10^0 to 10^2
      const employees = Math.round(employeesBase * (0.5 + Math.random() * 9.5))

      // Random stage (weighted towards earlier stages)
      const stageIndex = Math.floor(Math.pow(Math.random(), 1.5) * stages.length)
      const stage = stages[stageIndex]

      // Generate startup name
      const prefixes = ["Tech", "Nova", "Quantum", "Pixel", "Nexus", "Flux", "Hyper", "Cyber", "Meta", "Omni"]
      const suffixes = ["Labs", "AI", "Systems", "Networks", "Solutions", "Tech", "X", "Works", "Logic", "Flow"]
      const name =
        prefixes[Math.floor(Math.random() * prefixes.length)] + suffixes[Math.floor(Math.random() * suffixes.length)]

      // Generate startup
      generatedStartups.push({
        id: `startup-${i}`,
        name,
        description: `${name} is a ${selectedIndustries.join(
          "/",
        )} startup that helps businesses ${Math.random() > 0.5 ? "optimize" : "revolutionize"} their ${
          Math.random() > 0.5 ? "operations" : "processes"
        } using cutting-edge technology.`,
        founded: foundedYear.toString(),
        location: locations[Math.floor(Math.random() * locations.length)],
        funding,
        employees,
        stage,
        website: `https://${name.toLowerCase()}.io`,
        logo: `/placeholder.svg?height=80&width=80`,
        techStack,
        industry: selectedIndustries,
      })
    }

    // Sort by funding (highest first)
    generatedStartups.sort((a, b) => b.funding - a.funding)

    setStartups(generatedStartups)
    setFilteredStartups(generatedStartups)
    setIsLoading(false)
  }, [nodes])

  // Filter startups based on search and filters
  useEffect(() => {
    if (startups.length === 0) return

    let filtered = [...startups]

    // Filter by tab
    if (activeTab === "trending") {
      filtered = filtered.slice(0, 10) // Top 10 by funding
    } else if (activeTab === "early") {
      filtered = filtered.filter((startup) => startup.stage === "Seed" || startup.stage === "Series A")
    } else if (activeTab === "established") {
      filtered = filtered.filter(
        (startup) =>
          startup.stage === "Series C" ||
          startup.stage === "Series D" ||
          startup.stage === "IPO" ||
          startup.stage === "Acquired",
      )
    }

    // Filter by search query
    if (searchQuery) {
      const query = searchQuery.toLowerCase()
      filtered = filtered.filter(
        (startup) =>
          startup.name.toLowerCase().includes(query) ||
          startup.description.toLowerCase().includes(query) ||
          startup.industry.some((ind) => ind.toLowerCase().includes(query)),
      )
    }

    // Filter by selected tech
    if (selectedTech) {
      filtered = filtered.filter((startup) => startup.techStack.includes(selectedTech))
    }

    // Filter by selected industry
    if (selectedIndustry) {
      filtered = filtered.filter((startup) => startup.industry.includes(selectedIndustry))
    }

    // Filter by selected stage
    if (selectedStage) {
      filtered = filtered.filter((startup) => startup.stage === selectedStage)
    }

    setFilteredStartups(filtered)
  }, [startups, searchQuery, selectedTech, selectedIndustry, selectedStage, activeTab])

  // Format funding amount
  const formatFunding = (amount: number) => {
    if (amount >= 1000000000) {
      return `$${(amount / 1000000000).toFixed(1)}B`
    } else if (amount >= 1000000) {
      return `$${(amount / 1000000).toFixed(1)}M`
    } else if (amount >= 1000) {
      return `$${(amount / 1000).toFixed(1)}K`
    } else {
      return `$${amount}`
    }
  }

  // Get all unique tech stacks
  const allTechStacks = Array.from(new Set(startups.flatMap((startup) => startup.techStack))).sort()

  // Get all unique industries
  const allIndustries = Array.from(new Set(startups.flatMap((startup) => startup.industry))).sort()

  // Get all stages
  const allStages: Array<Startup["stage"]> = ["Seed", "Series A", "Series B", "Series C", "Series D", "IPO", "Acquired"]

  return (
    <Card className="w-full border-primary/10 bg-gradient-to-b from-background to-background/50 shadow-glow-sm">
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Building className="h-5 w-5 text-primary" />
            <CardTitle className="text-lg">Startup Explorer</CardTitle>
          </div>
          <div className="flex items-center gap-2">
            <div className="relative">
              <Search className="absolute left-2 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search startups..."
                className="pl-8 w-[200px]"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>
        </div>
        <CardDescription>Discover startups using various technologies and their tech stacks</CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="trending" className="w-full" onValueChange={setActiveTab}>
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
            <TabsList>
              <TabsTrigger value="trending" className="flex items-center gap-1">
                <TrendingUp className="h-4 w-4" />
                <span>Top Funded</span>
              </TabsTrigger>
              <TabsTrigger value="early" className="flex items-center gap-1">
                <Calendar className="h-4 w-4" />
                <span>Early Stage</span>
              </TabsTrigger>
              <TabsTrigger value="established" className="flex items-center gap-1">
                <Building className="h-4 w-4" />
                <span>Established</span>
              </TabsTrigger>
              <TabsTrigger value="all" className="flex items-center gap-1">
                <Globe className="h-4 w-4" />
                <span>All Startups</span>
              </TabsTrigger>
            </TabsList>

            <div className="flex flex-wrap gap-2">
              <Select value={selectedTech} onValueChange={setSelectedTech}>
                <SelectTrigger className="w-[150px]">
                  <SelectValue placeholder="Tech Stack" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Technologies</SelectItem>
                  {allTechStacks.map((tech) => (
                    <SelectItem key={tech} value={tech}>
                      {tech}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select value={selectedIndustry} onValueChange={setSelectedIndustry}>
                <SelectTrigger className="w-[150px]">
                  <SelectValue placeholder="Industry" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Industries</SelectItem>
                  {allIndustries.map((industry) => (
                    <SelectItem key={industry} value={industry}>
                      {industry}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select value={selectedStage} onValueChange={setSelectedStage}>
                <SelectTrigger className="w-[150px]">
                  <SelectValue placeholder="Funding Stage" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Stages</SelectItem>
                  {allStages.map((stage) => (
                    <SelectItem key={stage} value={stage}>
                      {stage}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <TabsContent value="trending" className="mt-0">
            {isLoading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {Array.from({ length: 6 }).map((_, i) => (
                  <Card key={i} className="overflow-hidden">
                    <div className="p-4 space-y-3">
                      <div className="flex items-center gap-3">
                        <Skeleton className="h-12 w-12 rounded-md" />
                        <div>
                          <Skeleton className="h-5 w-32" />
                          <Skeleton className="h-4 w-24 mt-1" />
                        </div>
                      </div>
                      <Skeleton className="h-4 w-full" />
                      <Skeleton className="h-4 w-full" />
                      <div className="flex gap-2 mt-2">
                        <Skeleton className="h-6 w-16" />
                        <Skeleton className="h-6 w-16" />
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            ) : filteredStartups.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-12">
                <p className="text-muted-foreground">No startups match your filters</p>
                <Button
                  variant="outline"
                  className="mt-4"
                  onClick={() => {
                    setSearchQuery("")
                    setSelectedTech("")
                    setSelectedIndustry("")
                    setSelectedStage("")
                  }}
                >
                  Clear Filters
                </Button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredStartups.map((startup) => (
                  <motion.div
                    key={startup.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <Card className="overflow-hidden hover:shadow-md transition-shadow h-full">
                      <div className="p-4 space-y-3 h-full flex flex-col">
                        <div className="flex items-center gap-3">
                          <div className="h-12 w-12 rounded-md bg-muted flex items-center justify-center overflow-hidden">
                            <img
                              src={startup.logo || "/placeholder.svg"}
                              alt={startup.name}
                              className="h-full w-full object-cover"
                            />
                          </div>
                          <div>
                            <h3 className="font-semibold">{startup.name}</h3>
                            <div className="flex items-center gap-1 text-xs text-muted-foreground">
                              <Globe className="h-3 w-3" />
                              <span>{startup.location}</span>
                            </div>
                          </div>
                        </div>

                        <p className="text-sm text-muted-foreground flex-grow">{startup.description}</p>

                        <div className="grid grid-cols-2 gap-2 text-xs">
                          <div className="flex items-center gap-1">
                            <DollarSign className="h-3 w-3 text-green-500" />
                            <span>{formatFunding(startup.funding)}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Users className="h-3 w-3 text-blue-500" />
                            <span>{startup.employees} employees</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Calendar className="h-3 w-3 text-amber-500" />
                            <span>Founded {startup.founded}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <TrendingUp className="h-3 w-3 text-purple-500" />
                            <span>{startup.stage}</span>
                          </div>
                        </div>

                        <div className="space-y-2">
                          <div className="flex flex-wrap gap-1">
                            {startup.industry.map((ind) => (
                              <Badge key={ind} variant="secondary" className="text-xs">
                                {ind}
                              </Badge>
                            ))}
                          </div>

                          <div className="flex flex-wrap gap-1">
                            {startup.techStack.map((tech) => (
                              <Badge
                                key={tech}
                                variant="outline"
                                className={`text-xs ${selectedTech === tech ? "bg-primary/10" : ""}`}
                              >
                                {tech}
                              </Badge>
                            ))}
                          </div>
                        </div>

                        <div className="pt-2">
                          <Button variant="link" size="sm" className="p-0 h-auto">
                            <ExternalLink className="h-3 w-3 mr-1" />
                            Visit website
                          </Button>
                        </div>
                      </div>
                    </Card>
                  </motion.div>
                ))}
              </div>
            )}
          </TabsContent>

          <TabsContent value="early" className="mt-0">
            {/* Same content structure as trending tab */}
            {isLoading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {Array.from({ length: 6 }).map((_, i) => (
                  <Card key={i} className="overflow-hidden">
                    <div className="p-4 space-y-3">
                      <div className="flex items-center gap-3">
                        <Skeleton className="h-12 w-12 rounded-md" />
                        <div>
                          <Skeleton className="h-5 w-32" />
                          <Skeleton className="h-4 w-24 mt-1" />
                        </div>
                      </div>
                      <Skeleton className="h-4 w-full" />
                      <Skeleton className="h-4 w-full" />
                      <div className="flex gap-2 mt-2">
                        <Skeleton className="h-6 w-16" />
                        <Skeleton className="h-6 w-16" />
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            ) : filteredStartups.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-12">
                <p className="text-muted-foreground">No early-stage startups match your filters</p>
                <Button
                  variant="outline"
                  className="mt-4"
                  onClick={() => {
                    setSearchQuery("")
                    setSelectedTech("")
                    setSelectedIndustry("")
                    setSelectedStage("")
                  }}
                >
                  Clear Filters
                </Button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredStartups.map((startup) => (
                  <motion.div
                    key={startup.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <Card className="overflow-hidden hover:shadow-md transition-shadow h-full">
                      <div className="p-4 space-y-3 h-full flex flex-col">
                        <div className="flex items-center gap-3">
                          <div className="h-12 w-12 rounded-md bg-muted flex items-center justify-center overflow-hidden">
                            <img
                              src={startup.logo || "/placeholder.svg"}
                              alt={startup.name}
                              className="h-full w-full object-cover"
                            />
                          </div>
                          <div>
                            <h3 className="font-semibold">{startup.name}</h3>
                            <div className="flex items-center gap-1 text-xs text-muted-foreground">
                              <Globe className="h-3 w-3" />
                              <span>{startup.location}</span>
                            </div>
                          </div>
                        </div>

                        <p className="text-sm text-muted-foreground flex-grow">{startup.description}</p>

                        <div className="grid grid-cols-2 gap-2 text-xs">
                          <div className="flex items-center gap-1">
                            <DollarSign className="h-3 w-3 text-green-500" />
                            <span>{formatFunding(startup.funding)}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Users className="h-3 w-3 text-blue-500" />
                            <span>{startup.employees} employees</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Calendar className="h-3 w-3 text-amber-500" />
                            <span>Founded {startup.founded}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <TrendingUp className="h-3 w-3 text-purple-500" />
                            <span>{startup.stage}</span>
                          </div>
                        </div>

                        <div className="space-y-2">
                          <div className="flex flex-wrap gap-1">
                            {startup.industry.map((ind) => (
                              <Badge key={ind} variant="secondary" className="text-xs">
                                {ind}
                              </Badge>
                            ))}
                          </div>

                          <div className="flex flex-wrap gap-1">
                            {startup.techStack.map((tech) => (
                              <Badge
                                key={tech}
                                variant="outline"
                                className={`text-xs ${selectedTech === tech ? "bg-primary/10" : ""}`}
                              >
                                {tech}
                              </Badge>
                            ))}
                          </div>
                        </div>

                        <div className="pt-2">
                          <Button variant="link" size="sm" className="p-0 h-auto">
                            <ExternalLink className="h-3 w-3 mr-1" />
                            Visit website
                          </Button>
                        </div>
                      </div>
                    </Card>
                  </motion.div>
                ))}
              </div>
            )}
          </TabsContent>

          <TabsContent value="established" className="mt-0">
            {/* Same content structure as trending tab */}
            {isLoading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {Array.from({ length: 6 }).map((_, i) => (
                  <Card key={i} className="overflow-hidden">
                    <div className="p-4 space-y-3">
                      <div className="flex items-center gap-3">
                        <Skeleton className="h-12 w-12 rounded-md" />
                        <div>
                          <Skeleton className="h-5 w-32" />
                          <Skeleton className="h-4 w-24 mt-1" />
                        </div>
                      </div>
                      <Skeleton className="h-4 w-full" />
                      <Skeleton className="h-4 w-full" />
                      <div className="flex gap-2 mt-2">
                        <Skeleton className="h-6 w-16" />
                        <Skeleton className="h-6 w-16" />
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            ) : filteredStartups.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-12">
                <p className="text-muted-foreground">No established startups match your filters</p>
                <Button
                  variant="outline"
                  className="mt-4"
                  onClick={() => {
                    setSearchQuery("")
                    setSelectedTech("")
                    setSelectedIndustry("")
                    setSelectedStage("")
                  }}
                >
                  Clear Filters
                </Button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredStartups.map((startup) => (
                  <motion.div
                    key={startup.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <Card className="overflow-hidden hover:shadow-md transition-shadow h-full">
                      <div className="p-4 space-y-3 h-full flex flex-col">
                        <div className="flex items-center gap-3">
                          <div className="h-12 w-12 rounded-md bg-muted flex items-center justify-center overflow-hidden">
                            <img
                              src={startup.logo || "/placeholder.svg"}
                              alt={startup.name}
                              className="h-full w-full object-cover"
                            />
                          </div>
                          <div>
                            <h3 className="font-semibold">{startup.name}</h3>
                            <div className="flex items-center gap-1 text-xs text-muted-foreground">
                              <Globe className="h-3 w-3" />
                              <span>{startup.location}</span>
                            </div>
                          </div>
                        </div>

                        <p className="text-sm text-muted-foreground flex-grow">{startup.description}</p>

                        <div className="grid grid-cols-2 gap-2 text-xs">
                          <div className="flex items-center gap-1">
                            <DollarSign className="h-3 w-3 text-green-500" />
                            <span>{formatFunding(startup.funding)}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Users className="h-3 w-3 text-blue-500" />
                            <span>{startup.employees} employees</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Calendar className="h-3 w-3 text-amber-500" />
                            <span>Founded {startup.founded}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <TrendingUp className="h-3 w-3 text-purple-500" />
                            <span>{startup.stage}</span>
                          </div>
                        </div>

                        <div className="space-y-2">
                          <div className="flex flex-wrap gap-1">
                            {startup.industry.map((ind) => (
                              <Badge key={ind} variant="secondary" className="text-xs">
                                {ind}
                              </Badge>
                            ))}
                          </div>

                          <div className="flex flex-wrap gap-1">
                            {startup.techStack.map((tech) => (
                              <Badge
                                key={tech}
                                variant="outline"
                                className={`text-xs ${selectedTech === tech ? "bg-primary/10" : ""}`}
                              >
                                {tech}
                              </Badge>
                            ))}
                          </div>
                        </div>

                        <div className="pt-2">
                          <Button variant="link" size="sm" className="p-0 h-auto">
                            <ExternalLink className="h-3 w-3 mr-1" />
                            Visit website
                          </Button>
                        </div>
                      </div>
                    </Card>
                  </motion.div>
                ))}
              </div>
            )}
          </TabsContent>

          <TabsContent value="all" className="mt-0">
            {/* Same content structure as trending tab */}
            {isLoading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {Array.from({ length: 6 }).map((_, i) => (
                  <Card key={i} className="overflow-hidden">
                    <div className="p-4 space-y-3">
                      <div className="flex items-center gap-3">
                        <Skeleton className="h-12 w-12 rounded-md" />
                        <div>
                          <Skeleton className="h-5 w-32" />
                          <Skeleton className="h-4 w-24 mt-1" />
                        </div>
                      </div>
                      <Skeleton className="h-4 w-full" />
                      <Skeleton className="h-4 w-full" />
                      <div className="flex gap-2 mt-2">
                        <Skeleton className="h-6 w-16" />
                        <Skeleton className="h-6 w-16" />
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            ) : filteredStartups.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-12">
                <p className="text-muted-foreground">No startups match your filters</p>
                <Button
                  variant="outline"
                  className="mt-4"
                  onClick={() => {
                    setSearchQuery("")
                    setSelectedTech("")
                    setSelectedIndustry("")
                    setSelectedStage("")
                  }}
                >
                  Clear Filters
                </Button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredStartups.map((startup) => (
                  <motion.div
                    key={startup.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <Card className="overflow-hidden hover:shadow-md transition-shadow h-full">
                      <div className="p-4 space-y-3 h-full flex flex-col">
                        <div className="flex items-center gap-3">
                          <div className="h-12 w-12 rounded-md bg-muted flex items-center justify-center overflow-hidden">
                            <img
                              src={startup.logo || "/placeholder.svg"}
                              alt={startup.name}
                              className="h-full w-full object-cover"
                            />
                          </div>
                          <div>
                            <h3 className="font-semibold">{startup.name}</h3>
                            <div className="flex items-center gap-1 text-xs text-muted-foreground">
                              <Globe className="h-3 w-3" />
                              <span>{startup.location}</span>
                            </div>
                          </div>
                        </div>

                        <p className="text-sm text-muted-foreground flex-grow">{startup.description}</p>

                        <div className="grid grid-cols-2 gap-2 text-xs">
                          <div className="flex items-center gap-1">
                            <DollarSign className="h-3 w-3 text-green-500" />
                            <span>{formatFunding(startup.funding)}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Users className="h-3 w-3 text-blue-500" />
                            <span>{startup.employees} employees</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Calendar className="h-3 w-3 text-amber-500" />
                            <span>Founded {startup.founded}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <TrendingUp className="h-3 w-3 text-purple-500" />
                            <span>{startup.stage}</span>
                          </div>
                        </div>

                        <div className="space-y-2">
                          <div className="flex flex-wrap gap-1">
                            {startup.industry.map((ind) => (
                              <Badge key={ind} variant="secondary" className="text-xs">
                                {ind}
                              </Badge>
                            ))}
                          </div>

                          <div className="flex flex-wrap gap-1">
                            {startup.techStack.map((tech) => (
                              <Badge
                                key={tech}
                                variant="outline"
                                className={`text-xs ${selectedTech === tech ? "bg-primary/10" : ""}`}
                              >
                                {tech}
                              </Badge>
                            ))}
                          </div>
                        </div>

                        <div className="pt-2">
                          <Button variant="link" size="sm" className="p-0 h-auto">
                            <ExternalLink className="h-3 w-3 mr-1" />
                            Visit website
                          </Button>
                        </div>
                      </div>
                    </Card>
                  </motion.div>
                ))}
              </div>
            )}
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  )
}
