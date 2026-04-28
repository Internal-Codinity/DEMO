"use client"

import { useState } from "react"
import {
  Hash,
  Mic,
  Video,
  Users,
  Search,
  Send,
  Paperclip,
  Code,
  Smile,
  Phone,
  PhoneOff,
  MicOff,
  VideoOff,
  ScreenShare,
  ScreenShareIcon as StopScreenShare,
  Plus,
  Settings,
  MessageSquare,
  Volume2,
  UserPlus,
  Bell,
} from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import { ScrollArea } from "@/components/ui/scroll-area"

// Sample users data
const users = [
  { id: "1", name: "John Doe", avatar: "/placeholder.svg?height=40&width=40", status: "online", role: "Owner" },
  { id: "2", name: "Sarah Chen", avatar: "/placeholder.svg?height=40&width=40", status: "online", role: "Admin" },
  { id: "3", name: "Alex Kim", avatar: "/placeholder.svg?height=40&width=40", status: "online", role: "Developer" },
  {
    id: "4",
    name: "Miguel Rodriguez",
    avatar: "/placeholder.svg?height=40&width=40",
    status: "idle",
    role: "Developer",
  },
  { id: "5", name: "Priya Sharma", avatar: "/placeholder.svg?height=40&width=40", status: "offline", role: "Designer" },
  { id: "6", name: "Emma Wilson", avatar: "/placeholder.svg?height=40&width=40", status: "offline", role: "Developer" },
  {
    id: "7",
    name: "David Johnson",
    avatar: "/placeholder.svg?height=40&width=40",
    status: "offline",
    role: "Developer",
  },
]

// Sample channels data
const channels = [
  { id: "general", name: "general", type: "text", unread: true },
  { id: "announcements", name: "announcements", type: "text", unread: false },
  { id: "development", name: "development", type: "text", unread: true },
  { id: "design", name: "design", type: "text", unread: false },
  { id: "daily-standup", name: "Daily Standup", type: "voice", active: true, participants: 3 },
  { id: "planning", name: "Sprint Planning", type: "voice", active: false },
]

// Sample messages data
const messages = [
  {
    id: "1",
    user: { name: "Sarah Chen", avatar: "/placeholder.svg?height=40&width=40", status: "online" },
    content: "Hey team, I just pushed the new button component. Can someone review it?",
    timestamp: "10:32 AM",
    reactions: [
      { emoji: "👍", count: 3 },
      { emoji: "🚀", count: 2 },
    ],
  },
  {
    id: "2",
    user: { name: "Alex Kim", avatar: "/placeholder.svg?height=40&width=40", status: "online" },
    content: "I'll take a look at it this afternoon!",
    timestamp: "10:45 AM",
    reactions: [],
  },
  {
    id: "3",
    user: { name: "John Doe", avatar: "/placeholder.svg?height=40&width=40", status: "online" },
    content:
      "Here's the code snippet for the animation we discussed:\n```\nconst fadeIn = {\n  initial: { opacity: 0 },\n  animate: { opacity: 1 },\n  transition: { duration: 0.3 }\n};\n```",
    timestamp: "11:15 AM",
    reactions: [{ emoji: "🔥", count: 1 }],
    codeSnippet: true,
  },
  {
    id: "4",
    user: { name: "Miguel Rodriguez", avatar: "/placeholder.svg?height=40&width=40", status: "idle" },
    content: "That looks good! I think we should also add a delay option for staggered animations.",
    timestamp: "11:22 AM",
    reactions: [],
  },
  {
    id: "5",
    user: { name: "Priya Sharma", avatar: "/placeholder.svg?height=40&width=40", status: "offline" },
    content: "I'm working on the navigation component now. Should be ready for review by EOD.",
    timestamp: "11:30 AM",
    reactions: [{ emoji: "👀", count: 2 }],
  },
]

