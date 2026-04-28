"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Download, Filter, ExternalLink } from "lucide-react"

export function ProfileAchievements() {
  const [searchTerm, setSearchTerm] = useState("")
  const [platformFilter, setPlatformFilter] = useState("all")
  const [typeFilter, setTypeFilter] = useState("all")

  // Mock achievements data
  const achievements = [
    {
      id: 1,
      platform: "GitHub",
      type: "Repository",
      title: "Open-sourced dev-profile-engine",
      date: "Mar 2025",
      link: "#",
      color: "bg-gray-800",
    },
    {
      id: 2,
      platform: "LeetCode",
      type: "Badge",
      title: "1000 Problems Solved",
      date: "Feb 2025",
      link: "#",
      color: "bg-yellow-500",
    },
    {
      id: 3,
      platform: "Hashnode",
      type: "Blog",
      title: "How I cracked 3 offers",
      date: "Jan 2025",
      link: "#",
      color: "bg-blue-600",
    },
    {
      id: 4,
      platform: "Product Hunt",
      type: "Launch",
      title: "CodeGenius",
      date: "Dec 2024",
      link: "#",
      color: "bg-red-500",
    },
    {
      id: 5,
      platform: "GitHub",
      type: "Contribution",
      title: "First PR to React",
      date: "Nov 2024",
      link: "#",
      color: "bg-gray-800",
    },
    {
      id: 6,
      platform: "Stack Overflow",
      type: "Badge",
      title: "Gold Badge: JavaScript",
      date: "Oct 2024",
      link: "#",
      color: "bg-orange-500",
    },
    {
      id: 7,
      platform: "LinkedIn",
      type: "Certification",
      title: "AWS Solutions Architect",
      date: "Sep 2024",
      link: "#",
      color: "bg-blue-700",
    },
    {
      id: 8,
      platform: "Kaggle",
      type: "Competition",
      title: "Top 5% in NLP Challenge",
      date: "Aug 2024",
      link: "#",
      color: "bg-cyan-600",
    },
  ]

  // Filter achievements based on search term and filters
  const filteredAchievements = achievements.filter((achievement) => {
    const matchesSearch =
      achievement.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      achievement.platform.toLowerCase().includes(searchTerm.toLowerCase()) ||
      achievement.type.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesPlatform = platformFilter === "all" || achievement.platform === platformFilter
    const matchesType = typeFilter === "all" || achievement.type === typeFilter

    return matchesSearch && matchesPlatform && matchesType
  })

  // Get unique platforms and types for filters
  const platforms = ["all", ...new Set(achievements.map((a) => a.platform))]
  const types = ["all", ...new Set(achievements.map((a) => a.type))]

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
      <Card className="border-0 shadow-md hover:shadow-lg transition-all duration-300 bg-gradient-to-br from-gray-50 to-gray-100">
        <CardHeader className="pb-2">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <CardTitle className="text-xl font-bold">Achievements & Milestones</CardTitle>

            <div className="flex flex-col sm:flex-row gap-2 w-full md:w-auto">
              <Input
                placeholder="Search achievements..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full sm:w-[200px]"
              />

              <div className="flex gap-2">
                <Select value={platformFilter} onValueChange={setPlatformFilter}>
                  <SelectTrigger className="w-[130px]">
                    <Filter className="h-4 w-4 mr-2" />
                    <SelectValue placeholder="Platform" />
                  </SelectTrigger>
                  <SelectContent>
                    {platforms.map((platform) => (
                      <SelectItem key={platform} value={platform}>
                        {platform === "all" ? "All Platforms" : platform}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                <Select value={typeFilter} onValueChange={setTypeFilter}>
                  <SelectTrigger className="w-[130px]">
                    <Filter className="h-4 w-4 mr-2" />
                    <SelectValue placeholder="Type" />
                  </SelectTrigger>
                  <SelectContent>
                    {types.map((type) => (
                      <SelectItem key={type} value={type}>
                        {type === "all" ? "All Types" : type}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border overflow-hidden">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[150px]">Platform</TableHead>
                  <TableHead className="w-[150px]">Type</TableHead>
                  <TableHead>Title</TableHead>
                  <TableHead className="w-[100px]">Date</TableHead>
                  <TableHead className="w-[80px] text-right">View</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredAchievements.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={5} className="text-center py-8 text-gray-500">
                      No achievements found matching your filters
                    </TableCell>
                  </TableRow>
                ) : (
                  filteredAchievements.map((achievement, index) => (
                    <TableRow key={achievement.id} className="group hover:bg-gray-50">
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <div className={`w-3 h-3 rounded-full ${achievement.color}`}></div>
                          <span>{achievement.platform}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline" className="font-normal">
                          {achievement.type}
                        </Badge>
                      </TableCell>
                      <TableCell className="font-medium group-hover:text-blue-600 transition-colors">
                        {achievement.title}
                      </TableCell>
                      <TableCell>{achievement.date}</TableCell>
                      <TableCell className="text-right">
                        <Button variant="ghost" size="icon" asChild>
                          <a href={achievement.link} target="_blank" rel="noopener noreferrer">
                            <ExternalLink className="h-4 w-4" />
                            <span className="sr-only">View achievement</span>
                          </a>
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>

          <div className="flex justify-end mt-4">
            <Button variant="outline" size="sm" className="gap-1">
              <Download className="h-4 w-4" /> Export
            </Button>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}
