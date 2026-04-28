"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  MessageSquare,
  Search,
  Send,
  ImageIcon,
  Smile,
  Paperclip,
  X,
  MoreHorizontal,
  Phone,
  Video,
  Plus,
} from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Input } from "@/components/ui/input"
import { Separator } from "@/components/ui/separator"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { showNotification } from "@/lib/utils/notifications"

export function MessagesPopover() {
  const [open, setOpen] = useState(false)
  const [activeChat, setActiveChat] = useState<number | null>(null)
  const [message, setMessage] = useState("")
  const [searchQuery, setSearchQuery] = useState("")
  const [newMessageDialogOpen, setNewMessageDialogOpen] = useState(false)
  const [activeTab, setActiveTab] = useState("primary")
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const conversations = [
    {
      id: 1,
      user: { name: "Sarah Chen", avatar: "/placeholder.svg?height=32&width=32", initials: "SC", online: true },
      lastMessage: "Hey, did you check out that new React library?",
      time: "5m",
      unread: 2,
    },
    {
      id: 2,
      user: { name: "David Kim", avatar: "/placeholder.svg?height=32&width=32", initials: "DK", online: false },
      lastMessage: "Thanks for the code review!",
      time: "2h",
      unread: 0,
    },
    {
      id: 3,
      user: { name: "Maria Rodriguez", avatar: "/placeholder.svg?height=32&width=32", initials: "MR", online: true },
      lastMessage: "Let's collaborate on that project",
      time: "1d",
      unread: 0,
    },
  ]

  const messages = [
    { id: 1, sender: "them", text: "Hey, did you check out that new React library?", time: "10:30 AM" },
    { id: 2, sender: "me", text: "Not yet! What's it called?", time: "10:32 AM" },
    {
      id: 3,
      sender: "them",
      text: "It's called React Query. Really good for data fetching and caching.",
      time: "10:33 AM",
    },
    { id: 4, sender: "them", text: "Here's a link: https://react-query.tanstack.com", time: "10:33 AM" },
    {
      id: 5,
      sender: "me",
      text: "Thanks! I'll check it out. I've been looking for something like this for my project.",
      time: "10:35 AM",
    },
    {
      id: 6,
      sender: "them",
      text: "Let me know what you think! It's made our API calls so much cleaner.",
      time: "10:36 AM",
    },
    { id: 7, sender: "me", text: "Will do! Are you using it with TypeScript?", time: "10:40 AM" },
    { id: 8, sender: "them", text: "Yes! The type support is excellent.", time: "10:41 AM" },
  ]

  const messageRequests = [
    {
      id: 101,
      user: { name: "John Smith", avatar: "/placeholder.svg?height=32&width=32", initials: "JS", online: false },
      lastMessage: "Hi, I saw your React project and wanted to connect!",
      time: "3d",
      unread: 1,
    },
    {
      id: 102,
      user: { name: "Emily Wong", avatar: "/placeholder.svg?height=32&width=32", initials: "EW", online: true },
      lastMessage: "Hello, I'm organizing a developer meetup next month...",
      time: "1w",
      unread: 1,
    },
  ]

  const suggestedUsers = [
    {
      id: 201,
      name: "Alex Johnson",
      avatar: "/placeholder.svg?height=32&width=32",
      initials: "AJ",
      role: "Full Stack Developer",
    },
    {
      id: 202,
      name: "Priya Patel",
      avatar: "/placeholder.svg?height=32&width=32",
      initials: "PP",
      role: "UX Designer",
    },
    {
      id: 203,
      name: "Michael Brown",
      avatar: "/placeholder.svg?height=32&width=32",
      initials: "MB",
      role: "Data Scientist",
    },
    {
      id: 204,
      name: "Sofia Garcia",
      avatar: "/placeholder.svg?height=32&width=32",
      initials: "SG",
      role: "DevOps Engineer",
    },
  ]

  const totalUnread =
    conversations.reduce((sum, conv) => sum + conv.unread, 0) +
    messageRequests.reduce((sum, req) => sum + req.unread, 0)

  // Filter conversations based on search query
  const filteredConversations = conversations.filter(
    (conv) =>
      conv.user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      conv.lastMessage.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  // Scroll to bottom of messages when opening chat
  useEffect(() => {
    if (activeChat !== null && messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" })
    }
  }, [activeChat])

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault()
    if (message.trim()) {
      // In a real app, you would send the message to your backend
      console.log("Sending message:", message)

      // Show a notification for demo purposes
      showNotification({
        title: "Message Sent",
        description: `Your message has been sent to ${conversations.find((c) => c.id === activeChat)?.user.name}`,
        type: "success",
      })

      setMessage("")

      // Scroll to bottom after sending
      if (messagesEndRef.current) {
        messagesEndRef.current.scrollIntoView({ behavior: "smooth" })
      }
    }
  }

  const handleStartNewChat = (userId: number) => {
    setNewMessageDialogOpen(false)
    setActiveChat(userId)

    showNotification({
      title: "New Conversation",
      description: `Started a new conversation with ${suggestedUsers.find((u) => u.id === userId)?.name}`,
      type: "info",
    })
  }

  const handleAcceptRequest = (requestId: number) => {
    const request = messageRequests.find((r) => r.id === requestId)

    showNotification({
      title: "Request Accepted",
      description: `You've accepted a message request from ${request?.user.name}`,
      type: "success",
    })

    setActiveChat(requestId)
    setActiveTab("primary")
  }

  return (
    <>
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button variant="ghost" size="icon" className="relative">
            <MessageSquare className="h-5 w-5" />
            {totalUnread > 0 && (
              <Badge className="absolute -top-1 -right-1 h-5 w-5 p-0 flex items-center justify-center">
                {totalUnread}
              </Badge>
            )}
          </Button>
        </PopoverTrigger>

        <PopoverContent side="bottom" align="end" className="w-80 p-0 h-[500px] flex flex-col">
          {activeChat === null ? (
            // Conversations list
            <div className="flex flex-col h-full">
              <div className="p-3 border-b flex items-center justify-between">
                <h3 className="font-medium">Messages</h3>
                <div className="flex items-center gap-1">
                  <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => setNewMessageDialogOpen(true)}>
                    <Plus className="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" size="icon" className="h-8 w-8">
                    <MoreHorizontal className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              <div className="p-2">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    placeholder="Search messages..."
                    className="pl-9"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                  {searchQuery && (
                    <Button
                      variant="ghost"
                      size="icon"
                      className="absolute right-1 top-1/2 -translate-y-1/2 h-6 w-6"
                      onClick={() => setSearchQuery("")}
                    >
                      <X className="h-3 w-3" />
                    </Button>
                  )}
                </div>
              </div>

              <Tabs
                defaultValue="primary"
                value={activeTab}
                onValueChange={setActiveTab}
                className="flex-1 flex flex-col"
              >
                <TabsList className="grid w-full grid-cols-2 px-3 py-2">
                  <TabsTrigger value="primary">
                    Primary
                    {conversations.reduce((sum, conv) => sum + conv.unread, 0) > 0 && (
                      <Badge variant="secondary" className="ml-1">
                        {conversations.reduce((sum, conv) => sum + conv.unread, 0)}
                      </Badge>
                    )}
                  </TabsTrigger>
                  <TabsTrigger value="requests">
                    Requests
                    {messageRequests.reduce((sum, req) => sum + req.unread, 0) > 0 && (
                      <Badge variant="secondary" className="ml-1">
                        {messageRequests.reduce((sum, req) => sum + req.unread, 0)}
                      </Badge>
                    )}
                  </TabsTrigger>
                </TabsList>

                <TabsContent value="primary" className="flex-1 data-[state=active]:flex flex-col">
                  <ScrollArea className="flex-1">
                    {filteredConversations.length === 0 ? (
                      <div className="p-4 text-center text-muted-foreground">
                        {searchQuery ? "No conversations match your search" : "No conversations yet"}
                      </div>
                    ) : (
                      <div className="divide-y">
                        {filteredConversations.map((conversation) => (
                          <div
                            key={conversation.id}
                            className={`p-3 hover:bg-muted/50 cursor-pointer flex items-center gap-3 ${
                              conversation.unread > 0 ? "bg-muted/30" : ""
                            }`}
                            onClick={() => setActiveChat(conversation.id)}
                          >
                            <div className="relative">
                              <Avatar className="h-10 w-10">
                                <AvatarImage src={conversation.user.avatar || "/placeholder.svg"} />
                                <AvatarFallback>{conversation.user.initials}</AvatarFallback>
                              </Avatar>
                              {conversation.user.online && (
                                <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full bg-green-500 border-2 border-background"></span>
                              )}
                            </div>

                            <div className="flex-1 min-w-0">
                              <div className="flex justify-between items-center">
                                <p className="font-medium truncate">{conversation.user.name}</p>
                                <p className="text-xs text-muted-foreground">{conversation.time}</p>
                              </div>
                              <div className="flex justify-between items-center">
                                <p className="text-sm text-muted-foreground truncate">{conversation.lastMessage}</p>
                                {conversation.unread > 0 && (
                                  <Badge
                                    variant="default"
                                    className="ml-2 h-5 w-5 p-0 flex items-center justify-center"
                                  >
                                    {conversation.unread}
                                  </Badge>
                                )}
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </ScrollArea>

                  <div className="p-3 border-t">
                    <Button variant="outline" className="w-full" onClick={() => setNewMessageDialogOpen(true)}>
                      New Message
                    </Button>
                  </div>
                </TabsContent>

                <TabsContent value="requests" className="flex-1 data-[state=active]:flex flex-col">
                  {messageRequests.length === 0 ? (
                    <div className="flex-1 flex flex-col items-center justify-center p-6 text-center">
                      <MessageSquare className="h-10 w-10 text-muted-foreground mb-2" />
                      <p className="text-muted-foreground">No message requests</p>
                      <p className="text-xs text-muted-foreground mt-1">
                        When someone you don't follow sends you a message, it will appear here.
                      </p>
                    </div>
                  ) : (
                    <ScrollArea className="flex-1">
                      <div className="divide-y">
                        {messageRequests.map((request) => (
                          <div key={request.id} className="p-3 hover:bg-muted/50 flex flex-col gap-3">
                            <div className="flex items-center gap-3">
                              <Avatar className="h-10 w-10">
                                <AvatarImage src={request.user.avatar || "/placeholder.svg"} />
                                <AvatarFallback>{request.user.initials}</AvatarFallback>
                              </Avatar>
                              <div className="flex-1 min-w-0">
                                <div className="flex justify-between items-center">
                                  <p className="font-medium truncate">{request.user.name}</p>
                                  <p className="text-xs text-muted-foreground">{request.time}</p>
                                </div>
                                <p className="text-sm text-muted-foreground truncate">{request.lastMessage}</p>
                              </div>
                            </div>
                            <div className="flex gap-2">
                              <Button
                                variant="default"
                                size="sm"
                                className="flex-1"
                                onClick={() => handleAcceptRequest(request.id)}
                              >
                                Accept
                              </Button>
                              <Button variant="outline" size="sm" className="flex-1">
                                Delete
                              </Button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </ScrollArea>
                  )}
                </TabsContent>
              </Tabs>
            </div>
          ) : (
            // Active chat
            <div className="flex flex-col h-full">
              <div className="p-3 border-b flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Button variant="ghost" size="icon" className="h-8 w-8 mr-1" onClick={() => setActiveChat(null)}>
                    <X className="h-4 w-4" />
                  </Button>

                  <Avatar className="h-8 w-8">
                    <AvatarImage
                      src={conversations.find((c) => c.id === activeChat)?.user.avatar || "/placeholder.svg"}
                    />
                    <AvatarFallback>{conversations.find((c) => c.id === activeChat)?.user.initials}</AvatarFallback>
                  </Avatar>

                  <div>
                    <p className="font-medium text-sm">{conversations.find((c) => c.id === activeChat)?.user.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {conversations.find((c) => c.id === activeChat)?.user.online ? "Active now" : "Offline"}
                    </p>
                  </div>
                </div>

                <div className="flex items-center">
                  <Button variant="ghost" size="icon" className="h-8 w-8">
                    <Phone className="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" size="icon" className="h-8 w-8">
                    <Video className="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" size="icon" className="h-8 w-8">
                    <MoreHorizontal className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              <ScrollArea className="flex-1 p-3">
                <div className="space-y-3">
                  {messages.map((msg) => (
                    <div key={msg.id} className={`flex ${msg.sender === "me" ? "justify-end" : "justify-start"}`}>
                      <div
                        className={`max-w-[80%] rounded-lg p-3 ${
                          msg.sender === "me" ? "bg-primary text-primary-foreground" : "bg-muted"
                        }`}
                      >
                        <p className="text-sm">{msg.text}</p>
                        <p
                          className={`text-xs mt-1 ${
                            msg.sender === "me" ? "text-primary-foreground/70" : "text-muted-foreground"
                          }`}
                        >
                          {msg.time}
                        </p>
                      </div>
                    </div>
                  ))}
                  <div ref={messagesEndRef} />
                </div>
              </ScrollArea>

              <Separator />

              <form onSubmit={handleSendMessage} className="p-3 flex items-center gap-2">
                <Button type="button" variant="ghost" size="icon" className="h-8 w-8 shrink-0">
                  <Paperclip className="h-4 w-4" />
                </Button>
                <Input
                  placeholder="Message..."
                  className="flex-1"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                />
                <Button type="button" variant="ghost" size="icon" className="h-8 w-8 shrink-0">
                  <ImageIcon className="h-4 w-4" />
                </Button>
                <Button type="button" variant="ghost" size="icon" className="h-8 w-8 shrink-0">
                  <Smile className="h-4 w-4" />
                </Button>
                <Button type="submit" size="icon" className="h-8 w-8 shrink-0" disabled={!message.trim()}>
                  <Send className="h-4 w-4" />
                </Button>
              </form>
            </div>
          )}
        </PopoverContent>
      </Popover>

      {/* New Message Dialog */}
      <Dialog open={newMessageDialogOpen} onOpenChange={setNewMessageDialogOpen}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>New Message</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input placeholder="Search users..." className="pl-9" />
            </div>

            <div className="space-y-1">
              <h4 className="text-sm font-medium">Suggested</h4>
              <div className="space-y-2 max-h-[300px] overflow-y-auto">
                {suggestedUsers.map((user) => (
                  <div
                    key={user.id}
                    className="flex items-center gap-3 p-2 rounded-md hover:bg-muted cursor-pointer"
                    onClick={() => handleStartNewChat(user.id)}
                  >
                    <Avatar className="h-10 w-10">
                      <AvatarImage src={user.avatar || "/placeholder.svg"} />
                      <AvatarFallback>{user.initials}</AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-medium">{user.name}</p>
                      <p className="text-sm text-muted-foreground">{user.role}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  )
}