export function CollaborationView() {
  const [activeChannel, setActiveChannel] = useState("general")
  const [messageInput, setMessageInput] = useState("")
  const [searchQuery, setSearchQuery] = useState("")
  const [activeTab, setActiveTab] = useState<"chat" | "voice">("chat")
  const [inCall, setInCall] = useState(false)
  const [micEnabled, setMicEnabled] = useState(true)
  const [videoEnabled, setVideoEnabled] = useState(true)
  const [screenShareEnabled, setScreenShareEnabled] = useState(false)

  const filteredUsers = users.filter((user) => user.name.toLowerCase().includes(searchQuery.toLowerCase()))

  const filteredChannels = channels.filter((channel) => channel.name.toLowerCase().includes(searchQuery.toLowerCase()))

  return (
    <div className="flex h-full">
      {/* Channels Sidebar */}
      <div className="flex w-60 flex-col border-r border-border bg-card">
        <div className="flex h-12 items-center justify-between border-b border-border px-4">
          <h2 className="text-base font-semibold">Collaboration</h2>
          <Button variant="ghost" size="icon" className="h-8 w-8">
            <Settings className="h-4 w-4" />
          </Button>
        </div>

        <div className="p-2">
          <div className="relative mb-2">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Search..."
              className="pl-8"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <Tabs value={activeTab} onValueChange={(value) => setActiveTab(value as any)} className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="chat">
                <MessageSquare className="mr-2 h-4 w-4" />
                Chat
              </TabsTrigger>
              <TabsTrigger value="voice">
                <Volume2 className="mr-2 h-4 w-4" />
                Voice
              </TabsTrigger>
            </TabsList>

            <TabsContent value="chat" className="mt-2 space-y-1">
              <div className="flex items-center justify-between px-2 py-1">
                <h3 className="text-xs font-semibold text-muted-foreground">TEXT CHANNELS</h3>
                <Button variant="ghost" size="icon" className="h-5 w-5">
                  <Plus className="h-3.5 w-3.5" />
                </Button>
              </div>

              {filteredChannels
                .filter((channel) => channel.type === "text")
                .map((channel) => (
                  <Button
                    key={channel.id}
                    variant="ghost"
                    className={cn(
                      "w-full justify-start px-2",
                      activeChannel === channel.id && "bg-accent font-medium",
                      channel.unread && "font-medium",
                    )}
                    onClick={() => setActiveChannel(channel.id)}
                  >
                    <Hash className="mr-2 h-4 w-4" />
                    <span>{channel.name}</span>
                    {channel.unread && <Badge className="ml-auto h-2 w-2 rounded-full p-0" variant="default" />}
                  </Button>
                ))}
            </TabsContent>

            <TabsContent value="voice" className="mt-2 space-y-1">
              <div className="flex items-center justify-between px-2 py-1">
                <h3 className="text-xs font-semibold text-muted-foreground">VOICE CHANNELS</h3>
                <Button variant="ghost" size="icon" className="h-5 w-5">
                  <Plus className="h-3.5 w-3.5" />
                </Button>
              </div>

              {filteredChannels
                .filter((channel) => channel.type === "voice")
                .map((channel) => (
                  <div key={channel.id} className="px-1">
                    <Button
                      variant="ghost"
                      className={cn(
                        "w-full justify-start px-2",
                        activeChannel === channel.id && "bg-accent font-medium",
                      )}
                      onClick={() => {
                        setActiveChannel(channel.id)
                        setActiveTab("voice")
                      }}
                    >
                      <Volume2 className="mr-2 h-4 w-4" />
                      <span>{channel.name}</span>
                      {channel.active && (
                        <Badge variant="outline" className="ml-auto text-xs">
                          {channel.participants}
                        </Badge>
                      )}
                    </Button>

                    {channel.active && (
                      <div className="ml-8 mt-1 space-y-1">
                        {users.slice(0, channel.participants).map((user) => (
                          <div key={user.id} className="flex items-center gap-2 py-1 text-sm">
                            <div className="relative">
                              <Avatar className="h-6 w-6">
                                <AvatarImage src={user.avatar || "/placeholder.svg"} />
                                <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                              </Avatar>
                              <span
                                className={cn(
                                  "absolute bottom-0 right-0 h-2 w-2 rounded-full border border-background",
                                  user.status === "online" ? "bg-green-500" : "bg-yellow-500",
                                )}
                              />
                            </div>
                            <span className="text-xs">{user.name}</span>
                            <Mic className="ml-auto h-3 w-3 text-muted-foreground" />
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
            </TabsContent>
          </Tabs>
        </div>

        <div className="mt-auto border-t border-border p-2">
          <div className="flex items-center justify-between rounded-md bg-background p-2">
            <div className="flex items-center gap-2">
              <Avatar className="h-8 w-8">
                <AvatarImage src="/placeholder.svg?height=32&width=32" />
                <AvatarFallback>JD</AvatarFallback>
              </Avatar>
              <div>
                <p className="text-xs font-medium">John Doe</p>
                <p className="text-xs text-muted-foreground">Online</p>
              </div>
            </div>
            <Button variant="ghost" size="icon" className="h-7 w-7">
              <Settings className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex flex-1 flex-col">
        {activeTab === "chat" ? (
          <>
            {/* Chat Header */}
            <div className="flex h-12 items-center justify-between border-b border-border px-4">
              <div className="flex items-center">
                <Hash className="mr-2 h-5 w-5 text-muted-foreground" />
                <h2 className="font-medium">{activeChannel}</h2>
              </div>
              <div className="flex items-center gap-2">
                <Button variant="ghost" size="icon">
                  <Bell className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="icon">
                  <Users className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="icon">
                  <Search className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {/* Chat Messages */}
            <ScrollArea className="flex-1 p-4">
              <div className="space-y-4">
                {messages.map((message) => (
                  <div key={message.id} className="group flex gap-3">
                    <Avatar className="mt-0.5 h-10 w-10">
                      <AvatarImage src={message.user.avatar || "/placeholder.svg"} />
                      <AvatarFallback>{message.user.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <div className="flex items-baseline">
                        <span className="mr-2 font-medium">{message.user.name}</span>
                        <span className="text-xs text-muted-foreground">{message.timestamp}</span>
                      </div>
                      <div
                        className={cn("mt-1", message.codeSnippet && "rounded-md bg-secondary p-3 font-mono text-sm")}
                      >
                        {message.content}
                      </div>
                      {message.reactions.length > 0 && (
                        <div className="mt-1 flex gap-1">
                          {message.reactions.map((reaction, index) => (
                            <div
                              key={index}
                              className="flex items-center rounded-full bg-secondary px-2 py-0.5 text-xs"
                            >
                              <span className="mr-1">{reaction.emoji}</span>
                              <span>{reaction.count}</span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                    <div className="invisible flex gap-1 self-start group-hover:visible">
                      <Button variant="ghost" size="icon" className="h-7 w-7">
                        <Smile className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="icon" className="h-7 w-7">
                        <MessageSquare className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>

            {/* Message Input */}
            <div className="border-t border-border p-3">
              <div className="flex items-center gap-2 rounded-md border border-border bg-background p-2">
                <Button variant="ghost" size="icon" className="h-8 w-8">
                  <Plus className="h-5 w-5" />
                </Button>
                <Input
                  type="text"
                  placeholder={`Message #${activeChannel}`}
                  className="flex-1 border-0 bg-transparent focus-visible:ring-0 focus-visible:ring-offset-0"
                  value={messageInput}
                  onChange={(e) => setMessageInput(e.target.value)}
                />
                <Button variant="ghost" size="icon" className="h-8 w-8">
                  <Paperclip className="h-5 w-5" />
                </Button>
                <Button variant="ghost" size="icon" className="h-8 w-8">
                  <Code className="h-5 w-5" />
                </Button>
                <Button variant="ghost" size="icon" className="h-8 w-8">
                  <Smile className="h-5 w-5" />
                </Button>
                <Button size="icon" className="h-8 w-8" disabled={!messageInput.trim()}>
                  <Send className="h-5 w-5" />
                </Button>
              </div>
            </div>
          </>
        ) : (
          <>
            {/* Voice Call UI */}
            <div className="flex h-12 items-center justify-between border-b border-border px-4">
              <div className="flex items-center">
                <Volume2 className="mr-2 h-5 w-5 text-muted-foreground" />
                <h2 className="font-medium">{channels.find((c) => c.id === activeChannel)?.name || "Voice Channel"}</h2>
              </div>
              <div className="flex items-center gap-2">
                <Button variant="ghost" size="icon">
                  <Users className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="icon">
                  <Settings className="h-4 w-4" />
                </Button>
              </div>
            </div>

            <div className="flex flex-1 flex-col items-center justify-center p-6">
              {!inCall ? (
                <div className="text-center">
                  <div className="mb-4 flex justify-center">
                    <div className="flex h-20 w-20 items-center justify-center rounded-full bg-primary">
                      <Volume2 className="h-10 w-10 text-primary-foreground" />
                    </div>
                  </div>
                  <h2 className="mb-2 text-xl font-bold">Join Voice Channel</h2>
                  <p className="mb-6 text-muted-foreground">
                    {channels.find((c) => c.id === activeChannel)?.name || "Voice Channel"}
                  </p>
                  <Button onClick={() => setInCall(true)} className="gap-2">
                    <Phone className="h-4 w-4" />
                    Join Call
                  </Button>
                </div>
              ) : (
                <div className="w-full">
                  <div className="mb-8 grid grid-cols-2 gap-4 md:grid-cols-3">
                    {users.slice(0, 6).map((user) => (
                      <div key={user.id} className="flex flex-col items-center rounded-lg bg-secondary p-4 text-center">
                        <Avatar className="mb-2 h-16 w-16">
                          <AvatarImage src={user.avatar || "/placeholder.svg"} />
                          <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <p className="font-medium">{user.name}</p>
                        <p className="text-xs text-muted-foreground">{user.role}</p>
                        <div className="mt-2 flex gap-1">
                          {user.id === "1" ? (
                            <>
                              {micEnabled ? (
                                <Badge variant="outline" className="bg-green-500/10 text-green-500">
                                  <Mic className="mr-1 h-3 w-3" />
                                  On
                                </Badge>
                              ) : (
                                <Badge variant="outline" className="bg-destructive/10 text-destructive">
                                  <MicOff className="mr-1 h-3 w-3" />
                                  Off
                                </Badge>
                              )}
                              {videoEnabled ? (
                                <Badge variant="outline" className="bg-green-500/10 text-green-500">
                                  <Video className="mr-1 h-3 w-3" />
                                  On
                                </Badge>
                              ) : (
                                <Badge variant="outline" className="bg-destructive/10 text-destructive">
                                  <VideoOff className="mr-1 h-3 w-3" />
                                  Off
                                </Badge>
                              )}
                            </>
                          ) : (
                            <Badge variant="outline" className="bg-green-500/10 text-green-500">
                              <Mic className="mr-1 h-3 w-3" />
                              On
                            </Badge>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="flex justify-center gap-2">
                    <Button
                      variant={micEnabled ? "outline" : "destructive"}
                      size="icon"
                      className="h-12 w-12 rounded-full"
                      onClick={() => setMicEnabled(!micEnabled)}
                    >
                      {micEnabled ? <Mic className="h-5 w-5" /> : <MicOff className="h-5 w-5" />}
                    </Button>
                    <Button
                      variant={videoEnabled ? "outline" : "destructive"}
                      size="icon"
                      className="h-12 w-12 rounded-full"
                      onClick={() => setVideoEnabled(!videoEnabled)}
                    >
                      {videoEnabled ? <Video className="h-5 w-5" /> : <VideoOff className="h-5 w-5" />}
                    </Button>
                    <Button
                      variant={screenShareEnabled ? "default" : "outline"}
                      size="icon"
                      className="h-12 w-12 rounded-full"
                      onClick={() => setScreenShareEnabled(!screenShareEnabled)}
                    >
                      {screenShareEnabled ? (
                        <StopScreenShare className="h-5 w-5" />
                      ) : (
                        <ScreenShare className="h-5 w-5" />
                      )}
                    </Button>
                    <Button
                      variant="destructive"
                      size="icon"
                      className="h-12 w-12 rounded-full"
                      onClick={() => setInCall(false)}
                    >
                      <PhoneOff className="h-5 w-5" />
                    </Button>
                  </div>
                </div>
              )}
            </div>
          </>
        )}
      </div>

      {/* Members Sidebar */}
      <div className="w-60 border-l border-border bg-card">
        <div className="flex h-12 items-center justify-between border-b border-border px-4">
          <h2 className="text-sm font-medium">Members</h2>
          <Button variant="ghost" size="icon" className="h-8 w-8">
            <UserPlus className="h-4 w-4" />
          </Button>
        </div>

        <ScrollArea className="h-[calc(100%-3rem)]">
          <div className="p-2">
            <div className="mb-4">
              <h3 className="px-2 py-1 text-xs font-semibold text-muted-foreground">
                ONLINE — {filteredUsers.filter((u) => u.status === "online").length}
              </h3>
              <div className="space-y-1">
                {filteredUsers
                  .filter((user) => user.status === "online")
                  .map((user) => (
                    <div key={user.id} className="flex items-center gap-2 rounded-md px-2 py-1.5 hover:bg-secondary">
                      <div className="relative">
                        <Avatar className="h-7 w-7">
                          <AvatarImage src={user.avatar || "/placeholder.svg"} />
                          <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <span className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full border-2 border-background bg-green-500" />
                      </div>
                      <div className="flex flex-col">
                        <span className="text-sm">{user.name}</span>
                        <span className="text-xs text-muted-foreground">{user.role}</span>
                      </div>
                    </div>
                  ))}
              </div>
            </div>

            <div className="mb-4">
              <h3 className="px-2 py-1 text-xs font-semibold text-muted-foreground">
                IDLE — {filteredUsers.filter((u) => u.status === "idle").length}
              </h3>
              <div className="space-y-1">
                {filteredUsers
                  .filter((user) => user.status === "idle")
                  .map((user) => (
                    <div key={user.id} className="flex items-center gap-2 rounded-md px-2 py-1.5 hover:bg-secondary">
                      <div className="relative">
                        <Avatar className="h-7 w-7">
                          <AvatarImage src={user.avatar || "/placeholder.svg"} />
                          <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <span className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full border-2 border-background bg-yellow-500" />
                      </div>
                      <div className="flex flex-col">
                        <span className="text-sm">{user.name}</span>
                        <span className="text-xs text-muted-foreground">{user.role}</span>
                      </div>
                    </div>
                  ))}
              </div>
            </div>

            <div>
              <h3 className="px-2 py-1 text-xs font-semibold text-muted-foreground">
                OFFLINE — {filteredUsers.filter((u) => u.status === "offline").length}
              </h3>
              <div className="space-y-1">
                {filteredUsers
                  .filter((user) => user.status === "offline")
                  .map((user) => (
                    <div key={user.id} className="flex items-center gap-2 rounded-md px-2 py-1.5 hover:bg-secondary">
                      <div className="relative">
                        <Avatar className="h-7 w-7">
                          <AvatarImage src={user.avatar || "/placeholder.svg"} />
                          <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <span className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full border-2 border-background bg-gray-400" />
                      </div>
                      <div className="flex flex-col">
                        <span className="text-sm">{user.name}</span>
                        <span className="text-xs text-muted-foreground">{user.role}</span>
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          </div>
        </ScrollArea>
      </div>
    </div>
  )
}
