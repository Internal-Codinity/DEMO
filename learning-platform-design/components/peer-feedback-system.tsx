"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { MessageSquare, Users, Send, Search, ThumbsUp, Eye, Calendar } from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import { CommunityFeedbackDialog } from "./community-feedback-dialog"

interface PeerRequest {
  id: string
  author: {
    name: string
    avatar?: string
    level: number
    reputation: number
  }
  title: string
  description: string
  type: "code-review" | "roadmap-feedback" | "project-help" | "mentorship"
  tags: string[]
  urgency: "low" | "medium" | "high"
  responses: number
  views: number
  createdAt: Date
  status: "open" | "in-progress" | "resolved"
}

interface MyRequest {
  id: string
  title: string
  type: string
  status: "open" | "in-progress" | "resolved"
  responses: number
  createdAt: Date
}

export function PeerFeedbackSystem() {
  const { toast } = useToast()

  const [requests, setRequests] = useState<PeerRequest[]>([
    {
      id: "1",
      author: {
        name: "Sarah Chen",
        avatar: "/placeholder.svg",
        level: 5,
        reputation: 1250,
      },
      title: "Need feedback on my React portfolio project",
      description:
        "I've built a portfolio website using React and would love some feedback on the code structure and design choices.",
      type: "code-review",
      tags: ["React", "Portfolio", "Frontend"],
      urgency: "medium",
      responses: 3,
      views: 24,
      createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000),
      status: "open",
    },
    {
      id: "2",
      author: {
        name: "Alex Rodriguez",
        level: 3,
        reputation: 890,
      },
      title: "Is my full-stack roadmap realistic for 6 months?",
      description: "I'm planning to transition to full-stack development. Can someone review my learning roadmap?",
      type: "roadmap-feedback",
      tags: ["Full-Stack", "Career", "Planning"],
      urgency: "low",
      responses: 7,
      views: 45,
      createdAt: new Date(Date.now() - 5 * 60 * 60 * 1000),
      status: "in-progress",
    },
    {
      id: "3",
      author: {
        name: "Maya Patel",
        level: 2,
        reputation: 567,
      },
      title: "Stuck on authentication implementation",
      description: "Having trouble implementing JWT authentication in my Node.js app. Any help would be appreciated!",
      type: "project-help",
      tags: ["Node.js", "Authentication", "JWT"],
      urgency: "high",
      responses: 1,
      views: 12,
      createdAt: new Date(Date.now() - 30 * 60 * 1000),
      status: "open",
    },
  ])

  const [myRequests] = useState<MyRequest[]>([
    {
      id: "my-1",
      title: "Feedback on my JavaScript learning path",
      type: "roadmap-feedback",
      status: "resolved",
      responses: 5,
      createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
    },
    {
      id: "my-2",
      title: "Code review for my e-commerce project",
      type: "code-review",
      status: "in-progress",
      responses: 2,
      createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
    },
  ])

  const [searchQuery, setSearchQuery] = useState("")
  const [selectedType, setSelectedType] = useState("all")
  const [selectedUrgency, setSelectedUrgency] = useState("all")
  const [feedbackDialogOpen, setFeedbackDialogOpen] = useState(false)
  const [selectedRequest, setSelectedRequest] = useState<PeerRequest | null>(null)

  // New request form state
  const [newRequestTitle, setNewRequestTitle] = useState("")
  const [newRequestDescription, setNewRequestDescription] = useState("")
  const [newRequestType, setNewRequestType] = useState("")
  const [newRequestUrgency, setNewRequestUrgency] = useState("medium")
  const [newRequestTags, setNewRequestTags] = useState("")

  const filteredRequests = requests.filter((request) => {
    const matchesSearch =
      request.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      request.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      request.tags.some((tag) => tag.toLowerCase().includes(searchQuery.toLowerCase()))

    const matchesType = selectedType === "all" || request.type === selectedType
    const matchesUrgency = selectedUrgency === "all" || request.urgency === selectedUrgency

    return matchesSearch && matchesType && matchesUrgency
  })

  const handleSubmitRequest = (e: React.FormEvent) => {
    e.preventDefault()

    if (!newRequestTitle.trim() || !newRequestDescription.trim() || !newRequestType) {
      toast({
        title: "Error",
        description: "Please fill in all required fields",
        variant: "destructive",
      })
      return
    }

    const newRequest: PeerRequest = {
      id: `request-${Date.now()}`,
      author: {
        name: "You",
        level: 4,
        reputation: 750,
      },
      title: newRequestTitle.trim(),
      description: newRequestDescription.trim(),
      type: newRequestType as any,
      tags: newRequestTags
        .split(",")
        .map((tag) => tag.trim())
        .filter(Boolean),
      urgency: newRequestUrgency as any,
      responses: 0,
      views: 0,
      createdAt: new Date(),
      status: "open",
    }

    setRequests((prev) => [newRequest, ...prev])

    toast({
      title: "Request Posted! 📢",
      description: "Your request has been posted to the community",
    })

    // Reset form
    setNewRequestTitle("")
    setNewRequestDescription("")
    setNewRequestType("")
    setNewRequestUrgency("medium")
    setNewRequestTags("")
  }

  const handleRespondToRequest = (requestId: string) => {
    const request = requests.find((r) => r.id === requestId)
    if (request) {
      setSelectedRequest(request)
      setFeedbackDialogOpen(true)
    }
  }

  const handleSubmitFeedback = (feedback: any) => {
    setRequests((prev) =>
      prev.map((request) =>
        request.id === selectedRequest?.id ? { ...request, responses: request.responses + 1 } : request,
      ),
    )
  }

  const getTypeColor = (type: string) => {
    switch (type) {
      case "code-review":
        return "bg-blue-100 text-blue-800"
      case "roadmap-feedback":
        return "bg-green-100 text-green-800"
      case "project-help":
        return "bg-red-100 text-red-800"
      case "mentorship":
        return "bg-purple-100 text-purple-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getUrgencyColor = (urgency: string) => {
    switch (urgency) {
      case "high":
        return "border-red-500 bg-red-50"
      case "medium":
        return "border-yellow-500 bg-yellow-50"
      case "low":
        return "border-green-500 bg-green-50"
      default:
        return "border-gray-500 bg-gray-50"
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "open":
        return "text-green-600"
      case "in-progress":
        return "text-yellow-600"
      case "resolved":
        return "text-gray-600"
      default:
        return "text-gray-600"
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Peer Feedback</h2>
          <p className="text-muted-foreground">Get help from the community and help others learn</p>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="outline" className="gap-1">
            <Users className="h-4 w-4" />
            {requests.length} Active Requests
          </Badge>
        </div>
      </div>

      <Tabs defaultValue="browse">
        <TabsList>
          <TabsTrigger value="browse">Browse Requests</TabsTrigger>
          <TabsTrigger value="my-requests">My Requests</TabsTrigger>
          <TabsTrigger value="create">Create Request</TabsTrigger>
        </TabsList>

        <TabsContent value="browse" className="space-y-4">
          {/* Filters */}
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search requests..."
                className="pl-8"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            <Select value={selectedType} onValueChange={setSelectedType}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                <SelectItem value="code-review">Code Review</SelectItem>
                <SelectItem value="roadmap-feedback">Roadmap Feedback</SelectItem>
                <SelectItem value="project-help">Project Help</SelectItem>
                <SelectItem value="mentorship">Mentorship</SelectItem>
              </SelectContent>
            </Select>

            <Select value={selectedUrgency} onValueChange={setSelectedUrgency}>
              <SelectTrigger className="w-[150px]">
                <SelectValue placeholder="Urgency" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Urgency</SelectItem>
                <SelectItem value="high">High</SelectItem>
                <SelectItem value="medium">Medium</SelectItem>
                <SelectItem value="low">Low</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Requests List */}
          <div className="space-y-4">
            {filteredRequests.map((request) => (
              <Card key={request.id} className={`${getUrgencyColor(request.urgency)} border-l-4`}>
                <CardHeader className="pb-2">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <Badge className={getTypeColor(request.type)}>{request.type.replace("-", " ")}</Badge>
                        <Badge variant="outline" className={getStatusColor(request.status)}>
                          {request.status}
                        </Badge>
                        <Badge variant="outline" className="capitalize">
                          {request.urgency} priority
                        </Badge>
                      </div>
                      <CardTitle className="text-lg">{request.title}</CardTitle>
                      <CardDescription>{request.description}</CardDescription>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Avatar className="h-6 w-6">
                        <AvatarImage src={request.author.avatar || "/placeholder.svg"} />
                        <AvatarFallback>{request.author.name.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <span>{request.author.name}</span>
                      <Badge variant="outline" className="text-xs">
                        Lvl {request.author.level}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-1">
                      <MessageSquare className="h-3 w-3" />
                      {request.responses} responses
                    </div>
                    <div className="flex items-center gap-1">
                      <Eye className="h-3 w-3" />
                      {request.views} views
                    </div>
                    <div className="flex items-center gap-1">
                      <Calendar className="h-3 w-3" />
                      {request.createdAt.toLocaleTimeString()}
                    </div>
                  </div>
                </CardHeader>

                <CardContent>
                  <div className="flex items-center justify-between">
                    <div className="flex flex-wrap gap-1">
                      {request.tags.map((tag) => (
                        <Badge key={tag} variant="secondary" className="text-xs">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                    <div className="flex items-center gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        className="gap-1"
                        onClick={() => handleRespondToRequest(request.id)}
                      >
                        <MessageSquare className="h-3 w-3" />
                        Respond
                      </Button>
                      <Button variant="ghost" size="sm" className="gap-1">
                        <ThumbsUp className="h-3 w-3" />
                        Helpful
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}

            {filteredRequests.length === 0 && (
              <div className="text-center py-8">
                <MessageSquare className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground">No requests found matching your criteria</p>
              </div>
            )}
          </div>
        </TabsContent>

        <TabsContent value="my-requests" className="space-y-4">
          <div className="space-y-4">
            {myRequests.map((request) => (
              <Card key={request.id}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="text-lg">{request.title}</CardTitle>
                      <div className="flex items-center gap-2 mt-1">
                        <Badge className={getTypeColor(request.type)}>{request.type.replace("-", " ")}</Badge>
                        <Badge variant="outline" className={getStatusColor(request.status)}>
                          {request.status}
                        </Badge>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm text-muted-foreground">{request.responses} responses</div>
                      <div className="text-xs text-muted-foreground">{request.createdAt.toLocaleDateString()}</div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="flex justify-end gap-2">
                    <Button variant="outline" size="sm">
                      View Responses
                    </Button>
                    <Button variant="outline" size="sm">
                      Edit
                    </Button>
                    {request.status === "open" && (
                      <Button variant="outline" size="sm">
                        Mark Resolved
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}

            {myRequests.length === 0 && (
              <div className="text-center py-8">
                <MessageSquare className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground">You haven't created any requests yet</p>
                <Button className="mt-4" onClick={() => {}}>
                  Create Your First Request
                </Button>
              </div>
            )}
          </div>
        </TabsContent>

        <TabsContent value="create" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Create New Request</CardTitle>
              <CardDescription>Ask the community for help with your learning journey</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmitRequest} className="space-y-4">
                <div className="grid gap-2">
                  <label htmlFor="title" className="text-sm font-medium">
                    Title *
                  </label>
                  <Input
                    id="title"
                    value={newRequestTitle}
                    onChange={(e) => setNewRequestTitle(e.target.value)}
                    placeholder="Brief description of what you need help with"
                  />
                </div>

                <div className="grid gap-2">
                  <label htmlFor="type" className="text-sm font-medium">
                    Request Type *
                  </label>
                  <Select value={newRequestType} onValueChange={setNewRequestType}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select request type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="code-review">Code Review</SelectItem>
                      <SelectItem value="roadmap-feedback">Roadmap Feedback</SelectItem>
                      <SelectItem value="project-help">Project Help</SelectItem>
                      <SelectItem value="mentorship">Mentorship</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="grid gap-2">
                  <label htmlFor="description" className="text-sm font-medium">
                    Description *
                  </label>
                  <Textarea
                    id="description"
                    value={newRequestDescription}
                    onChange={(e) => setNewRequestDescription(e.target.value)}
                    placeholder="Provide detailed information about what you need help with"
                    className="min-h-[120px]"
                  />
                </div>

                <div className="grid gap-2">
                  <label htmlFor="urgency" className="text-sm font-medium">
                    Urgency
                  </label>
                  <Select value={newRequestUrgency} onValueChange={setNewRequestUrgency}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="low">Low - Can wait a few days</SelectItem>
                      <SelectItem value="medium">Medium - Would like help soon</SelectItem>
                      <SelectItem value="high">High - Need help urgently</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="grid gap-2">
                  <label htmlFor="tags" className="text-sm font-medium">
                    Tags (comma separated)
                  </label>
                  <Input
                    id="tags"
                    value={newRequestTags}
                    onChange={(e) => setNewRequestTags(e.target.value)}
                    placeholder="e.g., React, JavaScript, Portfolio"
                  />
                </div>

                <Button type="submit" className="w-full gap-2">
                  <Send className="h-4 w-4" />
                  Post Request
                </Button>
              </form>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Feedback Dialog */}
      {selectedRequest && (
        <CommunityFeedbackDialog
          open={feedbackDialogOpen}
          onOpenChange={setFeedbackDialogOpen}
          targetTitle={selectedRequest.title}
          targetType="roadmap"
          existingFeedback={[]}
          onSubmitFeedback={handleSubmitFeedback}
        />
      )}
    </div>
  )
}
