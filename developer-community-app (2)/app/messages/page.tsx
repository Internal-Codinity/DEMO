"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Search, MessageSquare, Users, Plus, Pin, Archive, Star, CheckCircle2 } from "lucide-react"
import { toast } from "@/components/ui/use-toast"
import { Toaster } from "@/components/ui/toaster"
import Link from "next/link"
import { formatDistanceToNow } from "date-fns"

interface Conversation {
  id: string
  type: "direct" | "group"
  name: string
  avatar: string
  lastMessage: {
    content: string
    sender: string
    timestamp: Date
    isRead: boolean
  }
  participants: {
    id: string
    name: string
    avatar: string
    status: "online" | "offline" | "away"
  }[]
  unreadCount: number
  isPinned: boolean
  isArchived: boolean
  isStarred: boolean
}

const mockConversations: Conversation[] = [
  {
    id: "1",
    type: "direct",
    name: "Alice Chen",
    avatar: "/placeholder.svg?height=40&width=40",
    lastMessage: {
      content: "Thanks for the code review! I'll implement those changes.",
      sender: "Alice Chen",
      timestamp: new Date(Date.now() - 30 * 60 * 1000), // 30 minutes ago
      isRead: false,
    },
    participants: [
      {
        id: "alice",
        name: "Alice Chen",
        avatar: "/placeholder.svg?height=40&width=40",
        status: "online",
      },
    ],
    unreadCount: 2,
    isPinned: true,
    isArchived: false,
    isStarred: false,
  },
  {
    id: "2",
    type: "group",
    name: "React Team",
    avatar: "/placeholder.svg?height=40&width=40",
    lastMessage: {
      content: "Bob: The new component library is ready for testing",
      sender: "Bob Smith",
      timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
      isRead: true,
    },
    participants: [
      {
        id: "bob",
        name: "Bob Smith",
        avatar: "/placeholder.svg?height=40&width=40",
        status: "online",
      },
      {
        id: "charlie",
        name: "Charlie Davis",
        avatar: "/placeholder.svg?height=40&width=40",
        status: "away",
      },
      {
        id: "diana",
        name: "Diana Lee",
        avatar: "/placeholder.svg?height=40&width=40",
        status: "offline",
      },
    ],
    unreadCount: 0,
    isPinned: false,
    isArchived: false,
    isStarred: true,
  },
  {
    id: "3",
    type: "direct",
    name: "Charlie Davis",
    avatar: "/placeholder.svg?height=40&width=40",
    lastMessage: {
      content: "Can you help me with the TypeScript configuration?",
      sender: "Charlie Davis",
      timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000), // 1 day ago
      isRead: true,
    },
    participants: [
      {
        id: "charlie",
        name: "Charlie Davis",
        avatar: "/placeholder.svg?height=40&width=40",
        status: "offline",
      },
    ],
    unreadCount: 0,
    isPinned: false,
    isArchived: false,
    isStarred: false,
  },
]

