"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { ScrollArea } from "@/components/ui/scroll-area"
import {
  Search,
  Plus,
  Filter,
  CheckCircle2,
  Circle,
  AlertCircle,
  Clock,
  Tag,
  User,
  Calendar,
  MessageSquare,
  ChevronDown,
  Edit,
  ArrowUpDown,
} from "lucide-react"

interface Issue {
  id: string
  number: number
  title: string
  status: "open" | "closed"
  priority: "low" | "medium" | "high" | "urgent"
  assignees: UserType[]
  labels: LabelType[]
  comments: number
  createdAt: string
  updatedAt: string
  author: UserType
  milestone?: string
  description?: string
}

interface UserType {
  id: string
  name: string
  avatar: string
}

interface LabelType {
  id: string
  name: string
  color: string
}

interface Milestone {
  id: string
  title: string
  description: string
  dueDate: string
  progress: number
}

// Mock data
const mockUsers: UserType[] = [
  {
    id: "user1",
    name: "Alice Chen",
    avatar: "/placeholder.svg?height=40&width=40",
  },
  {
    id: "user2",
    name: "Bob Smith",
    avatar: "/placeholder.svg?height=40&width=40",
  },
  {
    id: "user3",
    name: "Charlie Davis",
    avatar: "/placeholder.svg?height=40&width=40",
  },
  {
    id: "user4",
    name: "Diana Lee",
    avatar: "/placeholder.svg?height=40&width=40",
  },
]

const mockLabels: LabelType[] = [
  {
    id: "label1",
    name: "bug",
    color: "#F87171", // red
  },
  {
    id: "label2",
    name: "enhancement",
    color: "#60A5FA", // blue
  },
  {
    id: "label3",
    name: "documentation",
    color: "#34D399", // green
  },
  {
    id: "label4",
    name: "help wanted",
    color: "#A78BFA", // purple
  },
  {
    id: "label5",
    name: "good first issue",
    color: "#FBBF24", // yellow
  },
  {
    id: "label6",
    name: "priority: high",
    color: "#F43F5E", // rose
  },
]

const mockMilestones: Milestone[] = [
  {
    id: "milestone1",
    title: "v1.0 Release",
    description: "First stable release with core features",
    dueDate: "2023-12-31",
    progress: 65,
  },
  {
    id: "milestone2",
    title: "v1.1 Feature Update",
    description: "New features and improvements",
    dueDate: "2024-03-15",
    progress: 25,
  },
  {
    id: "milestone3",
    title: "v1.2 Performance",
    description: "Performance optimizations and bug fixes",
    dueDate: "2024-06-30",
    progress: 10,
  },
]

