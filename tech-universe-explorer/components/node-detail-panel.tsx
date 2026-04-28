"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
  X,
  Book,
  Briefcase,
  TrendingUp,
  Users,
  ArrowRight,
  ExternalLink,
  ChevronRight,
  Star,
  GitBranch,
  Code,
  Award,
  Zap,
  Brain,
  Lightbulb,
  Layers,
  Hash,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import type { Node } from "@/lib/types"
import { cn } from "@/lib/utils"

interface NodeDetailPanelProps {
  node: Node | null
  onClose: () => void
}

export function NodeDetailPanel({ node, onClose }: NodeDetailPanelProps) {
  const [activeTab, setActiveTab] = useState("overview")

  if (!node) {
    return (
      <div className="h-full flex flex-col items-center justify-center p-6 text-center">
        <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-4">
          <ChevronRight className="h-6 w-6 text-primary" />
        </div>
        <h3 className="text-lg font-medium mb-2">Select a Node</h3>
        <p className="text-sm text-muted-foreground max-w-xs">
          Click on any node in the graph to view detailed information about technologies, fields, and career paths.
        </p>
      </div>
    )
  }

  const getNodeColor = (type: string) => {
    switch (type) {
      case "core":
        return "from-rose-500 to-rose-600"
      case "field":
        return "from-purple-500 to-purple-600"
      case "career":
        return "from-emerald-500 to-emerald-600"
      case "tech":
        return "from-blue-500 to-blue-600"
      case "resource":
        return "from-amber-500 to-amber-600"
      case "language":
        return "from-cyan-500 to-cyan-600"
      case "framework":
        return "from-indigo-500 to-indigo-600"
      case "concept":
        return "from-violet-500 to-violet-600"
      case "algorithm":
        return "from-fuchsia-500 to-fuchsia-600"
      case "tool":
        return "from-sky-500 to-sky-600"
      case "standard":
        return "from-teal-500 to-teal-600"
      case "certification":
        return "from-lime-500 to-lime-600"
      case "influencer":
        return "from-pink-500 to-pink-600"
      case "institution":
        return "from-orange-500 to-orange-600"
      case "book":
        return "from-yellow-500 to-yellow-600"
      default:
        return "from-primary to-primary-foreground"
    }
  }

  const getNodeBgColor = (type: string) => {
    switch (type) {
      case "core":
        return "bg-rose-500/10"
      case "field":
        return "bg-purple-500/10"
      case "career":
        return "bg-emerald-500/10"
      case "tech":
        return "bg-blue-500/10"
      case "resource":
        return "bg-amber-500/10"
      case "language":
        return "bg-cyan-500/10"
      case "framework":
        return "bg-indigo-500/10"
      case "concept":
        return "bg-violet-500/10"
      case "algorithm":
        return "bg-fuchsia-500/10"
      case "tool":
        return "bg-sky-500/10"
      case "standard":
        return "bg-teal-500/10"
      case "certification":
        return "bg-lime-500/10"
      case "influencer":
        return "bg-pink-500/10"
      case "institution":
        return "bg-orange-500/10"
      case "book":
        return "bg-yellow-500/10"
      default:
        return "bg-primary/10"
    }
  }

  const getNodeIcon = (type: string) => {
    switch (type) {
      case "core":
        return <Layers className="h-5 w-5" />
      case "field":
        return <Hash className="h-5 w-5" />
      case "career":
        return <Briefcase className="h-5 w-5" />
      case "tech":
        return <Code className="h-5 w-5" />
      case "resource":
        return <Book className="h-5 w-5" />
      case "language":
        return <Code className="h-5 w-5" />
      case "framework":
        return <GitBranch className="h-5 w-5" />
      case "concept":
        return <Lightbulb className="h-5 w-5" />
      case "algorithm":
        return <Brain className="h-5 w-5" />
      case "tool":
        return <Zap className="h-5 w-5" />
      case "standard":
        return <Award className="h-5 w-5" />
      case "certification":
        return <Award className="h-5 w-5" />
      case "influencer":
        return <Users className="h-5 w-5" />
      case "institution":
        return <Briefcase className="h-5 w-5" />
      case "book":
        return <Book className="h-5 w-5" />
      default:
        return <ChevronRight className="h-5 w-5" />
    }
  }

  // Format salary from number or string
  const formatSalary = (salary: string | number | undefined) => {
    if (!salary) return undefined

    // If it's already a string with $ format, return as is
    if (typeof salary === "string" && salary.startsWith("$")) {
      return salary
    }

    // Convert to number if it's a string
    const salaryNum = typeof salary === "string" ? Number.parseInt(salary.replace(/[^0-9]/g, "")) : salary

    // Format with $ and commas
    return `$${salaryNum.toLocaleString()}`
  }

  // Get salary from node
  const getSalary = () => {
    if (node.avg_salary) {
      return node.avg_salary
    } else if (node.attributes?.avg_salary_usd) {
      return formatSalary(node.attributes.avg_salary_usd)
    }
    return undefined
  }

  // Get trend score from node
  const getTrendScore = () => {
    if (node.attributes?.trend_score) {
      return node.attributes.trend_score
    }
    // Default value based on node type
    switch (node.type) {
      case "tech":
        return 75
      case "career":
        return 80
      case "field":
        return 70
      default:
        return 65
    }
  }

  // Get maturity index from node
  const getMaturityIndex = () => {
    if (node.attributes?.maturity_index) {
      return node.attributes.maturity_index
    }
    // Default value based on node type
    switch (node.type) {
      case "core":
        return 90
      case "field":
        return 80
      case "tech":
        return 70
      case "career":
        return 75
      default:
        return 60
    }
  }

  // Get learning curve from node
  const getLearningCurve = () => {
    if (node.attributes?.learning_curve) {
      return node.attributes.learning_curve * 10 // Scale to 0-100
    }
    // Default value based on node type
    switch (node.type) {
      case "core":
        return 70
      case "field":
        return 65
      case "tech":
        return 60
      case "career":
        return 50
      default:
        return 40
    }
  }

  // Get GitHub stars from node
  const getGitHubStars = () => {
    if (node.attributes?.github_stars) {
      return node.attributes.github_stars
    }
    return undefined
  }

  // Format GitHub stars
  const formatGitHubStars = (stars: number | undefined) => {
    if (!stars) return "N/A"
    if (stars >= 1000000) {
      return `${(stars / 1000000).toFixed(1)}M+`
    } else if (stars >= 1000) {
      return `${(stars / 1000).toFixed(1)}K+`
    }
    return `${stars}+`
  }

  // Get monthly downloads from node
  const getMonthlyDownloads = () => {
    if (node.attributes?.npm_downloads_monthly) {
      return node.attributes.npm_downloads_monthly
    }
    return undefined
  }

  // Format monthly downloads
  const formatMonthlyDownloads = (downloads: number | undefined) => {
    if (!downloads) return "N/A"
    if (downloads >= 1000000) {
      return `${(downloads / 1000000).toFixed(1)}M+`
    } else if (downloads >= 1000) {
      return `${(downloads / 1000).toFixed(1)}K+`
    }
    return `${downloads}+`
  }

  return (
    <div className="h-full overflow-y-auto scrollbar-thin scrollbar-thumb-primary/10 scrollbar-track-transparent">
      <div className="sticky top-0 z-10 backdrop-blur-sm bg-background/50 border-b border-primary/10">
        <div className="flex items-center justify-between p-4">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-3"
          >
            <div className={cn("w-10 h-10 rounded-full flex items-center justify-center", getNodeBgColor(node.type))}>
              {getNodeIcon(node.type)}
            </div>
            <div>
              <h2 className="text-lg font-semibold leading-tight">{node.label}</h2>
              <Badge
                variant="outline"
                className={cn(
                  "text-xs mt-0.5",
                  getNodeBgColor(node.type),
                  `text-${
                    node.type === "core"
                      ? "rose"
                      : node.type === "field"
                        ? "purple"
                        : node.type === "career"
                          ? "emerald"
                          : node.type === "tech"
                            ? "blue"
                            : node.type === "resource"
                              ? "amber"
                              : "primary"
                  }-500`,
                )}
              >
                {node.type.charAt(0).toUpperCase() + node.type.slice(1)}
                {node.category && ` • ${node.category}`}
              </Badge>
            </div>
          </motion.div>
          <Button variant="ghost" size="icon" onClick={onClose} className="rounded-full">
            <X className="h-4 w-4" />
            <span className="sr-only">Close</span>
          </Button>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="px-4 pb-1">
          <TabsList className="grid grid-cols-5 h-9 bg-background/50 border border-primary/10">
            <TabsTrigger
              value="overview"
              className="text-xs data-[state=active]:bg-primary/10 data-[state=active]:text-primary"
            >
              Overview
            </TabsTrigger>
            <TabsTrigger
              value="resources"
              className="text-xs data-[state=active]:bg-amber-500/10 data-[state=active]:text-amber-500"
            >
              <Book className="h-3.5 w-3.5" />
            </TabsTrigger>
            <TabsTrigger
              value="careers"
              className="text-xs data-[state=active]:bg-emerald-500/10 data-[state=active]:text-emerald-500"
            >
              <Briefcase className="h-3.5 w-3.5" />
            </TabsTrigger>
            <TabsTrigger
              value="trends"
              className="text-xs data-[state=active]:bg-blue-500/10 data-[state=active]:text-blue-500"
            >
              <TrendingUp className="h-3.5 w-3.5" />
            </TabsTrigger>
            <TabsTrigger
              value="people"
              className="text-xs data-[state=active]:bg-purple-500/10 data-[state=active]:text-purple-500"
            >
              <Users className="h-3.5 w-3.5" />
            </TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      <div className="p-4 space-y-6">
        <AnimatePresence mode="wait">
          {activeTab === "overview" && (
            <motion.div
              key="overview"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              <Card className="border-primary/10 bg-gradient-to-b from-background to-background/50 shadow-glow-sm">
                <CardHeader className="pb-2">
                  <CardTitle className="text-base">About {node.label}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm leading-relaxed">
                    {node.description ||
                      `${node.label} is a ${node.type} in the tech universe. Explore related nodes to learn more about its connections and impact in the industry.`}
                  </p>

                  {node.launched && (
                    <div className="mt-3 text-xs text-muted-foreground">
                      <span className="font-medium">Launched:</span> {node.launched}
                    </div>
                  )}

                  {getSalary() && (
                    <div className="mt-4 p-3 rounded-lg bg-green-500/5 border border-green-500/10">
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-muted-foreground">Average Salary</span>
                        <span className="text-base font-semibold text-green-500">{getSalary()}</span>
                      </div>
                    </div>
                  )}

                  {/* Tags */}
                  {node.tags && node.tags.length > 0 && (
                    <div className="mt-4">
                      <h4 className="text-xs text-muted-foreground mb-2">Tags</h4>
                      <div className="flex flex-wrap gap-1.5">
                        {node.tags.map((tag) => (
                          <Badge key={tag} variant="secondary" className="text-xs">
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Related nodes */}
                  {(node.children && node.children.length > 0) || (node.parents && node.parents.length > 0) ? (
                    <div className="mt-4">
                      {node.children && node.children.length > 0 && (
                        <div className="mb-3">
                          <h4 className="text-sm font-medium mb-2 flex items-center gap-1.5">
                            <span className="w-1 h-1 rounded-full bg-primary"></span>
                            Related Areas
                          </h4>
                          <div className="flex flex-wrap gap-2">
                            {node.children.map((childId) => (
                              <Badge
                                key={childId}
                                variant="outline"
                                className="bg-primary/5 hover:bg-primary/10 transition-colors cursor-pointer"
                              >
                                {childId}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      )}

                      {node.parents && node.parents.length > 0 && (
                        <div>
                          <h4 className="text-sm font-medium mb-2 flex items-center gap-1.5">
                            <span className="w-1 h-1 rounded-full bg-blue-500"></span>
                            Parent Categories
                          </h4>
                          <div className="flex flex-wrap gap-2">
                            {node.parents.map((parentId) => (
                              <Badge
                                key={parentId}
                                variant="outline"
                                className="bg-blue-500/5 hover:bg-blue-500/10 transition-colors cursor-pointer"
                              >
                                {parentId}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  ) : null}
                </CardContent>
              </Card>

              {/* Metrics Card */}
              <Card className="mt-4 border-primary/10 bg-gradient-to-b from-background to-background/50 shadow-glow-sm overflow-hidden">
                <CardHeader className="pb-2">
                  <CardTitle className="text-base">Technology Metrics</CardTitle>
                  <CardDescription>Key indicators and popularity</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Maturity</span>
                      <span className="font-medium">
                        {getMaturityIndex() >= 80 ? "High" : getMaturityIndex() >= 50 ? "Medium" : "Low"}
                      </span>
                    </div>
                    <Progress
                      value={getMaturityIndex()}
                      className="h-2 bg-primary/10"
                      indicatorClassName="bg-gradient-to-r from-blue-500 to-primary"
                    />
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Trend Score</span>
                      <span className="font-medium">
                        {getTrendScore() >= 80 ? "Rising" : getTrendScore() >= 50 ? "Stable" : "Declining"}
                      </span>
                    </div>
                    <Progress
                      value={getTrendScore()}
                      className="h-2 bg-primary/10"
                      indicatorClassName="bg-gradient-to-r from-green-500 to-emerald-400"
                    />
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Learning Curve</span>
                      <span className="font-medium">
                        {getLearningCurve() >= 70 ? "Steep" : getLearningCurve() >= 40 ? "Moderate" : "Gentle"}
                      </span>
                    </div>
                    <Progress
                      value={getLearningCurve()}
                      className="h-2 bg-primary/10"
                      indicatorClassName="bg-gradient-to-r from-amber-500 to-yellow-400"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4 mt-2">
                    <div className="rounded-lg border border-primary/10 p-3 bg-primary/5">
                      <div className="text-xs text-muted-foreground mb-1">GitHub Stars</div>
                      <div className="text-lg font-semibold flex items-center gap-1">
                        <Star className="h-4 w-4 text-yellow-500 fill-yellow-500" />
                        <span>{formatGitHubStars(getGitHubStars())}</span>
                      </div>
                    </div>
                    <div className="rounded-lg border border-primary/10 p-3 bg-primary/5">
                      <div className="text-xs text-muted-foreground mb-1">Monthly Downloads</div>
                      <div className="text-lg font-semibold">{formatMonthlyDownloads(getMonthlyDownloads())}</div>
                    </div>
                  </div>

                  {/* Used by companies */}
                  {node.attributes?.used_by && node.attributes.used_by.length > 0 && (
                    <div className="rounded-lg border border-primary/10 p-3 bg-primary/5">
                      <div className="text-xs text-muted-foreground mb-2">Used By</div>
                      <div className="flex flex-wrap gap-2">
                        {node.attributes.used_by.map((company) => (
                          <Badge key={company} variant="outline" className="bg-background/50">
                            {company}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            </motion.div>
          )}

          {activeTab === "resources" && (
            <motion.div
              key="resources"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              <Card className="border-primary/10 bg-gradient-to-b from-background to-background/50 shadow-glow-sm">
                <CardHeader className="pb-2">
                  <CardTitle className="text-base">Learning Resources</CardTitle>
                  <CardDescription>Books, courses, and repositories</CardDescription>
                </CardHeader>
                <CardContent>
                  {node.resources || node.attributes?.books ? (
                    <div className="space-y-4">
                      {/* Books */}
                      {(node.resources?.books || node.attributes?.books) && (
                        <div>
                          <h4 className="text-sm font-medium mb-2 flex items-center gap-1.5">
                            <span className="w-1 h-1 rounded-full bg-amber-500"></span>
                            Books
                          </h4>
                          <ul className="space-y-2">
                            {(node.resources?.books || node.attributes?.books || []).map((book, index) => (
                              <li
                                key={index}
                                className="text-sm bg-amber-500/5 rounded-md p-2 border border-amber-500/10 flex items-start gap-2"
                              >
                                <Book className="h-4 w-4 text-amber-500 mt-0.5 shrink-0" />
                                <span>{book}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {/* Courses */}
                      {node.resources?.courses && (
                        <div>
                          <h4 className="text-sm font-medium mb-2 flex items-center gap-1.5">
                            <span className="w-1 h-1 rounded-full bg-blue-500"></span>
                            Courses
                          </h4>
                          <ul className="space-y-2">
                            {node.resources.courses.map((course, index) => (
                              <li
                                key={index}
                                className="text-sm bg-blue-500/5 rounded-md p-2 border border-blue-500/10 flex items-start gap-2"
                              >
                                <ExternalLink className="h-4 w-4 text-blue-500 mt-0.5 shrink-0" />
                                <span>{course}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {/* GitHub Repositories */}
                      {node.resources?.github && (
                        <div>
                          <h4 className="text-sm font-medium mb-2 flex items-center gap-1.5">
                            <span className="w-1 h-1 rounded-full bg-purple-500"></span>
                            GitHub Repositories
                          </h4>
                          <ul className="space-y-2">
                            {node.resources.github.map((repo, index) => (
                              <li
                                key={index}
                                className="text-sm bg-purple-500/5 rounded-md p-2 border border-purple-500/10 flex items-start gap-2"
                              >
                                <svg
                                  className="h-4 w-4 text-purple-500 mt-0.5 shrink-0"
                                  viewBox="0 0 24 24"
                                  fill="none"
                                  xmlns="http://www.w3.org/2000/svg"
                                >
                                  <path
                                    d="M12 2C6.477 2 2 6.477 2 12C2 16.418 4.865 20.166 8.84 21.49C9.34 21.581 9.52 21.272 9.52 21.008C9.52 20.768 9.512 20.058 9.508 19.192C6.726 19.8 6.139 17.782 6.139 17.782C5.684 16.642 5.028 16.334 5.028 16.334C4.132 15.728 5.095 15.74 5.095 15.74C6.092 15.81 6.628 16.758 6.628 16.758C7.52 18.268 8.97 17.828 9.54 17.574C9.629 16.908 9.889 16.47 10.175 16.22C7.954 15.97 5.62 15.132 5.62 11.478C5.62 10.396 6.01 9.513 6.647 8.825C6.547 8.574 6.202 7.574 6.747 6.186C6.747 6.186 7.585 5.916 9.497 7.222C10.295 7 11.15 6.89 12 6.886C12.85 6.89 13.705 7 14.503 7.222C16.415 5.916 17.253 6.186 17.253 6.186C17.798 7.574 17.453 8.574 17.353 8.825C17.99 9.513 18.38 10.396 18.38 11.478C18.38 15.142 16.046 15.97 13.825 16.22C14.175 16.52 14.495 17.12 14.495 18.02C14.495 19.33 14.48 20.68 14.48 21.008C14.48 21.272 14.66 21.581 15.16 21.49C19.135 20.166 22 16.418 22 12C22 6.477 17.523 2 12 2Z"
                                    fill="currentColor"
                                  />
                                </svg>
                                <span>{repo}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {/* Certifications */}
                      {node.attributes?.certifications && node.attributes.certifications.length > 0 && (
                        <div>
                          <h4 className="text-sm font-medium mb-2 flex items-center gap-1.5">
                            <span className="w-1 h-1 rounded-full bg-green-500"></span>
                            Certifications
                          </h4>
                          <ul className="space-y-2">
                            {node.attributes.certifications.map((cert, index) => (
                              <li
                                key={index}
                                className="text-sm bg-green-500/5 rounded-md p-2 border border-green-500/10 flex items-start gap-2"
                              >
                                <Award className="h-4 w-4 text-green-500 mt-0.5 shrink-0" />
                                <span>{cert}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="flex flex-col items-center justify-center py-8 text-center">
                      <div className="w-12 h-12 rounded-full bg-amber-500/10 flex items-center justify-center mb-3">
                        <Book className="h-5 w-5 text-amber-500" />
                      </div>
                      <p className="text-sm text-muted-foreground max-w-xs">
                        No learning resources available for this node yet.
                      </p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </motion.div>
          )}

          {activeTab === "careers" && (
            <motion.div
              key="careers"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              <Card className="border-primary/10 bg-gradient-to-b from-background to-background/50 shadow-glow-sm">
                <CardHeader className="pb-2">
                  <CardTitle className="text-base">Career Insights</CardTitle>
                  <CardDescription>Roles, salaries, and opportunities</CardDescription>
                </CardHeader>
                <CardContent>
                  {node.careers || getSalary() || node.attributes?.career_roles ? (
                    <div className="space-y-4">
                      {getSalary() && (
                        <div className="p-4 rounded-lg bg-green-500/10 border border-green-500/20">
                          <h4 className="text-sm font-medium mb-1 text-green-500">Average Salary</h4>
                          <p className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-green-500 to-emerald-400">
                            {getSalary()}
                          </p>
                          <div className="mt-2 flex items-center gap-1 text-xs text-muted-foreground">
                            <TrendingUp className="h-3 w-3 text-green-500" />
                            <span>Growing field with high demand</span>
                          </div>
                        </div>
                      )}

                      {/* Job Postings */}
                      {node.attributes?.job_postings && (
                        <div className="p-3 rounded-lg bg-blue-500/5 border border-blue-500/10">
                          <h4 className="text-sm font-medium mb-1 text-blue-500">Monthly Job Postings</h4>
                          <p className="text-xl font-bold">{node.attributes.job_postings.toLocaleString()}+</p>
                        </div>
                      )}

                      {/* Related Roles */}
                      {(node.careers || node.attributes?.career_roles) && (
                        <div>
                          <h4 className="text-sm font-medium mb-2 flex items-center gap-1.5">
                            <span className="w-1 h-1 rounded-full bg-emerald-500"></span>
                            Related Roles
                          </h4>
                          <ul className="space-y-2">
                            {(node.careers || node.attributes?.career_roles || []).map((career, index) => (
                              <li
                                key={index}
                                className="text-sm bg-emerald-500/5 rounded-md p-2 border border-emerald-500/10 flex items-start gap-2"
                              >
                                <Briefcase className="h-4 w-4 text-emerald-500 mt-0.5 shrink-0" />
                                <span>{career}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      <div className="p-3 rounded-lg border border-primary/10 bg-primary/5">
                        <h4 className="text-xs font-medium mb-2 text-muted-foreground">Skills Required</h4>
                        <div className="flex flex-wrap gap-2">
                          <Badge variant="outline" className="bg-blue-500/10 text-blue-500 border-blue-500/20">
                            Problem Solving
                          </Badge>
                          <Badge variant="outline" className="bg-purple-500/10 text-purple-500 border-purple-500/20">
                            Technical Knowledge
                          </Badge>
                          <Badge variant="outline" className="bg-amber-500/10 text-amber-500 border-amber-500/20">
                            Communication
                          </Badge>
                          <Badge variant="outline" className="bg-emerald-500/10 text-emerald-500 border-emerald-500/20">
                            Teamwork
                          </Badge>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="flex flex-col items-center justify-center py-8 text-center">
                      <div className="w-12 h-12 rounded-full bg-emerald-500/10 flex items-center justify-center mb-3">
                        <Briefcase className="h-5 w-5 text-emerald-500" />
                      </div>
                      <p className="text-sm text-muted-foreground max-w-xs">
                        No career information available for this node yet.
                      </p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </motion.div>
          )}

          {activeTab === "trends" && (
            <motion.div
              key="trends"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              <Card className="border-primary/10 bg-gradient-to-b from-background to-background/50 shadow-glow-sm">
                <CardHeader className="pb-2">
                  <CardTitle className="text-base">Trends & Market</CardTitle>
                  <CardDescription>Current trends and market data</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="p-4 rounded-lg bg-blue-500/5 border border-blue-500/20">
                      <h4 className="text-sm font-medium mb-3 text-blue-500">Popularity Trend</h4>
                      <div className="h-24 flex items-end gap-1">
                        {[30, 45, 25, 60, 35, 45, 70, 85, 75, 90].map((height, i) => (
                          <div
                            key={i}
                            className="flex-1 bg-gradient-to-t from-blue-500 to-primary rounded-t-sm"
                            style={{ height: `${height}%` }}
                          ></div>
                        ))}
                      </div>
                      <div className="mt-2 flex justify-between text-xs text-muted-foreground">
                        <span>2019</span>
                        <span>2024</span>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div className="p-3 rounded-lg border border-primary/10 bg-primary/5">
                        <div className="text-xs text-muted-foreground mb-1">Job Growth</div>
                        <div className="text-lg font-semibold flex items-center gap-1">
                          <TrendingUp className="h-4 w-4 text-green-500" />
                          <span>+24%</span>
                        </div>
                      </div>
                      <div className="p-3 rounded-lg border border-primary/10 bg-primary/5">
                        <div className="text-xs text-muted-foreground mb-1">Market Size</div>
                        <div className="text-lg font-semibold">$4.2B</div>
                      </div>
                    </div>

                    {/* Research Papers */}
                    {node.attributes?.research_papers && (
                      <div className="p-3 rounded-lg border border-primary/10 bg-primary/5">
                        <div className="text-xs text-muted-foreground mb-1">Research Papers</div>
                        <div className="text-lg font-semibold">{node.attributes.research_papers.toLocaleString()}+</div>
                      </div>
                    )}

                    {/* Community Projects */}
                    {node.attributes?.community_projects && (
                      <div className="p-3 rounded-lg border border-primary/10 bg-primary/5">
                        <div className="text-xs text-muted-foreground mb-1">Community Projects</div>
                        <div className="text-lg font-semibold">
                          {node.attributes.community_projects.toLocaleString()}+
                        </div>
                      </div>
                    )}

                    {/* Top Companies */}
                    <div className="p-3 rounded-lg border border-primary/10 bg-primary/5">
                      <h4 className="text-xs font-medium mb-2 text-muted-foreground">Top Companies</h4>
                      <div className="flex flex-wrap gap-2">
                        {(node.attributes?.used_by || ["Google", "Microsoft", "Amazon", "Meta"]).map((company) => (
                          <Badge key={company} variant="outline" className="bg-background/50">
                            {company}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    {/* Domains Used In */}
                    {node.attributes?.domains_used_in && node.attributes.domains_used_in.length > 0 && (
                      <div className="p-3 rounded-lg border border-primary/10 bg-primary/5">
                        <h4 className="text-xs font-medium mb-2 text-muted-foreground">Used In Domains</h4>
                        <div className="flex flex-wrap gap-2">
                          {node.attributes.domains_used_in.map((domain) => (
                            <Badge key={domain} variant="outline" className="bg-background/50">
                              {domain}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )}

          {activeTab === "people" && (
            <motion.div
              key="people"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              <Card className="border-primary/10 bg-gradient-to-b from-background to-background/50 shadow-glow-sm">
                <CardHeader className="pb-2">
                  <CardTitle className="text-base">Notable People</CardTitle>
                  <CardDescription>Influencers and creators</CardDescription>
                </CardHeader>
                <CardContent>
                  {node.influencers || node.attributes?.influencers ? (
                    <div className="space-y-4">
                      <div>
                        <h4 className="text-sm font-medium mb-2 flex items-center gap-1.5">
                          <span className="w-1 h-1 rounded-full bg-purple-500"></span>
                          Key Influencers
                        </h4>
                        <ul className="space-y-2">
                          {(node.influencers || node.attributes?.influencers || []).map((person, index) => (
                            <li key={index} className="bg-purple-500/5 rounded-md p-3 border border-purple-500/10">
                              <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-full bg-purple-500/20 flex items-center justify-center">
                                  <Users className="h-5 w-5 text-purple-500" />
                                </div>
                                <div>
                                  <div className="font-medium">{person}</div>
                                  <div className="text-xs text-muted-foreground">Industry Expert</div>
                                </div>
                              </div>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Social Media Stats */}
                      {(node.attributes?.substack_articles || node.attributes?.youtube_videos) && (
                        <div className="grid grid-cols-2 gap-3">
                          {node.attributes?.substack_articles && (
                            <div className="p-3 rounded-lg border border-primary/10 bg-primary/5">
                              <div className="text-xs text-muted-foreground mb-1">Substack Articles</div>
                              <div className="text-lg font-semibold">
                                {node.attributes.substack_articles.toLocaleString()}+
                              </div>
                            </div>
                          )}
                          {node.attributes?.youtube_videos && (
                            <div className="p-3 rounded-lg border border-primary/10 bg-primary/5">
                              <div className="text-xs text-muted-foreground mb-1">YouTube Videos</div>
                              <div className="text-lg font-semibold">
                                {node.attributes.youtube_videos.toLocaleString()}+
                              </div>
                            </div>
                          )}
                        </div>
                      )}

                      <div className="p-3 rounded-lg border border-primary/10 bg-primary/5">
                        <h4 className="text-xs font-medium mb-2 text-muted-foreground">Community Size</h4>
                        <div className="flex items-center gap-2">
                          <Users className="h-4 w-4 text-primary" />
                          <div className="text-lg font-semibold">1.2M+ Developers</div>
                        </div>
                      </div>

                      {/* Conferences */}
                      {node.attributes?.conferences && node.attributes.conferences.length > 0 && (
                        <div className="p-3 rounded-lg border border-primary/10 bg-primary/5">
                          <h4 className="text-xs font-medium mb-2 text-muted-foreground">Major Conferences</h4>
                          <div className="flex flex-wrap gap-2">
                            {node.attributes.conferences.map((conf) => (
                              <Badge key={conf} variant="outline" className="bg-background/50">
                                {conf}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="flex flex-col items-center justify-center py-8 text-center">
                      <div className="w-12 h-12 rounded-full bg-purple-500/10 flex items-center justify-center mb-3">
                        <Users className="h-5 w-5 text-purple-500" />
                      </div>
                      <p className="text-sm text-muted-foreground max-w-xs">
                        No influencer data available for this node yet.
                      </p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="mt-6">
          <h3 className="text-sm font-medium mb-3 flex items-center gap-1.5">
            <span className="w-1 h-1 rounded-full bg-primary"></span>
            Next Steps
          </h3>
          <Button
            variant="outline"
            className="w-full justify-between bg-gradient-to-r from-primary/5 to-purple-500/5 border-primary/20 hover:border-primary/40 transition-all group"
          >
            <span>Explore related technologies</span>
            <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
          </Button>
        </div>
      </div>
    </div>
  )
}
