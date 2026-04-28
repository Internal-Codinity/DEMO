"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import {
  Search,
  Phone,
  Video,
  MoreVertical,
  Smile,
  Paperclip,
  Mic,
  Send,
  ImageIcon,
  FileText,
  MapPin,
  ChevronLeft,
  Check,
  CheckCheck,
  Clock,
  Edit,
  Trash2,
  Forward,
  Reply,
  Star,
  X,
  Users,
  Bell,
  UserPlus,
  LogOut,
  Settings,
  MessageSquare,
} from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Textarea } from "@/components/ui/textarea"
import { Switch } from "@/components/ui/switch"
import { Separator } from "@/components/ui/separator"
import { ScrollArea } from "@/components/ui/scroll-area"

interface Message {
  id: string
  content: string
  timestamp: string
  sender: {
    id: string
    name: string
    avatar: string
  }
  status: "sent" | "delivered" | "read" | "pending"
  isEdited: boolean
  attachments?: {
    type: "image" | "document" | "location" | "audio"
    url: string
    name?: string
    size?: string
  }[]
  reactions?: {
    emoji: string
    users: string[]
  }[]
  replyTo?: {
    id: string
    content: string
    sender: string
  }
}

interface Chat {
  id: string
  name: string
  avatar: string
  lastMessage: string
  timestamp: string
  unreadCount: number
  isGroup: boolean
  members?: {
    id: string
    name: string
    avatar: string
    status: "online" | "offline" | "typing"
    lastSeen?: string
    isAdmin?: boolean
  }[]
  description?: string
  createdAt?: string
}

// Mock data
const mockChats: Chat[] = [
  {
    id: "chat1",
    name: "Frontend Developers",
    avatar: "/placeholder.svg?height=40&width=40",
    lastMessage: "Alice: Has anyone tried the new React 19 alpha?",
    timestamp: "10:30 AM",
    unreadCount: 3,
    isGroup: true,
    members: [
      {
        id: "user1",
        name: "Alice Chen",
        avatar: "/placeholder.svg?height=40&width=40",
        status: "online",
        isAdmin: true,
      },
      {
        id: "user2",
        name: "Bob Smith",
        avatar: "/placeholder.svg?height=40&width=40",
        status: "typing",
        lastSeen: "Today at 10:25 AM",
      },
      {
        id: "user3",
        name: "Charlie Davis",
        avatar: "/placeholder.svg?height=40&width=40",
        status: "offline",
        lastSeen: "Yesterday at 8:15 PM",
      },
      {
        id: "user4",
        name: "Diana Lee",
        avatar: "/placeholder.svg?height=40&width=40",
        status: "online",
      },
      {
        id: "user5",
        name: "Ethan Wilson",
        avatar: "/placeholder.svg?height=40&width=40",
        status: "offline",
        lastSeen: "Yesterday at 11:30 PM",
      },
    ],
    description: "A group for frontend developers to discuss the latest technologies and best practices.",
    createdAt: "January 15, 2023",
  },
  {
    id: "chat2",
    name: "Backend Wizards",
    avatar: "/placeholder.svg?height=40&width=40",
    lastMessage: "Bob: Let's discuss the new database schema",
    timestamp: "Yesterday",
    unreadCount: 0,
    isGroup: true,
    members: [
      {
        id: "user2",
        name: "Bob Smith",
        avatar: "/placeholder.svg?height=40&width=40",
        status: "typing",
        lastSeen: "Today at 10:25 AM",
        isAdmin: true,
      },
      {
        id: "user3",
        name: "Charlie Davis",
        avatar: "/placeholder.svg?height=40&width=40",
        status: "offline",
        lastSeen: "Yesterday at 8:15 PM",
      },
      {
        id: "user6",
        name: "Frank Johnson",
        avatar: "/placeholder.svg?height=40&width=40",
        status: "online",
      },
    ],
    description: "A group for backend developers to discuss databases, APIs, and server architecture.",
    createdAt: "February 3, 2023",
  },
  {
    id: "chat3",
    name: "Charlie Davis",
    avatar: "/placeholder.svg?height=40&width=40",
    lastMessage: "Can you review my PR?",
    timestamp: "Monday",
    unreadCount: 0,
    isGroup: false,
  },
  {
    id: "chat4",
    name: "DevOps Team",
    avatar: "/placeholder.svg?height=40&width=40",
    lastMessage: "Diana: The new CI pipeline is ready for testing",
    timestamp: "3/12/2023",
    unreadCount: 5,
    isGroup: true,
    members: [
      {
        id: "user4",
        name: "Diana Lee",
        avatar: "/placeholder.svg?height=40&width=40",
        status: "online",
        isAdmin: true,
      },
      {
        id: "user5",
        name: "Ethan Wilson",
        avatar: "/placeholder.svg?height=40&width=40",
        status: "offline",
        lastSeen: "Yesterday at 11:30 PM",
      },
      {
        id: "user7",
        name: "Grace Kim",
        avatar: "/placeholder.svg?height=40&width=40",
        status: "offline",
        lastSeen: "Today at 9:00 AM",
      },
    ],
    description: "Coordinating deployments, infrastructure, and CI/CD pipelines.",
    createdAt: "March 10, 2023",
  },
  {
    id: "chat5",
    name: "Diana Lee",
    avatar: "/placeholder.svg?height=40&width=40",
    lastMessage: "Meeting at 3pm?",
    timestamp: "3/10/2023",
    unreadCount: 0,
    isGroup: false,
  },
]

