"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Textarea } from "@/components/ui/textarea"
import { ScrollArea } from "@/components/ui/scroll-area"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Send,
  Paperclip,
  Smile,
  MoreVertical,
  Phone,
  Video,
  Info,
  Search,
  Pin,
  Archive,
  Trash2,
  ImageIcon,
  File,
} from "lucide-react"
import { toast } from "@/components/ui/use-toast"
import { Toaster } from "@/components/ui/toaster"
import { formatDistanceToNow } from "date-fns"

interface Message {
  id: string
  content: string
  sender: {
    id: string
    name: string
    avatar: string
  }
  timestamp: Date
  type: "text" | "image" | "file" | "audio"
  attachments?: {
    name: string
    url: string
    type: string
    size?: string
  }[]
  isEdited: boolean
  reactions?: {
    emoji: string
    users: string[]
  }[]
}

interface ConversationDetails {
  id: string
  name: string
  avatar: string
  type: "direct" | "group"
  participants: {
    id: string
    name: string
    avatar: string
    status: "online" | "offline" | "away"
    lastSeen?: Date
  }[]
  description?: string
}

const mockMessages: Message[] = [
  {
    id: "1",
    content: "Hey! How's the new React project coming along?",
    sender: {
      id: "alice",
      name: "Alice Chen",
      avatar: "/placeholder.svg?height=32&width=32",
    },
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
    type: "text",
    isEdited: false,
  },
  {
    id: "2",
    content: "It's going great! Just finished implementing the new component library. Want to see a preview?",
    sender: {
      id: "current-user",
      name: "You",
      avatar: "/placeholder.svg?height=32&width=32",
    },
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000 + 5 * 60 * 1000), // 1h 55m ago
    type: "text",
    isEdited: false,
  },
  {
    id: "3",
    content: "Here's a screenshot of the new dashboard component",
    sender: {
      id: "current-user",
      name: "You",
      avatar: "/placeholder.svg?height=32&width=32",
    },
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000 + 6 * 60 * 1000),
    type: "image",
    attachments: [
      {
        name: "dashboard-preview.png",
        url: "/placeholder.svg?height=300&width=400",
        type: "image/png",
        size: "245 KB",
      },
    ],
    isEdited: false,
  },
  {
    id: "4",
    content: "Wow, that looks amazing! The design is really clean. Can you share the component code?",
    sender: {
      id: "alice",
      name: "Alice Chen",
      avatar: "/placeholder.svg?height=32&width=32",
    },
    timestamp: new Date(Date.now() - 30 * 60 * 1000), // 30 minutes ago
    type: "text",
    isEdited: false,
    reactions: [
      {
        emoji: "👍",
        users: ["current-user"],
      },
    ],
  },
]

const mockConversation: ConversationDetails = {
  id: "1",
  name: "Alice Chen",
  avatar: "/placeholder.svg?height=40&width=40",
  type: "direct",
  participants: [
    {
      id: "alice",
      name: "Alice Chen",
      avatar: "/placeholder.svg?height=40&width=40",
      status: "online",
    },
    {
      id: "current-user",
      name: "You",
      avatar: "/placeholder.svg?height=40&width=40",
      status: "online",
    },
  ],
}