export default function MessagesPage() {
  const [conversations, setConversations] = useState<Conversation[]>(mockConversations)
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedTab, setSelectedTab] = useState("all")

  const filteredConversations = conversations
    .filter((conv) => {
      const matchesSearch =
        conv.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        conv.lastMessage.content.toLowerCase().includes(searchTerm.toLowerCase())

      switch (selectedTab) {
        case "unread":
          return matchesSearch && conv.unreadCount > 0
        case "pinned":
          return matchesSearch && conv.isPinned
        case "starred":
          return matchesSearch && conv.isStarred
        case "archived":
          return matchesSearch && conv.isArchived
        default:
          return matchesSearch && !conv.isArchived
      }
    })
    .sort((a, b) => {
      // Sort by pinned first, then by last message time
      if (a.isPinned && !b.isPinned) return -1
      if (!a.isPinned && b.isPinned) return 1
      return b.lastMessage.timestamp.getTime() - a.lastMessage.timestamp.getTime()
    })

  const handleTogglePin = (conversationId: string) => {
    setConversations((prev) =>
      prev.map((conv) => {
        if (conv.id === conversationId) {
          const newIsPinned = !conv.isPinned
          toast({
            title: newIsPinned ? "Conversation Pinned" : "Conversation Unpinned",
            description: `${conv.name} has been ${newIsPinned ? "pinned" : "unpinned"}.`,
          })
          return { ...conv, isPinned: newIsPinned }
        }
        return conv
      }),
    )
  }

  const handleToggleStar = (conversationId: string) => {
    setConversations((prev) =>
      prev.map((conv) => {
        if (conv.id === conversationId) {
          const newIsStarred = !conv.isStarred
          return { ...conv, isStarred: newIsStarred }
        }
        return conv
      }),
    )
  }

  const handleArchive = (conversationId: string) => {
    setConversations((prev) =>
      prev.map((conv) => {
        if (conv.id === conversationId) {
          toast({
            title: "Conversation Archived",
            description: `${conv.name} has been archived.`,
          })
          return { ...conv, isArchived: true }
        }
        return conv
      }),
    )
  }

  const handleMarkAsRead = (conversationId: string) => {
    setConversations((prev) =>
      prev.map((conv) => {
        if (conv.id === conversationId) {
          return {
            ...conv,
            unreadCount: 0,
            lastMessage: { ...conv.lastMessage, isRead: true },
          }
        }
        return conv
      }),
    )
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "online":
        return "bg-green-500"
      case "away":
        return "bg-yellow-500"
      default:
        return "bg-gray-400"
    }
  }

  const totalUnread = conversations.reduce((sum, conv) => sum + conv.unreadCount, 0)

  return (
    <div className="container py-6 space-y-6">
      <Toaster />

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">Messages</h1>
          <p className="text-muted-foreground">
            {totalUnread > 0 ? `${totalUnread} unread messages` : "All caught up!"}
          </p>
        </div>

        <Button>
          <Plus className="h-4 w-4 mr-2" />
          New Message
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1 space-y-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search conversations..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-9"
            />
          </div>

          <Tabs value={selectedTab} onValueChange={setSelectedTab}>
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="all">All</TabsTrigger>
              <TabsTrigger value="unread">
                Unread {totalUnread > 0 && <Badge className="ml-1">{totalUnread}</Badge>}
              </TabsTrigger>
            </TabsList>

            <div className="flex gap-2 mt-2">
              <Button
                variant={selectedTab === "pinned" ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedTab("pinned")}
              >
                <Pin className="h-3 w-3 mr-1" />
                Pinned
              </Button>
              <Button
                variant={selectedTab === "starred" ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedTab("starred")}
              >
                <Star className="h-3 w-3 mr-1" />
                Starred
              </Button>
              <Button
                variant={selectedTab === "archived" ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedTab("archived")}
              >
                <Archive className="h-3 w-3 mr-1" />
                Archived
              </Button>
            </div>

            <TabsContent value={selectedTab} className="mt-4">
              <div className="space-y-2">
                {filteredConversations.length === 0 ? (
                  <Card>
                    <CardContent className="flex flex-col items-center justify-center py-8">
                      <MessageSquare className="h-8 w-8 text-muted-foreground mb-2" />
                      <p className="text-muted-foreground text-center">
                        {searchTerm ? "No conversations found" : "No conversations yet"}
                      </p>
                    </CardContent>
                  </Card>
                ) : (
                  filteredConversations.map((conversation) => (
                    <Card
                      key={conversation.id}
                      className={`cursor-pointer transition-colors hover:bg-muted/50 ${
                        conversation.unreadCount > 0 ? "border-primary" : ""
                      }`}
                    >
                      <CardContent className="p-4">
                        <div className="flex items-start justify-between">
                          <Link href={`/messages/${conversation.id}`} className="flex items-start space-x-3 flex-1">
                            <div className="relative">
                              <Avatar className="h-10 w-10">
                                <AvatarImage src={conversation.avatar || "/placeholder.svg"} alt={conversation.name} />
                                <AvatarFallback>{conversation.name.charAt(0)}</AvatarFallback>
                              </Avatar>

                              {conversation.type === "direct" && (
                                <div
                                  className={`absolute -bottom-1 -right-1 h-3 w-3 rounded-full border-2 border-background ${getStatusColor(
                                    conversation.participants[0]?.status,
                                  )}`}
                                />
                              )}

                              {conversation.type === "group" && (
                                <div className="absolute -bottom-1 -right-1 h-3 w-3 rounded-full bg-primary border-2 border-background flex items-center justify-center">
                                  <Users className="h-2 w-2 text-white" />
                                </div>
                              )}
                            </div>

                            <div className="flex-1 min-w-0">
                              <div className="flex items-center justify-between">
                                <div className="flex items-center space-x-2">
                                  <h3
                                    className={`font-medium truncate ${
                                      conversation.unreadCount > 0 ? "font-semibold" : ""
                                    }`}
                                  >
                                    {conversation.name}
                                  </h3>

                                  {conversation.isPinned && <Pin className="h-3 w-3 text-muted-foreground" />}

                                  {conversation.isStarred && <Star className="h-3 w-3 text-yellow-500 fill-current" />}
                                </div>

                                <div className="flex items-center space-x-2">
                                  <span className="text-xs text-muted-foreground">
                                    {formatDistanceToNow(conversation.lastMessage.timestamp, { addSuffix: true })}
                                  </span>

                                  {conversation.unreadCount > 0 && (
                                    <Badge className="rounded-full h-5 w-5 p-0 flex items-center justify-center text-xs">
                                      {conversation.unreadCount}
                                    </Badge>
                                  )}
                                </div>
                              </div>

                              <p
                                className={`text-sm text-muted-foreground truncate mt-1 ${
                                  conversation.unreadCount > 0 ? "font-medium text-foreground" : ""
                                }`}
                              >
                                {conversation.lastMessage.content}
                              </p>

                              {conversation.type === "group" && (
                                <div className="flex items-center space-x-1 mt-2">
                                  <div className="flex -space-x-1">
                                    {conversation.participants.slice(0, 3).map((participant) => (
                                      <Avatar key={participant.id} className="h-4 w-4 border border-background">
                                        <AvatarImage
                                          src={participant.avatar || "/placeholder.svg"}
                                          alt={participant.name}
                                        />
                                        <AvatarFallback className="text-xs">
                                          {participant.name.charAt(0)}
                                        </AvatarFallback>
                                      </Avatar>
                                    ))}
                                  </div>
                                  <span className="text-xs text-muted-foreground">
                                    {conversation.participants.length} members
                                  </span>
                                </div>
                              )}
                            </div>
                          </Link>

                          <div className="flex items-center space-x-1 ml-2">
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={(e) => {
                                e.preventDefault()
                                handleTogglePin(conversation.id)
                              }}
                            >
                              <Pin className={`h-3 w-3 ${conversation.isPinned ? "text-primary" : ""}`} />
                            </Button>

                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={(e) => {
                                e.preventDefault()
                                handleToggleStar(conversation.id)
                              }}
                            >
                              <Star
                                className={`h-3 w-3 ${conversation.isStarred ? "text-yellow-500 fill-current" : ""}`}
                              />
                            </Button>

                            {conversation.unreadCount > 0 && (
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={(e) => {
                                  e.preventDefault()
                                  handleMarkAsRead(conversation.id)
                                }}
                              >
                                <CheckCircle2 className="h-3 w-3" />
                              </Button>
                            )}
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))
                )}
              </div>
            </TabsContent>
          </Tabs>
        </div>

        <div className="lg:col-span-2">
          <Card className="h-[600px]">
            <CardContent className="flex flex-col items-center justify-center h-full">
              <MessageSquare className="h-12 w-12 text-muted-foreground mb-4" />
              <h3 className="text-lg font-medium mb-2">Select a conversation</h3>
              <p className="text-muted-foreground text-center">
                Choose a conversation from the sidebar to start messaging
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