const mockMessages: Record<string, Message[]> = {
  chat1: [
    {
      id: "msg1",
      content: "Has anyone tried the new React 19 alpha?",
      timestamp: "10:15 AM",
      sender: {
        id: "user1",
        name: "Alice Chen",
        avatar: "/placeholder.svg?height=40&width=40",
      },
      status: "read",
      isEdited: false,
    },
    {
      id: "msg2",
      content: "Not yet, but I heard it has some great performance improvements!",
      timestamp: "10:18 AM",
      sender: {
        id: "user2",
        name: "Bob Smith",
        avatar: "/placeholder.svg?height=40&width=40",
      },
      status: "read",
      isEdited: false,
    },
    {
      id: "msg3",
      content: "I've been testing it on a side project. The new compiler is amazing!",
      timestamp: "10:20 AM",
      sender: {
        id: "user3",
        name: "Charlie Davis",
        avatar: "/placeholder.svg?height=40&width=40",
      },
      status: "read",
      isEdited: true,
      reactions: [
        {
          emoji: "👍",
          users: ["user1", "user2"],
        },
        {
          emoji: "🚀",
          users: ["user4"],
        },
      ],
    },
    {
      id: "msg4",
      content: "Here's a screenshot of the performance comparison:",
      timestamp: "10:22 AM",
      sender: {
        id: "user3",
        name: "Charlie Davis",
        avatar: "/placeholder.svg?height=40&width=40",
      },
      status: "read",
      isEdited: false,
      attachments: [
        {
          type: "image",
          url: "/placeholder.svg?height=300&width=400",
          name: "react-performance.png",
        },
      ],
    },
    {
      id: "msg5",
      content: "I'm organizing a workshop next week to explore the new features. Anyone interested?",
      timestamp: "10:25 AM",
      sender: {
        id: "user1",
        name: "Alice Chen",
        avatar: "/placeholder.svg?height=40&width=40",
      },
      status: "delivered",
      isEdited: false,
    },
    {
      id: "msg6",
      content: "Count me in!",
      timestamp: "10:28 AM",
      sender: {
        id: "user4",
        name: "Diana Lee",
        avatar: "/placeholder.svg?height=40&width=40",
      },
      status: "delivered",
      isEdited: false,
      replyTo: {
        id: "msg5",
        content: "I'm organizing a workshop next week to explore the new features. Anyone interested?",
        sender: "Alice Chen",
      },
    },
    {
      id: "msg7",
      content: "Here's the documentation I've been following:",
      timestamp: "10:30 AM",
      sender: {
        id: "user3",
        name: "Charlie Davis",
        avatar: "/placeholder.svg?height=40&width=40",
      },
      status: "sent",
      isEdited: false,
      attachments: [
        {
          type: "document",
          url: "#",
          name: "React19_Alpha_Docs.pdf",
          size: "2.4 MB",
        },
      ],
    },
  ],
  chat2: [
    {
      id: "msg1",
      content: "Let's discuss the new database schema",
      timestamp: "Yesterday at 3:15 PM",
      sender: {
        id: "user2",
        name: "Bob Smith",
        avatar: "/placeholder.svg?height=40&width=40",
      },
      status: "read",
      isEdited: false,
    },
    {
      id: "msg2",
      content: "I've prepared a draft. What do you think?",
      timestamp: "Yesterday at 3:20 PM",
      sender: {
        id: "user2",
        name: "Bob Smith",
        avatar: "/placeholder.svg?height=40&width=40",
      },
      status: "read",
      isEdited: false,
      attachments: [
        {
          type: "document",
          url: "#",
          name: "database_schema_v1.sql",
          size: "1.2 MB",
        },
      ],
    },
  ],
}