export default function ConversationPage({ params }: { params: { id: string } }) {
  const [messages, setMessages] = useState<Message[]>(mockMessages)
  const [newMessage, setNewMessage] = useState("")
  const [conversation] = useState<ConversationDetails>(mockConversation)
  const [isTyping, setIsTyping] = useState(false)
  const [showInfo, setShowInfo] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages])

  const handleSendMessage = () => {
    if (!newMessage.trim()) return

    const message: Message = {
      id: Date.now().toString(),
      content: newMessage,
      sender: {
        id: "current-user",
        name: "You",
        avatar: "/placeholder.svg?height=32&width=32",
      },
      timestamp: new Date(),
      type: "text",
      isEdited: false,
    }

    setMessages([...messages, message])
    setNewMessage("")

    toast({
      title: "Message Sent",
      description: "Your message has been delivered.",
    })
  }

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return

    const message: Message = {
      id: Date.now().toString(),
      content: `Shared a file: ${file.name}`,
      sender: {
        id: "current-user",
        name: "You",
        avatar: "/placeholder.svg?height=32&width=32",
      },
      timestamp: new Date(),
      type: "file",
      attachments: [
        {
          name: file.name,
          url: URL.createObjectURL(file),
          type: file.type,
          size: `${(file.size / 1024).toFixed(1)} KB`,
        },
      ],
      isEdited: false,
    }

    setMessages([...messages, message])

    toast({
      title: "File Shared",
      description: `${file.name} has been shared in the conversation.`,
    })
  }

  const handleReaction = (messageId: string, emoji: string) => {
    setMessages((prev) =>
      prev.map((msg) => {
        if (msg.id === messageId) {
          const existingReaction = msg.reactions?.find((r) => r.emoji === emoji)
          if (existingReaction) {
            // Toggle reaction
            const hasUserReacted = existingReaction.users.includes("current-user")
            const updatedUsers = hasUserReacted
              ? existingReaction.users.filter((u) => u !== "current-user")
              : [...existingReaction.users, "current-user"]

            return {
              ...msg,
              reactions: msg.reactions
                ?.map((r) => (r.emoji === emoji ? { ...r, users: updatedUsers } : r))
                .filter((r) => r.users.length > 0),
            }
          } else {
            // Add new reaction
            return {
              ...msg,
              reactions: [...(msg.reactions || []), { emoji, users: ["current-user"] }],
            }
          }
        }
        return msg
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

  const isCurrentUser = (senderId: string) => senderId === "current-user"

  return (
    <div className="container py-6">
      <Toaster />

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 h-[calc(100vh-8rem)]">
        <div className={`${showInfo ? "lg:col-span-3" : "lg:col-span-4"} flex flex-col`}>
          <Card className="flex-1 flex flex-col">
            {/* Header */}
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4 border-b">
              <div className="flex items-center space-x-3">
                <div className="relative">
                  <Avatar className="h-10 w-10">
                    <AvatarImage src={conversation.avatar || "/placeholder.svg"} alt={conversation.name} />
                    <AvatarFallback>{conversation.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  {conversation.type === "direct" && (
                    <div
                      className={`absolute -bottom-1 -right-1 h-3 w-3 rounded-full border-2 border-background ${getStatusColor(
                        conversation.participants.find((p) => p.id !== "current-user")?.status || "offline",
                      )}`}
                    />
                  )}
                </div>

                <div>
                  <h2 className="font-semibold">{conversation.name}</h2>
                  <p className="text-sm text-muted-foreground">
                    {conversation.type === "direct"
                      ? conversation.participants.find((p) => p.id !== "current-user")?.status || "offline"
                      : `${conversation.participants.length} members`}
                  </p>
                </div>
              </div>

              <div className="flex items-center space-x-2">
                <Button variant="ghost" size="sm">
                  <Phone className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="sm">
                  <Video className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="sm">
                  <Search className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="sm" onClick={() => setShowInfo(!showInfo)}>
                  <Info className="h-4 w-4" />
                </Button>

                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="sm">
                      <MoreVertical className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem>
                      <Pin className="h-4 w-4 mr-2" />
                      Pin Conversation
                    </DropdownMenuItem>
                    <DropdownMenuItem>
                      <Archive className="h-4 w-4 mr-2" />
                      Archive
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem className="text-destructive">
                      <Trash2 className="h-4 w-4 mr-2" />
                      Delete Conversation
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </CardHeader>

            {/* Messages */}
            <CardContent className="flex-1 p-0">
              <ScrollArea className="h-full p-4">
                <div className="space-y-4">
                  {messages.map((message) => (
                    <div
                      key={message.id}
                      className={`flex ${isCurrentUser(message.sender.id) ? "justify-end" : "justify-start"}`}
                    >
                      <div
                        className={`flex items-start space-x-2 max-w-[70%] ${
                          isCurrentUser(message.sender.id) ? "flex-row-reverse space-x-reverse" : ""
                        }`}
                      >
                        <Avatar className="h-8 w-8">
                          <AvatarImage src={message.sender.avatar || "/placeholder.svg"} alt={message.sender.name} />
                          <AvatarFallback>{message.sender.name.charAt(0)}</AvatarFallback>
                        </Avatar>

                        <div
                          className={`rounded-lg p-3 ${
                            isCurrentUser(message.sender.id) ? "bg-primary text-primary-foreground" : "bg-muted"
                          }`}
                        >
                          {!isCurrentUser(message.sender.id) && conversation.type === "group" && (
                            <p className="text-xs font-medium mb-1">{message.sender.name}</p>
                          )}

                          <p className="text-sm">{message.content}</p>

                          {message.attachments && (
                            <div className="mt-2 space-y-2">
                              {message.attachments.map((attachment, index) => (
                                <div key={index}>
                                  {attachment.type.startsWith("image/") ? (
                                    <img
                                      src={attachment.url || "/placeholder.svg"}
                                      alt={attachment.name}
                                      className="rounded max-w-full h-auto"
                                    />
                                  ) : (
                                    <div className="flex items-center space-x-2 p-2 bg-background/10 rounded">
                                      <File className="h-4 w-4" />
                                      <div>
                                        <p className="text-xs font-medium">{attachment.name}</p>
                                        {attachment.size && <p className="text-xs opacity-70">{attachment.size}</p>}
                                      </div>
                                    </div>
                                  )}
                                </div>
                              ))}
                            </div>
                          )}

                          <div className="flex items-center justify-between mt-2">
                            <span className="text-xs opacity-70">
                              {formatDistanceToNow(message.timestamp, { addSuffix: true })}
                              {message.isEdited && " (edited)"}
                            </span>
                          </div>

                          {message.reactions && message.reactions.length > 0 && (
                            <div className="flex flex-wrap gap-1 mt-2">
                              {message.reactions.map((reaction, index) => (
                                <button
                                  key={index}
                                  onClick={() => handleReaction(message.id, reaction.emoji)}
                                  className="flex items-center space-x-1 px-2 py-1 bg-background/20 rounded-full text-xs hover:bg-background/30 transition-colors"
                                >
                                  <span>{reaction.emoji}</span>
                                  <span>{reaction.users.length}</span>
                                </button>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}

                  {isTyping && (
                    <div className="flex justify-start">
                      <div className="flex items-center space-x-2">
                        <Avatar className="h-8 w-8">
                          <AvatarImage src={conversation.participants[0]?.avatar || "/placeholder.svg"} />
                          <AvatarFallback>{conversation.participants[0]?.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div className="bg-muted rounded-lg p-3">
                          <div className="flex space-x-1">
                            <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce"></div>
                            <div
                              className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce"
                              style={{ animationDelay: "0.1s" }}
                            ></div>
                            <div
                              className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce"
                              style={{ animationDelay: "0.2s" }}
                            ></div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  <div ref={messagesEndRef} />
                </div>
              </ScrollArea>
            </CardContent>

            {/* Message Input */}
            <div className="p-4 border-t">
              <div className="flex items-end space-x-2">
                <div className="flex space-x-1">
                  <input
                    type="file"
                    ref={fileInputRef}
                    onChange={handleFileUpload}
                    className="hidden"
                    accept="image/*,application/*"
                  />

                  <Button variant="ghost" size="sm" onClick={() => fileInputRef.current?.click()}>
                    <Paperclip className="h-4 w-4" />
                  </Button>

                  <Button variant="ghost" size="sm">
                    <ImageIcon className="h-4 w-4" />
                  </Button>

                  <Button variant="ghost" size="sm">
                    <Smile className="h-4 w-4" />
                  </Button>
                </div>

                <Textarea
                  placeholder="Type a message..."
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && !e.shiftKey) {
                      e.preventDefault()
                      handleSendMessage()
                    }
                  }}
                  className="flex-1 min-h-[40px] max-h-[120px] resize-none"
                  rows={1}
                />

                <Button onClick={handleSendMessage} disabled={!newMessage.trim()} size="sm">
                  <Send className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </Card>
        </div>

        {/* Info Panel */}
        {showInfo && (
          <div className="lg:col-span-1">
            <Card className="h-full">
              <CardHeader>
                <h3 className="font-semibold">Conversation Info</h3>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="text-center">
                  <Avatar className="h-20 w-20 mx-auto mb-4">
                    <AvatarImage src={conversation.avatar || "/placeholder.svg"} alt={conversation.name} />
                    <AvatarFallback className="text-2xl">{conversation.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <h4 className="font-semibold">{conversation.name}</h4>
                  <p className="text-sm text-muted-foreground">
                    {conversation.type === "direct" ? "Direct Message" : "Group Chat"}
                  </p>
                </div>

                <div>
                  <h5 className="font-medium mb-3">Participants</h5>
                  <div className="space-y-2">
                    {conversation.participants.map((participant) => (
                      <div key={participant.id} className="flex items-center space-x-3">
                        <div className="relative">
                          <Avatar className="h-8 w-8">
                            <AvatarImage src={participant.avatar || "/placeholder.svg"} alt={participant.name} />
                            <AvatarFallback>{participant.name.charAt(0)}</AvatarFallback>
                          </Avatar>
                          <div
                            className={`absolute -bottom-1 -right-1 h-3 w-3 rounded-full border-2 border-background ${getStatusColor(
                              participant.status,
                            )}`}
                          />
                        </div>
                        <div>
                          <p className="text-sm font-medium">{participant.name}</p>
                          <p className="text-xs text-muted-foreground capitalize">{participant.status}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h5 className="font-medium mb-3">Shared Files</h5>
                  <p className="text-sm text-muted-foreground">No files shared yet</p>
                </div>

                <div>
                  <h5 className="font-medium mb-3">Actions</h5>
                  <div className="space-y-2">
                    <Button variant="outline" className="w-full justify-start">
                      <Search className="h-4 w-4 mr-2" />
                      Search Messages
                    </Button>
                    <Button variant="outline" className="w-full justify-start">
                      <Pin className="h-4 w-4 mr-2" />
                      Pin Conversation
                    </Button>
                    <Button variant="outline" className="w-full justify-start">
                      <Archive className="h-4 w-4 mr-2" />
                      Archive
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  )
}