const mockIssues: Issue[] = [
  {
    id: "issue1",
    number: 42,
    title: "Fix navigation bug in mobile view",
    status: "open",
    priority: "high",
    assignees: [mockUsers[0], mockUsers[1]],
    labels: [mockLabels[0], mockLabels[5]],
    comments: 5,
    createdAt: "2023-11-15T10:30:00Z",
    updatedAt: "2023-11-18T14:20:00Z",
    author: mockUsers[2],
    milestone: "v1.0 Release",
    description:
      "## Description\nThe navigation menu doesn't work correctly on mobile devices. When clicking on dropdown items, the menu doesn't collapse.\n\n## Steps to Reproduce\n1. Open the app on a mobile device\n2. Click on the hamburger menu\n3. Try to select a dropdown item\n\n## Expected Behavior\nThe menu should collapse after selection.\n\n## Actual Behavior\nThe menu stays open and sometimes becomes unresponsive.",
  },
  {
    id: "issue2",
    number: 43,
    title: "Add dark mode support",
    status: "open",
    priority: "medium",
    assignees: [mockUsers[3]],
    labels: [mockLabels[1], mockLabels[4]],
    comments: 3,
    createdAt: "2023-11-16T09:15:00Z",
    updatedAt: "2023-11-17T11:45:00Z",
    author: mockUsers[0],
    milestone: "v1.0 Release",
  },
  {
    id: "issue3",
    number: 44,
    title: "Improve API documentation",
    status: "closed",
    priority: "low",
    assignees: [mockUsers[2]],
    labels: [mockLabels[2]],
    comments: 2,
    createdAt: "2023-11-10T14:20:00Z",
    updatedAt: "2023-11-14T16:30:00Z",
    author: mockUsers[1],
    milestone: "v1.0 Release",
  },
  {
    id: "issue4",
    number: 45,
    title: "Optimize image loading performance",
    status: "open",
    priority: "urgent",
    assignees: [mockUsers[1], mockUsers[3]],
    labels: [mockLabels[1], mockLabels[5]],
    comments: 8,
    createdAt: "2023-11-18T08:45:00Z",
    updatedAt: "2023-11-19T13:10:00Z",
    author: mockUsers[0],
    milestone: "v1.1 Feature Update",
  },
  {
    id: "issue5",
    number: 46,
    title: "Add unit tests for authentication module",
    status: "open",
    priority: "medium",
    assignees: [mockUsers[0]],
    labels: [mockLabels[3]],
    comments: 1,
    createdAt: "2023-11-19T11:30:00Z",
    updatedAt: "2023-11-19T11:30:00Z",
    author: mockUsers[3],
    milestone: "v1.1 Feature Update",
  },
  {
    id: "issue6",
    number: 47,
    title: "Fix typos in README.md",
    status: "closed",
    priority: "low",
    assignees: [],
    labels: [mockLabels[2], mockLabels[4]],
    comments: 2,
    createdAt: "2023-11-12T15:20:00Z",
    updatedAt: "2023-11-13T09:45:00Z",
    author: mockUsers[2],
  },
  {
    id: "issue7",
    number: 48,
    title: "Implement user profile settings page",
    status: "open",
    priority: "medium",
    assignees: [mockUsers[3], mockUsers[1]],
    labels: [mockLabels[1]],
    comments: 4,
    createdAt: "2023-11-17T13:40:00Z",
    updatedAt: "2023-11-19T10:15:00Z",
    author: mockUsers[0],
    milestone: "v1.2 Performance",
  },
]