export default function WhatsAppStyleTemplate() {
  const [activeChat, setActiveChat] = useState<Chat | null>(null)
  const [messages, setMessages] = useState<Message[]>([])
  const [newMessage, setNewMessage] = useState("")
  const [searchTerm, setSearchTerm] = useState("")
  const [showInfo, setShowInfo] = useState(false)
  const [editingMessage, setEditingMessage] = useState<string | null>(null)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  // Filter chats based on search term
  const filteredChats = mockChats.filter((chat) => chat.name.toLowerCase().includes(searchTerm.toLowerCase()))

  // Load messages when active chat changes
  useEffect(() => {
    if (activeChat) {
      setMessages(mockMessages[activeChat.id] || [])
      setShowInfo(false)
    }
  }, [activeChat])

  // Scroll to bottom when messages change
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages])

  const handleSendMessage = () => {
    if (newMessage.trim() === "" || !activeChat) return

    const newMsg: Message = {
      id: `msg${Date.now()}`,
      content: newMessage,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      sender: {
        id: "currentUser", // Assuming current user
        name: "You",
        avatar: "/placeholder.svg?height=40&width=40",
      },
      status: "sent",
      isEdited: false,
    }

    setMessages([...messages, newMsg])
    setNewMessage("")
  }

  const handleEditMessage = (messageId: string) => {
    const message = messages.find((msg) => msg.id === messageId)
    if (message) {
      setEditingMessage(messageId)
      setNewMessage(message.content)
    }
  }

  const handleSaveEdit = () => {
    if (!editingMessage) return

    setMessages(
      messages.map((msg) =>
        msg.id === editingMessage
          ? {
              ...msg,
              content: newMessage,
              isEdited: true,
            }
          : msg,
      ),
    )
    setEditingMessage(null)
    setNewMessage("")
  }

  const handleDeleteMessage = (messageId: string) => {
    setMessages(messages.filter((msg) => msg.id !== messageId))
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      if (editingMessage) {
        handleSaveEdit()
      } else {
        handleSendMessage()
      }
    }
  }

  const getStatusIcon = (status: Message["status"]) => {
    switch (status) {
      case "sent":
        return <Check className="h-3 w-3 text-muted-foreground" />
      case "delivered":
        return <CheckCheck className="h-3 w-3 text-muted-foreground" />
      case "read":
        return <CheckCheck className="h-3 w-3 text-blue-500" />
      case "pending":
        return <Clock className="h-3 w-3 text-muted-foreground" />
      default:
        return null
    }
  }

  return (
    <div className="container py-6">
      <div className="mx-auto max-w-6xl">
        <h1 className="text-3xl font-bold mb-6">WhatsApp Style Chat Template</h1>
        <p className="text-muted-foreground mb-6">
          A complete chat interface with all the features you'd expect from a modern messaging app.
        </p>

        <div className="border rounded-lg overflow-hidden bg-background shadow-sm h-[700px] flex">
          {/* Left sidebar - Chat list */}
          <div className="w-1/3 border-r flex flex-col">
            <div className="p-3 border-b bg-muted/30 flex items-center justify-between">
              <div className="flex items-center">
                <Avatar className="h-10 w-10">
                  <AvatarImage src="/placeholder.svg?height=40&width=40" />
                  <AvatarFallback>YO</AvatarFallback>
                </Avatar>
              </div>
              <div className="flex items-center gap-2">
                <TooltipProvider>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <Button variant="ghost" size="icon" className="rounded-full">
                        <Users className="h-5 w-5" />
                      </Button>
                    </TooltipTrigger>
                    <TooltipContent>New Group</TooltipContent>
                  </Tooltip>
                </TooltipProvider>

                <TooltipProvider>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <Button variant="ghost" size="icon" className="rounded-full">
                        <Settings className="h-5 w-5" />
                      </Button>
                    </TooltipTrigger>
                    <TooltipContent>Settings</TooltipContent>
                  </Tooltip>
                </TooltipProvider>
              </div>
            </div>

            <div className="p-2 border-b">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search or start a new chat"
                  className="pl-9 bg-muted/50"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>

            <ScrollArea className="flex-1">
              <div className="divide-y">
                {filteredChats.map((chat) => (
                  <div
                    key={chat.id}
                    className={`p-3 hover:bg-muted/50 cursor-pointer transition-colors ${
                      activeChat?.id === chat.id ? "bg-muted/70" : ""
                    }`}
                    onClick={() => setActiveChat(chat)}
                  >
                    <div className="flex items-start gap-3">
                      <Avatar className="h-12 w-12">
                        <AvatarImage src={chat.avatar || "/placeholder.svg"} />
                        <AvatarFallback>{chat.name.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <h3 className="font-medium truncate">{chat.name}</h3>
                          <span className="text-xs text-muted-foreground whitespace-nowrap">{chat.timestamp}</span>
                        </div>
                        <p className="text-sm text-muted-foreground truncate">{chat.lastMessage}</p>
                      </div>
                      {chat.unreadCount > 0 && (
                        <Badge className="rounded-full bg-green-500 hover:bg-green-500">{chat.unreadCount}</Badge>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>
          </div>

          {/* Right side - Chat or empty state */}
          {activeChat ? (
            <div className="flex-1 flex flex-col">
              {/* Chat header */}
              <div className="p-3 border-b bg-muted/30 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  {showInfo && (
                    <Button variant="ghost" size="icon" className="rounded-full" onClick={() => setShowInfo(false)}>
                      <ChevronLeft className="h-5 w-5" />
                    </Button>
                  )}
                  <Avatar className="h-10 w-10">
                    <AvatarImage src={activeChat.avatar || "/placeholder.svg"} />
                    <AvatarFallback>{activeChat.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div>
                    <h3 className="font-medium">{activeChat.name}</h3>
                    {activeChat.isGroup ? (
                      <p className="text-xs text-muted-foreground">{activeChat.members?.length} members</p>
                    ) : (
                      <p className="text-xs text-muted-foreground">Online</p>
                    )}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <TooltipProvider>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <Button variant="ghost" size="icon" className="rounded-full">
                          <Phone className="h-5 w-5" />
                        </Button>
                      </TooltipTrigger>
                      <TooltipContent>Voice Call</TooltipContent>
                    </Tooltip>
                  </TooltipProvider>

                  <TooltipProvider>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <Button variant="ghost" size="icon" className="rounded-full">
                          <Video className="h-5 w-5" />
                        </Button>
                      </TooltipTrigger>
                      <TooltipContent>Video Call</TooltipContent>
                    </Tooltip>
                  </TooltipProvider>

                  <TooltipProvider>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="rounded-full"
                          onClick={() => setShowInfo(!showInfo)}
                        >
                          <Search className="h-5 w-5" />
                        </Button>
                      </TooltipTrigger>
                      <TooltipContent>Search</TooltipContent>
                    </Tooltip>
                  </TooltipProvider>

                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon" className="rounded-full">
                        <MoreVertical className="h-5 w-5" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem onClick={() => setShowInfo(true)}>Group info</DropdownMenuItem>
                      <DropdownMenuItem>Select messages</DropdownMenuItem>
                      <DropdownMenuItem>Mute notifications</DropdownMenuItem>
                      <DropdownMenuItem>Clear messages</DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem className="text-destructive">Exit group</DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              </div>

              {/* Chat content */}
              <div className="flex-1 flex">
                {showInfo ? (
                  <div className="w-full overflow-y-auto p-4 bg-muted/10">
                    <div className="max-w-md mx-auto space-y-6">
                      <div className="text-center">
                        <Avatar className="h-24 w-24 mx-auto">
                          <AvatarImage src={activeChat.avatar || "/placeholder.svg"} />
                          <AvatarFallback>{activeChat.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <h2 className="text-xl font-bold mt-4">{activeChat.name}</h2>
                        {activeChat.isGroup && (
                          <p className="text-sm text-muted-foreground">Group · {activeChat.members?.length} members</p>
                        )}
                      </div>

                      {activeChat.description && (
                        <div className="bg-card p-4 rounded-lg">
                          <h3 className="font-medium mb-2">Description</h3>
                          <p className="text-sm text-muted-foreground">{activeChat.description}</p>
                        </div>
                      )}

                      <div className="space-y-2">
                        <div className="flex justify-between items-center">
                          <h3 className="font-medium">Media, links, and docs</h3>
                          <Button variant="ghost" size="sm">
                            See all
                          </Button>
                        </div>
                        <div className="grid grid-cols-3 gap-2">
                          <div className="aspect-square bg-muted rounded-md"></div>
                          <div className="aspect-square bg-muted rounded-md"></div>
                          <div className="aspect-square bg-muted rounded-md"></div>
                        </div>
                      </div>

                      {activeChat.isGroup && activeChat.members && (
                        <div className="space-y-2">
                          <div className="flex justify-between items-center">
                            <h3 className="font-medium">{activeChat.members.length} members</h3>
                            <Button variant="ghost" size="sm">
                              <UserPlus className="h-4 w-4 mr-2" />
                              Add
                            </Button>
                          </div>
                          <div className="space-y-2">
                            {activeChat.members.map((member) => (
                              <div key={member.id} className="flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                  <Avatar className="h-10 w-10">
                                    <AvatarImage src={member.avatar || "/placeholder.svg"} />
                                    <AvatarFallback>{member.name.charAt(0)}</AvatarFallback>
                                  </Avatar>
                                  <div>
                                    <p className="font-medium">{member.name}</p>
                                    <p className="text-xs text-muted-foreground">
                                      {member.status === "online"
                                        ? "Online"
                                        : member.status === "typing"
                                          ? "Typing..."
                                          : member.lastSeen}
                                    </p>
                                  </div>
                                </div>
                                {member.isAdmin && <Badge variant="outline">Admin</Badge>}
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      <div className="space-y-2">
                        <h3 className="font-medium">Settings</h3>
                        <div className="space-y-4 bg-card p-4 rounded-lg">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                              <Bell className="h-5 w-5 text-muted-foreground" />
                              <div>
                                <p className="font-medium">Notifications</p>
                                <p className="text-xs text-muted-foreground">On</p>
                              </div>
                            </div>
                            <Switch />
                          </div>
                          <Separator />
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                              <Star className="h-5 w-5 text-muted-foreground" />
                              <div>
                                <p className="font-medium">Starred Messages</p>
                                <p className="text-xs text-muted-foreground">None</p>
                              </div>
                            </div>
                            <Button variant="ghost" size="sm">
                              View
                            </Button>
                          </div>
                        </div>
                      </div>

                      <div className="pt-4">
                        <Button variant="destructive" className="w-full">
                          <LogOut className="h-4 w-4 mr-2" />
                          {activeChat.isGroup ? "Exit Group" : "Block Contact"}
                        </Button>
                      </div>
                    </div>
                  </div>
                ) : (
                  <ScrollArea className="flex-1 p-4 bg-[url('/placeholder.svg?height=500&width=500')] bg-repeat bg-muted/10">
                    <div className="space-y-4 max-w-3xl mx-auto">
                      {messages.map((message) => {
                        const isCurrentUser = message.sender.id === "currentUser"
                        return (
                          <div key={message.id} className={`flex ${isCurrentUser ? "justify-end" : "justify-start"}`}>
                            <div
                              className={`max-w-[70%] rounded-lg p-3 ${
                                isCurrentUser ? "bg-primary/10 text-primary-foreground" : "bg-background"
                              }`}
                            >
                              {!isCurrentUser && (
                                <p className="text-xs font-medium text-primary mb-1">{message.sender.name}</p>
                              )}

                              {message.replyTo && (
                                <div className="bg-muted/50 p-2 rounded mb-2 border-l-2 border-primary text-sm">
                                  <p className="text-xs font-medium text-primary">{message.replyTo.sender}</p>
                                  <p className="text-muted-foreground truncate">{message.replyTo.content}</p>
                                </div>
                              )}

                              <p className="text-sm">{message.content}</p>

                              {message.attachments && (
                                <div className="mt-2 space-y-2">
                                  {message.attachments.map((attachment, index) => (
                                    <div key={index}>
                                      {attachment.type === "image" && (
                                        <div className="rounded-md overflow-hidden">
                                          <img
                                            src={attachment.url || "/placeholder.svg"}
                                            alt="Attachment"
                                            className="w-full h-auto"
                                          />
                                        </div>
                                      )}
                                      {attachment.type === "document" && (
                                        <div className="bg-muted/50 p-2 rounded flex items-center gap-2">
                                          <FileText className="h-5 w-5 text-primary" />
                                          <div className="flex-1 min-w-0">
                                            <p className="text-sm font-medium truncate">{attachment.name}</p>
                                            <p className="text-xs text-muted-foreground">{attachment.size}</p>
                                          </div>
                                        </div>
                                      )}
                                      {attachment.type === "location" && (
                                        <div className="bg-muted/50 p-2 rounded flex items-center gap-2">
                                          <MapPin className="h-5 w-5 text-primary" />
                                          <p className="text-sm">Location</p>
                                        </div>
                                      )}
                                    </div>
                                  ))}
                                </div>
                              )}

                              {message.reactions && message.reactions.length > 0 && (
                                <div className="mt-1 flex gap-1">
                                  {message.reactions.map((reaction, index) => (
                                    <div
                                      key={index}
                                      className="bg-background rounded-full px-2 py-0.5 text-xs flex items-center gap-1"
                                    >
                                      <span>{reaction.emoji}</span>
                                      <span>{reaction.users.length}</span>
                                    </div>
                                  ))}
                                </div>
                              )}

                              <div className="flex items-center justify-end gap-1 mt-1">
                                <span className="text-xs text-muted-foreground">{message.timestamp}</span>
                                {message.isEdited && <span className="text-xs text-muted-foreground">(edited)</span>}
                                {isCurrentUser && getStatusIcon(message.status)}
                              </div>

                              <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                  <Button
                                    variant="ghost"
                                    size="icon"
                                    className="h-6 w-6 absolute top-1 right-1 opacity-0 group-hover:opacity-100 transition-opacity"
                                  >
                                    <MoreVertical className="h-4 w-4" />
                                  </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent align="end">
                                  <DropdownMenuItem
                                    onClick={() => {
                                      // Handle reply
                                    }}
                                  >
                                    <Reply className="h-4 w-4 mr-2" />
                                    Reply
                                  </DropdownMenuItem>
                                  <DropdownMenuItem
                                    onClick={() => {
                                      // Handle forward
                                    }}
                                  >
                                    <Forward className="h-4 w-4 mr-2" />
                                    Forward
                                  </DropdownMenuItem>
                                  <DropdownMenuItem
                                    onClick={() => {
                                      // Handle star
                                    }}
                                  >
                                    <Star className="h-4 w-4 mr-2" />
                                    Star
                                  </DropdownMenuItem>
                                  {isCurrentUser && (
                                    <>
                                      <DropdownMenuSeparator />
                                      <DropdownMenuItem onClick={() => handleEditMessage(message.id)}>
                                        <Edit className="h-4 w-4 mr-2" />
                                        Edit
                                      </DropdownMenuItem>
                                      <DropdownMenuItem
                                        onClick={() => handleDeleteMessage(message.id)}
                                        className="text-destructive"
                                      >
                                        <Trash2 className="h-4 w-4 mr-2" />
                                        Delete
                                      </DropdownMenuItem>
                                    </>
                                  )}
                                </DropdownMenuContent>
                              </DropdownMenu>
                            </div>
                          </div>
                        )
                      })}
                      <div ref={messagesEndRef} />
                    </div>
                  </ScrollArea>
                )}
              </div>

              {/* Message input */}
              {!showInfo && (
                <div className="p-3 border-t bg-background flex items-end gap-2">
                  <div className="flex items-center gap-2">
                    <TooltipProvider>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <Button variant="ghost" size="icon" className="rounded-full">
                            <Smile className="h-5 w-5" />
                          </Button>
                        </TooltipTrigger>
                        <TooltipContent>Emoji</TooltipContent>
                      </Tooltip>
                    </TooltipProvider>

                    <Dialog>
                      <DialogTrigger asChild>
                        <Button variant="ghost" size="icon" className="rounded-full">
                          <Paperclip className="h-5 w-5" />
                        </Button>
                      </DialogTrigger>
                      <DialogContent>
                        <DialogHeader>
                          <DialogTitle>Attach</DialogTitle>
                          <DialogDescription>Choose a file to attach to your message</DialogDescription>
                        </DialogHeader>
                        <div className="grid grid-cols-3 gap-4 py-4">
                          <Button variant="outline" className="flex flex-col items-center justify-center h-24 gap-2">
                            <ImageIcon className="h-8 w-8 text-primary" />
                            <span>Photos & Videos</span>
                          </Button>
                          <Button variant="outline" className="flex flex-col items-center justify-center h-24 gap-2">
                            <FileText className="h-8 w-8 text-primary" />
                            <span>Document</span>
                          </Button>
                          <Button variant="outline" className="flex flex-col items-center justify-center h-24 gap-2">
                            <MapPin className="h-8 w-8 text-primary" />
                            <span>Location</span>
                          </Button>
                        </div>
                        <DialogFooter>
                          <Button variant="outline" type="button">
                            Cancel
                          </Button>
                        </DialogFooter>
                      </DialogContent>
                    </Dialog>
                  </div>

                  <Textarea
                    placeholder={editingMessage ? "Edit message..." : "Type a message..."}
                    className="flex-1 min-h-10 max-h-32"
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    onKeyDown={handleKeyDown}
                  />

                  <Button
                    variant="ghost"
                    size="icon"
                    className="rounded-full"
                    onClick={editingMessage ? handleSaveEdit : handleSendMessage}
                  >
                    {newMessage.trim() ? <Send className="h-5 w-5" /> : <Mic className="h-5 w-5" />}
                  </Button>

                  {editingMessage && (
                    <Button
                      variant="ghost"
                      size="icon"
                      className="rounded-full"
                      onClick={() => {
                        setEditingMessage(null)
                        setNewMessage("")
                      }}
                    >
                      <X className="h-5 w-5" />
                    </Button>
                  )}
                </div>
              )}
            </div>
          ) : (
            <div className="flex-1 flex items-center justify-center bg-muted/10">
              <div className="text-center max-w-md p-6">
                <div className="mx-auto w-24 h-24 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                  <MessageSquare className="h-12 w-12 text-primary/40" />
                </div>
                <h2 className="text-2xl font-bold mb-2">Welcome to WhatsApp Style Chat</h2>
                <p className="text-muted-foreground mb-6">
                  Select a chat from the sidebar or start a new conversation to begin messaging.
                </p>
                <Button>
                  <UserPlus className="h-4 w-4 mr-2" />
                  Start New Chat
                </Button>
              </div>
            </div>
          )}
        </div>

        <div className="mt-8 space-y-4">
          <h2 className="text-2xl font-bold">Features</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <div className="border rounded-lg p-4">
              <h3 className="font-medium mb-2">Real-time Messaging</h3>
              <p className="text-sm text-muted-foreground">
                Send and receive messages instantly with typing indicators and read receipts.
              </p>
            </div>
            <div className="border rounded-lg p-4">
              <h3 className="font-medium mb-2">Media Sharing</h3>
              <p className="text-sm text-muted-foreground">
                Share photos, videos, documents, and location with your contacts.
              </p>
            </div>
            <div className="border rounded-lg p-4">
              <h3 className="font-medium mb-2">Voice & Video Calls</h3>
              <p className="text-sm text-muted-foreground">
                Make voice and video calls directly from the chat interface.
              </p>
            </div>
            <div className="border rounded-lg p-4">
              <h3 className="font-medium mb-2">Group Chats</h3>
              <p className="text-sm text-muted-foreground">
                Create and manage group conversations with multiple participants.
              </p>
            </div>
            <div className="border rounded-lg p-4">
              <h3 className="font-medium mb-2">Message Management</h3>
              <p className="text-sm text-muted-foreground">Edit, delete, forward, and reply to messages with ease.</p>
            </div>
            <div className="border rounded-lg p-4">
              <h3 className="font-medium mb-2">Reactions & Emojis</h3>
              <p className="text-sm text-muted-foreground">
                React to messages with emojis and use the emoji picker in conversations.
              </p>
            </div>
            <div className="border rounded-lg p-4">
              <h3 className="font-medium mb-2">Search Functionality</h3>
              <p className="text-sm text-muted-foreground">Search for messages, contacts, and content within chats.</p>
            </div>
            <div className="border rounded-lg p-4">
              <h3 className="font-medium mb-2">Status Indicators</h3>
              <p className="text-sm text-muted-foreground">See when contacts are online, offline, or typing.</p>
            </div>
            <div className="border rounded-lg p-4">
              <h3 className="font-medium mb-2">Notification Controls</h3>
              <p className="text-sm text-muted-foreground">
                Customize notification settings for individual chats and groups.
              </p>
            </div>
            <div className="border rounded-lg p-4">
              <h3 className="font-medium mb-2">Contact Management</h3>
              <p className="text-sm text-muted-foreground">Add, block, and manage your contacts and groups.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
