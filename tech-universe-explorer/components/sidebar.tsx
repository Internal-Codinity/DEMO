"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Briefcase, Code, BookOpen, TrendingUp, Users, X, ChevronDown, ChevronRight, Plus } from "lucide-react"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import { Badge } from "@/components/ui/badge"

interface SidebarProps {
  filters: {
    showCareers: boolean
    showTech: boolean
    showResources: boolean
    viewMode: "tech" | "career" | "resource" | "money" | "people"
  }
  onFilterChange: (filters: Partial<typeof filters>) => void
  onClose: () => void
}

export function Sidebar({ filters, onFilterChange, onClose }: SidebarProps) {
  const [openSections, setOpenSections] = useState({
    filters: true,
    viewMode: true,
    trails: false,
  })

  const toggleSection = (section: keyof typeof openSections) => {
    setOpenSections((prev) => ({
      ...prev,
      [section]: !prev[section],
    }))
  }

  return (
    <div className="h-full overflow-y-auto scrollbar-thin scrollbar-thumb-primary/10 scrollbar-track-transparent">
      <div className="flex items-center justify-between p-4 sticky top-0 backdrop-blur-sm bg-background/50 z-10 border-b border-primary/10">
        <h2 className="text-lg font-display bg-clip-text text-transparent bg-gradient-to-r from-primary to-purple-500">
          Explorer Controls
        </h2>
        <Button variant="ghost" size="icon" onClick={onClose} className="md:hidden">
          <X className="h-4 w-4" />
          <span className="sr-only">Close</span>
        </Button>
      </div>

      <div className="p-4 space-y-6">
        {/* Filters Section */}
        <Collapsible open={openSections.filters} onOpenChange={() => toggleSection("filters")} className="space-y-2">
          <CollapsibleTrigger asChild>
            <div className="flex items-center justify-between cursor-pointer group">
              <h3 className="text-base font-semibold flex items-center gap-2">
                <span className="inline-block w-2 h-2 rounded-full bg-primary"></span>
                Filters
              </h3>
              <motion.div animate={{ rotate: openSections.filters ? 180 : 0 }} transition={{ duration: 0.2 }}>
                <ChevronDown className="h-4 w-4 text-muted-foreground group-hover:text-foreground transition-colors" />
              </motion.div>
            </div>
          </CollapsibleTrigger>
          <CollapsibleContent className="space-y-4 pt-2">
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="space-y-3"
            >
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="show-careers"
                  checked={filters.showCareers}
                  onCheckedChange={(checked) => onFilterChange({ showCareers: checked === true })}
                  className="data-[state=checked]:bg-emerald-500 data-[state=checked]:border-emerald-500"
                />
                <Label htmlFor="show-careers" className="cursor-pointer text-sm flex items-center gap-2">
                  Show career nodes
                  <Badge variant="outline" className="bg-emerald-500/10 text-emerald-500 border-emerald-500/20 text-xs">
                    Career
                  </Badge>
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="show-tech"
                  checked={filters.showTech}
                  onCheckedChange={(checked) => onFilterChange({ showTech: checked === true })}
                  className="data-[state=checked]:bg-blue-500 data-[state=checked]:border-blue-500"
                />
                <Label htmlFor="show-tech" className="cursor-pointer text-sm flex items-center gap-2">
                  Show tech/tools
                  <Badge variant="outline" className="bg-blue-500/10 text-blue-500 border-blue-500/20 text-xs">
                    Tech
                  </Badge>
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="show-resources"
                  checked={filters.showResources}
                  onCheckedChange={(checked) => onFilterChange({ showResources: checked === true })}
                  className="data-[state=checked]:bg-amber-500 data-[state=checked]:border-amber-500"
                />
                <Label htmlFor="show-resources" className="cursor-pointer text-sm flex items-center gap-2">
                  Show resources
                  <Badge variant="outline" className="bg-amber-500/10 text-amber-500 border-amber-500/20 text-xs">
                    Resource
                  </Badge>
                </Label>
              </div>
            </motion.div>
          </CollapsibleContent>
        </Collapsible>

        {/* View Mode Section */}
        <Collapsible open={openSections.viewMode} onOpenChange={() => toggleSection("viewMode")} className="space-y-2">
          <CollapsibleTrigger asChild>
            <div className="flex items-center justify-between cursor-pointer group">
              <h3 className="text-base font-semibold flex items-center gap-2">
                <span className="inline-block w-2 h-2 rounded-full bg-purple-500"></span>
                View Mode
              </h3>
              <motion.div animate={{ rotate: openSections.viewMode ? 180 : 0 }} transition={{ duration: 0.2 }}>
                <ChevronDown className="h-4 w-4 text-muted-foreground group-hover:text-foreground transition-colors" />
              </motion.div>
            </div>
          </CollapsibleTrigger>
          <CollapsibleContent className="space-y-4 pt-2">
            <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
              <Select
                value={filters.viewMode}
                onValueChange={(value) => onFilterChange({ viewMode: value as typeof filters.viewMode })}
              >
                <SelectTrigger className="w-full bg-background/50 border-primary/20">
                  <SelectValue placeholder="Select view mode" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="tech" className="focus:bg-blue-500/10">
                    <div className="flex items-center gap-2">
                      <Code className="h-4 w-4 text-blue-500" />
                      <span>Tech View</span>
                    </div>
                  </SelectItem>
                  <SelectItem value="career" className="focus:bg-emerald-500/10">
                    <div className="flex items-center gap-2">
                      <Briefcase className="h-4 w-4 text-emerald-500" />
                      <span>Career View</span>
                    </div>
                  </SelectItem>
                  <SelectItem value="resource" className="focus:bg-amber-500/10">
                    <div className="flex items-center gap-2">
                      <BookOpen className="h-4 w-4 text-amber-500" />
                      <span>Resource View</span>
                    </div>
                  </SelectItem>
                  <SelectItem value="money" className="focus:bg-green-500/10">
                    <div className="flex items-center gap-2">
                      <TrendingUp className="h-4 w-4 text-green-500" />
                      <span>Money View</span>
                    </div>
                  </SelectItem>
                  <SelectItem value="people" className="focus:bg-pink-500/10">
                    <div className="flex items-center gap-2">
                      <Users className="h-4 w-4 text-pink-500" />
                      <span>People View</span>
                    </div>
                  </SelectItem>
                </SelectContent>
              </Select>
            </motion.div>
          </CollapsibleContent>
        </Collapsible>

        <Separator className="bg-primary/10" />

        {/* Trail Builder Section */}
        <Collapsible open={openSections.trails} onOpenChange={() => toggleSection("trails")} className="space-y-2">
          <CollapsibleTrigger asChild>
            <div className="flex items-center justify-between cursor-pointer group">
              <h3 className="text-base font-semibold flex items-center gap-2">
                <span className="inline-block w-2 h-2 rounded-full bg-green-500"></span>
                Trail Builder
              </h3>
              <motion.div animate={{ rotate: openSections.trails ? 180 : 0 }} transition={{ duration: 0.2 }}>
                <ChevronDown className="h-4 w-4 text-muted-foreground group-hover:text-foreground transition-colors" />
              </motion.div>
            </div>
          </CollapsibleTrigger>
          <CollapsibleContent className="space-y-4 pt-2">
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="space-y-4"
            >
              <p className="text-sm text-muted-foreground">Click to start a personal learning/career trail</p>
              <Button
                variant="outline"
                className="w-full bg-gradient-to-r from-green-500/10 to-blue-500/10 border-primary/20 hover:border-primary/40 transition-all group"
              >
                <Plus className="mr-2 h-4 w-4 text-green-500 group-hover:text-green-400 transition-colors" />
                <span>Start New Trail</span>
              </Button>
              <Button variant="outline" className="w-full border-primary/20 opacity-50 cursor-not-allowed" disabled>
                Save Trail
              </Button>

              <div className="rounded-lg border border-primary/10 p-3 bg-background/50">
                <h4 className="text-sm font-medium mb-2 flex items-center gap-2">
                  <ChevronRight className="h-3 w-3 text-primary" />
                  Popular Trails
                </h4>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors cursor-pointer">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span>
                    Frontend to Full Stack
                  </li>
                  <li className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors cursor-pointer">
                    <span className="w-1.5 h-1.5 rounded-full bg-purple-500"></span>
                    Python to Data Science
                  </li>
                  <li className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors cursor-pointer">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-500"></span>
                    CS Grad to AI Engineer
                  </li>
                </ul>
              </div>
            </motion.div>
          </CollapsibleContent>
        </Collapsible>

        {/* Stats Section */}
        <div className="mt-6 rounded-lg border border-primary/10 p-4 bg-background/30 backdrop-blur-sm">
          <h3 className="text-sm font-medium mb-3 text-muted-foreground">Explorer Stats</h3>
          <div className="grid grid-cols-2 gap-2 text-xs">
            <div className="flex flex-col">
              <span className="text-muted-foreground">Total Nodes</span>
              <span className="text-lg font-semibold">78</span>
            </div>
            <div className="flex flex-col">
              <span className="text-muted-foreground">Connections</span>
              <span className="text-lg font-semibold">124</span>
            </div>
            <div className="flex flex-col">
              <span className="text-muted-foreground">Tech Fields</span>
              <span className="text-lg font-semibold">12</span>
            </div>
            <div className="flex flex-col">
              <span className="text-muted-foreground">Career Paths</span>
              <span className="text-lg font-semibold">24</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
