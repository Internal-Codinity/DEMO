"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Search,
  MessageSquare,
  UserPlus,
  MapPin,
  Github,
  Linkedin,
  Twitter,
  Globe,
  Star,
  Users,
  Trophy,
  Code,
} from "lucide-react"

interface Member {
  id: string
  name: string
  username: string
  avatar: string
  title: string
  company: string
  location: string
  bio: string
  skills: string[]
  interests: string[]
  joinDate: string
  lastActive: string
  reputation: number
  contributions: number
  followers: number
  following: number
  isOnline: boolean
  isFollowing: boolean
  socialLinks: {
    github?: string
    linkedin?: string
    twitter?: string
    website?: string
  }
  achievements: string[]
}

const mockMembers: Member[] = [
  {
    id: "1",
    name: "Sarah Chen",
    username: "sarahc",
    avatar: "/placeholder.svg",
    title: "Senior Frontend Developer",
    company: "TechCorp",
    location: "San Francisco, CA",
    bio: "Passionate about React, TypeScript, and building accessible web applications. Love mentoring junior developers.",
    skills: ["React", "TypeScript", "Node.js", "GraphQL"],
    interests: ["Web Accessibility", "Performance", "Mentoring"],
    joinDate: "2023-01-15",
    lastActive: "2 hours ago",
    reputation: 1250,
    contributions: 89,
    followers: 234,
    following: 156,
    isOnline: true,
    isFollowing: false,
    socialLinks: {
      github: "https://github.com/sarahc",
      linkedin: "https://linkedin.com/in/sarahc",
      twitter: "https://twitter.com/sarahc",
    },
    achievements: ["Top Contributor", "Mentor", "Early Adopter"],
  },
  {
    id: "2",
    name: "Alex Rivera",
    username: "alexr",
    avatar: "/placeholder.svg",
    title: "Full-Stack Engineer",
    company: "StartupXYZ",
    location: "Austin, TX",
    bio: "Building scalable web applications with modern technologies. Open source enthusiast.",
    skills: ["Python", "Django", "React", "PostgreSQL"],
    interests: ["Open Source", "DevOps", "Machine Learning"],
    joinDate: "2023-03-22",
    lastActive: "1 day ago",
    reputation: 890,
    contributions: 67,
    followers: 189,
    following: 203,
    isOnline: false,
    isFollowing: true,
    socialLinks: {
      github: "https://github.com/alexr",
      website: "https://alexrivera.dev",
    },
    achievements: ["Code Reviewer", "Community Helper"],
  },
]