export default function GitHubIssuesTemplate() {
  const [issues, setIssues] = useState<Issue[]>(mockIssues)
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedIssue, setSelectedIssue] = useState<Issue | null>(null)
  const [isCreatingIssue, setIsCreatingIssue] = useState(false)
  const [newIssue, setNewIssue] = useState({
    title: "",
    description: "",
    assignees: [] as string[],
    labels: [] as string[],
    milestone: "",
  })

  // Filter issues based on search term and tab
  const filterIssues = (status: "open" | "closed" | "all") => {
    return mockIssues.filter((issue) => {
      const matchesSearch = issue.title.toLowerCase().includes(searchTerm.toLowerCase())
      const matchesStatus = status === "all" ? true : issue.status === status
      return matchesSearch && matchesStatus
    })
  }

  const openIssues = filterIssues("open")
  const closedIssues = filterIssues("closed")
  const allIssues = filterIssues("all")

  const handleCreateIssue = () => {
    // In a real app, you would send this to the server
    const newIssueObj: Issue = {
      id: `issue${Date.now()}`,
      number: mockIssues.length + 1,
      title: newIssue.title,
      status: "open",
      priority: "medium",
      assignees: newIssue.assignees.map((id) => mockUsers.find((user) => user.id === id) as UserType),
      labels: newIssue.labels.map((id) => mockLabels.find((label) => label.id === id) as LabelType),
      comments: 0,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      author: mockUsers[0], // Assuming current user
      milestone: newIssue.milestone || undefined,
      description: newIssue.description,
    }

    setIssues([newIssueObj, ...issues])
    setIsCreatingIssue(false)
    setNewIssue({
      title: "",
      description: "",
      assignees: [],
      labels: [],
      milestone: "",
    })
  }

  const handleCloseIssue = (issueId: string) => {
    setIssues(issues.map((issue) => (issue.id === issueId ? { ...issue, status: "closed" } : issue)))
    if (selectedIssue?.id === issueId) {
      setSelectedIssue({ ...selectedIssue, status: "closed" })
    }
  }

  const handleReopenIssue = (issueId: string) => {
    setIssues(issues.map((issue) => (issue.id === issueId ? { ...issue, status: "open" } : issue)))
    if (selectedIssue?.id === issueId) {
      setSelectedIssue({ ...selectedIssue, status: "open" })
    }
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    })
  }

  const getTimeAgo = (dateString: string) => {
    const date = new Date(dateString)
    const now = new Date()
    const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000)

    if (diffInSeconds < 60) return `${diffInSeconds} seconds ago`
    if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)} minutes ago`
    if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)} hours ago`
    if (diffInSeconds < 604800) return `${Math.floor(diffInSeconds / 86400)} days ago`
    return formatDate(dateString)
  }

  const getStatusIcon = (status: Issue["status"]) => {
    return status === "open" ? (
      <Circle className="h-4 w-4 text-green-500" />
    ) : (
      <CheckCircle2 className="h-4 w-4 text-purple-500" />
    )
  }

  const getPriorityIcon = (priority: Issue["priority"]) => {
    switch (priority) {
      case "urgent":
        return <AlertCircle className="h-4 w-4 text-red-500" />
      case "high":
        return <AlertCircle className="h-4 w-4 text-orange-500" />
      case "medium":
        return <Clock className="h-4 w-4 text-blue-500" />
      case "low":
        return <Clock className="h-4 w-4 text-green-500" />
      default:
        return null
    }
  }

  return (
    <div className="container py-6">
      <div className="mx-auto max-w-6xl">
        <h1 className="text-3xl font-bold mb-6">GitHub-style Issue Tracker Template</h1>
        <p className="text-muted-foreground mb-6">
          A complete issue tracking system inspired by GitHub's interface, with all the features you need to manage your
          project's issues.
        </p>

        <div className="border rounded-lg overflow-hidden bg-background shadow-sm">
          {/* Header with tabs and actions */}
          <div className="p-4 border-b flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <Tabs defaultValue="open" className="w-full">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <TabsList>
                  <TabsTrigger value="open" className="flex items-center gap-2">
                    <Circle className="h-4 w-4" />
                    Open <Badge variant="outline">{openIssues.length}</Badge>
                  </TabsTrigger>
                  <TabsTrigger value="closed" className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4" />
                    Closed <Badge variant="outline">{closedIssues.length}</Badge>
                  </TabsTrigger>
                </TabsList>

                <div className="flex items-center gap-2">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Search issues"
                      className="pl-9"
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                    />
                  </div>

                  <Dialog open={isCreatingIssue} onOpenChange={setIsCreatingIssue}>
                    <DialogTrigger asChild>
                      <Button>
                        <Plus className="h-4 w-4 mr-2" />
                        New Issue
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-2xl">
                      <DialogHeader>
                        <DialogTitle>Create New Issue</DialogTitle>
                        <DialogDescription>Fill out the form below to create a new issue.</DialogDescription>
                      </DialogHeader>
                      <div className="space-y-4 py-4">
                        <div className="space-y-2">
                          <Label htmlFor="title">Title</Label>
                          <Input
                            id="title"
                            placeholder="Issue title"
                            value={newIssue.title}
                            onChange={(e) => setNewIssue({ ...newIssue, title: e.target.value })}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="description">Description</Label>
                          <Textarea
                            id="description"
                            placeholder="Describe the issue in detail..."
                            rows={6}
                            value={newIssue.description}
                            onChange={(e) => setNewIssue({ ...newIssue, description: e.target.value })}
                          />
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label>Assignees</Label>
                            <div className="space-y-2">
                              {mockUsers.map((user) => (
                                <div key={user.id} className="flex items-center space-x-2">
                                  <Checkbox
                                    id={`user-${user.id}`}
                                    checked={newIssue.assignees.includes(user.id)}
                                    onCheckedChange={(checked) => {
                                      if (checked) {
                                        setNewIssue({
                                          ...newIssue,
                                          assignees: [...newIssue.assignees, user.id],
                                        })
                                      } else {
                                        setNewIssue({
                                          ...newIssue,
                                          assignees: newIssue.assignees.filter((id) => id !== user.id),
                                        })
                                      }
                                    }}
                                  />
                                  <Label htmlFor={`user-${user.id}`} className="flex items-center gap-2">
                                    <Avatar className="h-6 w-6">
                                      <AvatarImage src={user.avatar || "/placeholder.svg"} />
                                      <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                                    </Avatar>
                                    {user.name}
                                  </Label>
                                </div>
                              ))}
                            </div>
                          </div>
                          <div className="space-y-2">
                            <Label>Labels</Label>
                            <div className="space-y-2">
                              {mockLabels.map((label) => (
                                <div key={label.id} className="flex items-center space-x-2">
                                  <Checkbox
                                    id={`label-${label.id}`}
                                    checked={newIssue.labels.includes(label.id)}
                                    onCheckedChange={(checked) => {
                                      if (checked) {
                                        setNewIssue({
                                          ...newIssue,
                                          labels: [...newIssue.labels, label.id],
                                        })
                                      } else {
                                        setNewIssue({
                                          ...newIssue,
                                          labels: newIssue.labels.filter((id) => id !== label.id),
                                        })
                                      }
                                    }}
                                  />
                                  <Label htmlFor={`label-${label.id}`} className="flex items-center gap-2">
                                    <div
                                      className="h-3 w-3 rounded-full"
                                      style={{ backgroundColor: label.color }}
                                    ></div>
                                    {label.name}
                                  </Label>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="milestone">Milestone</Label>
                          <Select
                            value={newIssue.milestone}
                            onValueChange={(value) => setNewIssue({ ...newIssue, milestone: value })}
                          >
                            <SelectTrigger id="milestone">
                              <SelectValue placeholder="Select milestone" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="none">No milestone</SelectItem>
                              {mockMilestones.map((milestone) => (
                                <SelectItem key={milestone.id} value={milestone.title}>
                                  {milestone.title}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                      <DialogFooter>
                        <Button variant="outline" onClick={() => setIsCreatingIssue(false)}>
                          Cancel
                        </Button>
                        <Button onClick={handleCreateIssue} disabled={!newIssue.title}>
                          Create Issue
                        </Button>
                      </DialogFooter>
                    </DialogContent>
                  </Dialog>
                </div>
              </div>

              <div className="mt-4 border-b pb-2">
                <div className="flex items-center justify-between text-sm">
                  <Button variant="ghost" size="sm" className="text-muted-foreground">
                    <Filter className="h-4 w-4 mr-2" />
                    Filters
                    <ChevronDown className="h-4 w-4 ml-1" />
                  </Button>

                  <div className="flex items-center gap-2">
                    <Button variant="ghost" size="sm" className="text-muted-foreground">
                      <Tag className="h-4 w-4 mr-2" />
                      Labels
                      <ChevronDown className="h-4 w-4 ml-1" />
                    </Button>
                    <Button variant="ghost" size="sm" className="text-muted-foreground">
                      <Calendar className="h-4 w-4 mr-2" />
                      Milestones
                      <ChevronDown className="h-4 w-4 ml-1" />
                    </Button>
                    <Button variant="ghost" size="sm" className="text-muted-foreground">
                      <User className="h-4 w-4 mr-2" />
                      Assignee
                      <ChevronDown className="h-4 w-4 ml-1" />
                    </Button>
                    <Button variant="ghost" size="sm" className="text-muted-foreground">
                      <ArrowUpDown className="h-4 w-4 mr-2" />
                      Sort
                      <ChevronDown className="h-4 w-4 ml-1" />
                    </Button>
                  </div>
                </div>
              </div>

              <TabsContent value="open" className="mt-0">
                <ScrollArea className="h-[500px]">
                  <div className="divide-y">
                    {openIssues.length === 0 ? (
                      <div className="py-12 text-center">
                        <div className="mx-auto w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-4">
                          <CheckCircle2 className="h-8 w-8 text-muted-foreground" />
                        </div>
                        <h3 className="text-lg font-medium mb-1">No open issues</h3>
                        <p className="text-muted-foreground">There are no open issues in this project.</p>
                      </div>
                    ) : (
                      openIssues.map((issue) => (
                        <div
                          key={issue.id}
                          className="p-4 hover:bg-muted/50 cursor-pointer"
                          onClick={() => setSelectedIssue(issue)}
                        >
                          <div className="flex items-start gap-3">
                            <div className="pt-1">{getStatusIcon(issue.status)}</div>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-start justify-between">
                                <div>
                                  <h3 className="font-medium">
                                    {issue.title} <span className="text-muted-foreground">#{issue.number}</span>
                                  </h3>
                                  <p className="text-sm text-muted-foreground">
                                    Opened {getTimeAgo(issue.createdAt)} by {issue.author.name}
                                    {issue.milestone && (
                                      <>
                                        {" "}
                                        • <Calendar className="inline h-3 w-3" /> {issue.milestone}
                                      </>
                                    )}
                                  </p>
                                </div>
                                <div className="flex items-center gap-2">
                                  {issue.comments > 0 && (
                                    <div className="flex items-center text-muted-foreground">
                                      <MessageSquare className="h-4 w-4 mr-1" />
                                      <span className="text-xs">{issue.comments}</span>
                                    </div>
                                  )}
                                  {issue.assignees.length > 0 && (
                                    <div className="flex -space-x-2">
                                      {issue.assignees.map((assignee) => (
                                        <Avatar key={assignee.id} className="h-6 w-6 border-2 border-background">
                                          <AvatarImage src={assignee.avatar || "/placeholder.svg"} />
                                          <AvatarFallback>{assignee.name.charAt(0)}</AvatarFallback>
                                        </Avatar>
                                      ))}
                                    </div>
                                  )}
                                </div>
                              </div>
                              <div className="flex flex-wrap gap-2 mt-2">
                                {issue.labels.map((label) => (
                                  <Badge
                                    key={label.id}
                                    variant="outline"
                                    className="rounded-full"
                                    style={{
                                      backgroundColor: `${label.color}20`,
                                      color: label.color,
                                      borderColor: `${label.color}40`,
                                    }}
                                  >
                                    {label.name}
                                  </Badge>
                                ))}
                              </div>
                            </div>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </ScrollArea>
              </TabsContent>

              <TabsContent value="closed" className="mt-0">
                <ScrollArea className="h-[500px]">
                  <div className="divide-y">
                    {closedIssues.length === 0 ? (
                      <div className="py-12 text-center">
                        <div className="mx-auto w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-4">
                          <Circle className="h-8 w-8 text-muted-foreground" />
                        </div>
                        <h3 className="text-lg font-medium mb-1">No closed issues</h3>
                        <p className="text-muted-foreground">There are no closed issues in this project.</p>
                      </div>
                    ) : (
                      closedIssues.map((issue) => (
                        <div
                          key={issue.id}
                          className="p-4 hover:bg-muted/50 cursor-pointer"
                          onClick={() => setSelectedIssue(issue)}
                        >
                          <div className="flex items-start gap-3">
                            <div className="pt-1">{getStatusIcon(issue.status)}</div>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-start justify-between">
                                <div>
                                  <h3 className="font-medium">
                                    {issue.title} <span className="text-muted-foreground">#{issue.number}</span>
                                  </h3>
                                  <p className="text-sm text-muted-foreground">
                                    Closed {getTimeAgo(issue.updatedAt)} • Opened by {issue.author.name}
                                    {issue.milestone && (
                                      <>
                                        {" "}
                                        • <Calendar className="inline h-3 w-3" /> {issue.milestone}
                                      </>
                                    )}
                                  </p>
                                </div>
                                <div className="flex items-center gap-2">
                                  {issue.comments > 0 && (
                                    <div className="flex items-center text-muted-foreground">
                                      <MessageSquare className="h-4 w-4 mr-1" />
                                      <span className="text-xs">{issue.comments}</span>
                                    </div>
                                  )}
                                </div>
                              </div>
                              <div className="flex flex-wrap gap-2 mt-2">
                                {issue.labels.map((label) => (
                                  <Badge
                                    key={label.id}
                                    variant="outline"
                                    className="rounded-full"
                                    style={{
                                      backgroundColor: `${label.color}20`,
                                      color: label.color,
                                      borderColor: `${label.color}40`,
                                    }}
                                  >
                                    {label.name}
                                  </Badge>
                                ))}
                              </div>
                            </div>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </ScrollArea>
              </TabsContent>
            </Tabs>
          </div>
        </div>

        {/* Issue detail dialog */}
        <Dialog open={!!selectedIssue} onOpenChange={(open) => !open && setSelectedIssue(null)}>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-hidden flex flex-col">
            <DialogHeader>
              <div className="flex items-center justify-between">
                <DialogTitle className="flex items-center gap-2 text-xl">
                  {selectedIssue?.title} <span className="text-muted-foreground">#{selectedIssue?.number}</span>
                </DialogTitle>
                <div className="flex items-center gap-2">
                  <Badge variant={selectedIssue?.status === "open" ? "default" : "secondary"} className="rounded-full">
                    {selectedIssue?.status === "open" ? "Open" : "Closed"}
                  </Badge>
                  <Button variant="ghost" size="icon">
                    <Edit className="h-4 w-4" />
                  </Button>
                </div>
              </div>
              <DialogDescription>
                <div className="flex items-center gap-1">
                  <Avatar className="h-5 w-5">
                    <AvatarImage src={selectedIssue?.author.avatar || "/placeholder.svg"} />
                    <AvatarFallback>{selectedIssue?.author.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <span className="text-sm font-medium">{selectedIssue?.author.name}</span>
                  <span className="text-sm text-muted-foreground">
                    opened this issue {selectedIssue && getTimeAgo(selectedIssue.createdAt)} • {selectedIssue?.comments}{" "}
                    comments
                  </span>
                </div>
              </DialogDescription>
            </DialogHeader>

            <div className="flex flex-1 overflow-hidden">
              <div className="flex-1 overflow-y-auto pr-4">
                <div className="border rounded-lg p-4 mb-4">
                  <div className="prose prose-sm max-w-none">
                    {selectedIssue?.description ? (
                      <div
                        dangerouslySetInnerHTML={{
                          __html: selectedIssue.description.replace(/\n/g, "<br />"),
                        }}
                      />
                    ) : (
                      <p className="text-muted-foreground">No description provided.</p>
                    )}
                  </div>
                </div>

                <div className="border-t pt-4">
                  <h3 className="font-medium mb-2">Activity</h3>
                  <div className="space-y-4">
                    <div className="flex items-start gap-3">
                      <Avatar className="h-8 w-8">
                        <AvatarImage src="/placeholder.svg?height=32&width=32" />
                        <AvatarFallback>YO</AvatarFallback>
                      </Avatar>
                      <div className="flex-1 border rounded-lg p-3">
                        <Textarea
                          placeholder="Leave a comment..."
                          className="min-h-24 border-0 focus-visible:ring-0 p-0 shadow-none resize-none"
                        />
                        <div className="flex justify-end mt-2">
                          <Button>Comment</Button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="w-64 border-l pl-4 space-y-6">
                <div>
                  <h3 className="text-sm font-medium mb-2">Assignees</h3>
                  {selectedIssue?.assignees.length === 0 ? (
                    <p className="text-sm text-muted-foreground">No one assigned</p>
                  ) : (
                    <div className="space-y-2">
                      {selectedIssue?.assignees.map((assignee) => (
                        <div key={assignee.id} className="flex items-center gap-2">
                          <Avatar className="h-6 w-6">
                            <AvatarImage src={assignee.avatar || "/placeholder.svg"} />
                            <AvatarFallback>{assignee.name.charAt(0)}</AvatarFallback>
                          </Avatar>
                          <span className="text-sm">{assignee.name}</span>
                        </div>
                      ))}
                    </div>
                  )}
                  <Button variant="ghost" size="sm" className="mt-2">
                    <Plus className="h-3 w-3 mr-1" />
                    Add assignees
                  </Button>
                </div>

                <div>
                  <h3 className="text-sm font-medium mb-2">Labels</h3>
                  {selectedIssue?.labels.length === 0 ? (
                    <p className="text-sm text-muted-foreground">None yet</p>
                  ) : (
                    <div className="flex flex-wrap gap-2">
                      {selectedIssue?.labels.map((label) => (
                        <Badge
                          key={label.id}
                          variant="outline"
                          className="rounded-full"
                          style={{
                            backgroundColor: `${label.color}20`,
                            color: label.color,
                            borderColor: `${label.color}40`,
                          }}
                        >
                          {label.name}
                        </Badge>
                      ))}
                    </div>
                  )}
                  <Button variant="ghost" size="sm" className="mt-2">
                    <Plus className="h-3 w-3 mr-1" />
                    Add labels
                  </Button>
                </div>

                <div>
                  <h3 className="text-sm font-medium mb-2">Priority</h3>
                  <div className="flex items-center gap-2">
                    {getPriorityIcon(selectedIssue?.priority || "medium")}
                    <span className="text-sm capitalize">{selectedIssue?.priority || "Medium"}</span>
                  </div>
                  <Button variant="ghost" size="sm" className="mt-2">
                    <Plus className="h-3 w-3 mr-1" />
                    Change priority
                  </Button>
                </div>

                <div>
                  <h3 className="text-sm font-medium mb-2">Milestone</h3>
                  {selectedIssue?.milestone ? (
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4" />
                      <span className="text-sm">{selectedIssue.milestone}</span>
                    </div>
                  ) : (
                    <p className="text-sm text-muted-foreground">No milestone</p>
                  )}
                  <Button variant="ghost" size="sm" className="mt-2">
                    <Plus className="h-3 w-3 mr-1" />
                    Set milestone
                  </Button>
                </div>

                <div className="pt-4 border-t">
                  <Button
                    variant={selectedIssue?.status === "open" ? "destructive" : "default"}
                    size="sm"
                    className="w-full"
                    onClick={() =>
                      selectedIssue?.status === "open"
                        ? handleCloseIssue(selectedIssue.id)
                        : handleReopenIssue(selectedIssue.id)
                    }
                  >
                    {selectedIssue?.status === "open" ? (
                      <>
                        <CheckCircle2 className="h-4 w-4 mr-2" />
                        Close issue
                      </>
                    ) : (
                      <>
                        <Circle className="h-4 w-4 mr-2" />
                        Reopen issue
                      </>
                    )}
                  </Button>
                </div>
              </div>
            </div>
          </DialogContent>
        </Dialog>

        <div className="mt-8 space-y-4">
          <h2 className="text-2xl font-bold">Features</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <div className="border rounded-lg p-4">
              <h3 className="font-medium mb-2">Issue Management</h3>
              <p className="text-sm text-muted-foreground">
                Create, view, edit, and close issues with a comprehensive tracking system.
              </p>
            </div>
            <div className="border rounded-lg p-4">
              <h3 className="font-medium mb-2">Labels & Categorization</h3>
              <p className="text-sm text-muted-foreground">
                Organize issues with custom labels, priorities, and milestones.
              </p>
            </div>
            <div className="border rounded-lg p-4">
              <h3 className="font-medium mb-2">Assignees</h3>
              <p className="text-sm text-muted-foreground">
                Assign issues to team members and track ownership of tasks.
              </p>
            </div>
            <div className="border rounded-lg p-4">
              <h3 className="font-medium mb-2">Comments & Discussion</h3>
              <p className="text-sm text-muted-foreground">
                Collaborate on issues with threaded comments and rich text formatting.
              </p>
            </div>
            <div className="border rounded-lg p-4">
              <h3 className="font-medium mb-2">Search & Filtering</h3>
              <p className="text-sm text-muted-foreground">
                Find issues quickly with powerful search and filtering options.
              </p>
            </div>
            <div className="border rounded-lg p-4">
              <h3 className="font-medium mb-2">Milestones</h3>
              <p className="text-sm text-muted-foreground">
                Group issues into milestones for better project planning and tracking.
              </p>
            </div>
            <div className="border rounded-lg p-4">
              <h3 className="font-medium mb-2">Status Tracking</h3>
              <p className="text-sm text-muted-foreground">
                Track issue status (open/closed) and view progress at a glance.
              </p>
            </div>
            <div className="border rounded-lg p-4">
              <h3 className="font-medium mb-2">Priority Levels</h3>
              <p className="text-sm text-muted-foreground">Set and visualize issue priorities from low to urgent.</p>
            </div>
            <div className="border rounded-lg p-4">
              <h3 className="font-medium mb-2">Activity Timeline</h3>
              <p className="text-sm text-muted-foreground">
                View a chronological history of actions and comments on each issue.
              </p>
            </div>
            <div className="border rounded-lg p-4">
              <h3 className="font-medium mb-2">Markdown Support</h3>
              <p className="text-sm text-muted-foreground">
                Format issue descriptions and comments with Markdown syntax.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