export function MemberDirectory() {
  const [members, setMembers] = useState<Member[]>(mockMembers)
  const [searchTerm, setSearchTerm] = useState("")
  const [skillFilter, setSkillFilter] = useState<string>("all")
  const [locationFilter, setLocationFilter] = useState<string>("all")
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")

  const allSkills = Array.from(new Set(members.flatMap((member) => member.skills)))
  const allLocations = Array.from(new Set(members.map((member) => member.location)))

  const filteredMembers = members.filter((member) => {
    const matchesSearch =
      member.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      member.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
      member.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      member.company.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesSkill = skillFilter === "all" || member.skills.includes(skillFilter)
    const matchesLocation = locationFilter === "all" || member.location === locationFilter

    return matchesSearch && matchesSkill && matchesLocation
  })

  const handleFollow = (memberId: string) => {
    setMembers((prev) =>
      prev.map((member) =>
        member.id === memberId
          ? {
              ...member,
              isFollowing: !member.isFollowing,
              followers: member.isFollowing ? member.followers - 1 : member.followers + 1,
            }
          : member,
      ),
    )
  }

  const handleMessage = (memberId: string) => {
    // Handle messaging logic
    console.log("Message member:", memberId)
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Member Directory</h2>
          <p className="text-muted-foreground">Connect and collaborate with community members</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={() => setViewMode("grid")}>
            Grid
          </Button>
          <Button variant="outline" size="sm" onClick={() => setViewMode("list")}>
            List
          </Button>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search members..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
        <Select value={skillFilter} onValueChange={setSkillFilter}>
          <SelectTrigger className="w-40">
            <SelectValue placeholder="All Skills" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Skills</SelectItem>
            {allSkills.map((skill) => (
              <SelectItem key={skill} value={skill}>
                {skill}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select value={locationFilter} onValueChange={setLocationFilter}>
          <SelectTrigger className="w-40">
            <SelectValue placeholder="All Locations" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Locations</SelectItem>
            {allLocations.map((location) => (
              <SelectItem key={location} value={location}>
                {location}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <Tabs defaultValue="all" className="w-full">
        <TabsList>
          <TabsTrigger value="all">All Members ({filteredMembers.length})</TabsTrigger>
          <TabsTrigger value="online">Online ({filteredMembers.filter((m) => m.isOnline).length})</TabsTrigger>
          <TabsTrigger value="following">Following ({filteredMembers.filter((m) => m.isFollowing).length})</TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="mt-6">
          {viewMode === "grid" ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredMembers.map((member) => (
                <Card key={member.id} className="hover:shadow-lg transition-shadow">
                  <CardHeader className="pb-3">
                    <div className="flex items-start gap-3">
                      <div className="relative">
                        <Avatar className="h-12 w-12">
                          <AvatarImage src={member.avatar || "/placeholder.svg"} />
                          <AvatarFallback>{member.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        {member.isOnline && (
                          <div className="absolute -bottom-1 -right-1 h-4 w-4 bg-green-500 rounded-full border-2 border-white" />
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <CardTitle className="text-lg truncate">{member.name}</CardTitle>
                        <p className="text-sm text-muted-foreground">@{member.username}</p>
                        <p className="text-sm font-medium">{member.title}</p>
                        <p className="text-xs text-muted-foreground">{member.company}</p>
                      </div>
                    </div>
                  </CardHeader>

                  <CardContent className="space-y-4">
                    <p className="text-sm text-muted-foreground line-clamp-2">{member.bio}</p>

                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <MapPin className="h-3 w-3" />
                      {member.location}
                    </div>

                    <div className="flex flex-wrap gap-1">
                      {member.skills.slice(0, 3).map((skill) => (
                        <Badge key={skill} variant="secondary" className="text-xs">
                          {skill}
                        </Badge>
                      ))}
                      {member.skills.length > 3 && (
                        <Badge variant="outline" className="text-xs">
                          +{member.skills.length - 3}
                        </Badge>
                      )}
                    </div>

                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Star className="h-3 w-3" />
                        {member.reputation}
                      </span>
                      <span className="flex items-center gap-1">
                        <Code className="h-3 w-3" />
                        {member.contributions}
                      </span>
                      <span className="flex items-center gap-1">
                        <Users className="h-3 w-3" />
                        {member.followers}
                      </span>
                    </div>

                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        variant={member.isFollowing ? "outline" : "default"}
                        className="flex-1"
                        onClick={() => handleFollow(member.id)}
                      >
                        <UserPlus className="h-3 w-3 mr-1" />
                        {member.isFollowing ? "Following" : "Follow"}
                      </Button>
                      <Button size="sm" variant="outline" onClick={() => handleMessage(member.id)}>
                        <MessageSquare className="h-3 w-3" />
                      </Button>
                    </div>

                    <div className="flex gap-2 justify-center">
                      {member.socialLinks.github && (
                        <Button variant="ghost" size="sm">
                          <Github className="h-3 w-3" />
                        </Button>
                      )}
                      {member.socialLinks.linkedin && (
                        <Button variant="ghost" size="sm">
                          <Linkedin className="h-3 w-3" />
                        </Button>
                      )}
                      {member.socialLinks.twitter && (
                        <Button variant="ghost" size="sm">
                          <Twitter className="h-3 w-3" />
                        </Button>
                      )}
                      {member.socialLinks.website && (
                        <Button variant="ghost" size="sm">
                          <Globe className="h-3 w-3" />
                        </Button>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <div className="space-y-4">
              {filteredMembers.map((member) => (
                <Card key={member.id}>
                  <CardContent className="p-4">
                    <div className="flex items-center gap-4">
                      <div className="relative">
                        <Avatar className="h-12 w-12">
                          <AvatarImage src={member.avatar || "/placeholder.svg"} />
                          <AvatarFallback>{member.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        {member.isOnline && (
                          <div className="absolute -bottom-1 -right-1 h-4 w-4 bg-green-500 rounded-full border-2 border-white" />
                        )}
                      </div>

                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <h3 className="font-medium">{member.name}</h3>
                          <span className="text-sm text-muted-foreground">@{member.username}</span>
                          {member.achievements.includes("Top Contributor") && (
                            <Trophy className="h-4 w-4 text-yellow-500" />
                          )}
                        </div>
                        <p className="text-sm text-muted-foreground">
                          {member.title} at {member.company}
                        </p>
                        <p className="text-sm text-muted-foreground mt-1">{member.bio}</p>
                        <div className="flex items-center gap-4 mt-2 text-xs text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <MapPin className="h-3 w-3" />
                            {member.location}
                          </span>
                          <span>{member.reputation} reputation</span>
                          <span>{member.followers} followers</span>
                          <span>Last active {member.lastActive}</span>
                        </div>
                      </div>

                      <div className="flex gap-2">
                        <Button
                          size="sm"
                          variant={member.isFollowing ? "outline" : "default"}
                          onClick={() => handleFollow(member.id)}
                        >
                          {member.isFollowing ? "Following" : "Follow"}
                        </Button>
                        <Button size="sm" variant="outline" onClick={() => handleMessage(member.id)}>
                          <MessageSquare className="h-3 w-3" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>

        <TabsContent value="online" className="mt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredMembers
              .filter((member) => member.isOnline)
              .map((member) => (
                <Card key={member.id} className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="relative">
                        <Avatar className="h-10 w-10">
                          <AvatarImage src={member.avatar || "/placeholder.svg"} />
                          <AvatarFallback>{member.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div className="absolute -bottom-1 -right-1 h-4 w-4 bg-green-500 rounded-full border-2 border-white" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-medium">{member.name}</h3>
                        <p className="text-sm text-muted-foreground">{member.title}</p>
                      </div>
                      <Button size="sm" onClick={() => handleMessage(member.id)}>
                        <MessageSquare className="h-3 w-3" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
          </div>
        </TabsContent>

        <TabsContent value="following" className="mt-6">
          <div className="space-y-4">
            {filteredMembers
              .filter((member) => member.isFollowing)
              .map((member) => (
                <Card key={member.id}>
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <Avatar className="h-10 w-10">
                          <AvatarImage src={member.avatar || "/placeholder.svg"} />
                          <AvatarFallback>{member.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div>
                          <h3 className="font-medium">{member.name}</h3>
                          <p className="text-sm text-muted-foreground">{member.title}</p>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button size="sm" variant="outline" onClick={() => handleFollow(member.id)}>
                          Following
                        </Button>
                        <Button size="sm" onClick={() => handleMessage(member.id)}>
                          Message
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
