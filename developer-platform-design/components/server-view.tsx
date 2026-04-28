"use client"

import { useState } from "react"
import {
  Hash,
  Users,
  Settings,
  PlusCircle,
  MessageSquare,
  Mic,
  Video,
  Search,
  Send,
  Paperclip,
  Code,
  Smile,
} from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Tooltip, TooltipContent, TooltipTrigger, TooltipProvider } from "@/components/ui/tooltip"
import { cn } from "@/lib/utils"

interface ServerViewProps {
  serverId: string
}

// Sample server data
const serverData = {
  personal: {
    name: "Personal",
    channels: [
      { id: "general", name: "general", type: "text" },
      { id: "ideas", name: "ideas", type: "text" },
      { id: "resources", name: "resources", type: "text" },
      { id: "voice-chat", name: "Voice Chat", type: "voice" },
    ],
  },
  "team-alpha": {
    name: "Team Alpha",
    channels: [
      { id: "announcements", name: "announcements", type: "text" },
      { id: "general", name: "general", type: "text" },
      { id: "frontend", name: "frontend", type: "text" },
      { id: "backend", name: "backend", type: "text" },
      { id: "design", name: "design", type: "text" },
      { id: "standup", name: "Daily Standup", type: "voice" },
      { id: "planning", name: "Sprint Planning", type: "voice" },
    ],
  },
  "project-x": {
    name: "Project X",
    channels: [
      { id: "general", name: "general", type: "text" },
      { id: "tasks", name: "tasks", type: "text" },
      { id: "bugs", name: "bugs", type: "text" },
      { id: "features", name: "features", type: "text" },
      { id: "team-chat", name: "Team Chat", type: "voice" },
    ],
  },
  "dev-ops": {
    name: "DevOps",
    channels: [
      { id: "general", name: "general", type: "text" },
      { id: "deployments", name: "deployments", type: "text" },
      { id: "monitoring", name: "monitoring", type: "text" },
      { id: "incidents", name: "incidents", type: "text" },
      { id: "on-call", name: "On-Call", type: "voice" },
    ],
  },
  frontend: {
    name: "Frontend",
    channels: [
      { id: "general", name: "general", type: "text" },
      { id: "components", name: "components", type: "text" },
      { id: "styling", name: "styling", type: "text" },
      { id: "performance", name: "performance", type: "text" },
      { id: "design-sync", name: "Design Sync", type: "voice" },
    ],
  },
}

// Sample messages data
const messages = [
  {
    id: "1",
    user: { name: "Sarah Chen", avatar: "/placeholder.svg?height=40&width=40", username: "sarahc" },
    content: "Hey team, I just pushed the new button component. Can someone review it?",
    timestamp: "10:32 AM",
    reactions: [
      { emoji: "👍", count: 3 },
      { emoji: "🚀", count: 2 },
    ],
  },
  {
    id: "2",
    user: { name: "Alex Kim", avatar: "/placeholder.svg?height=40&width=40", username: "alexk" },
    content: "I'll take a look at it this afternoon!",
    timestamp: "10:45 AM",
    reactions: [],
  },
  {
    id: "3",
    user: { name: "John Doe", avatar: "/placeholder.svg?height=40&width=40", username: "johnd" },
    content:
      "Here's the code snippet for the animation we discussed:\n```\nconst fadeIn = {\n  initial: { opacity: 0 },\n  animate: { opacity: 1 },\n  transition: { duration: 0.3 }\n};\n```",
    timestamp: "11:15 AM",
    reactions: [{ emoji: "🔥", count: 1 }],
    codeSnippet: true,
  },
  {
    id: "4",
    user: { name: "Miguel Rodriguez", avatar: "/placeholder.svg?height=40&width=40", username: "miguelr" },
    content: "That looks good! I think we should also add a delay option for staggered animations.",
    timestamp: "11:22 AM",
    reactions: [],
  },
  {
    id: "5",
    user: { name: "Priya Sharma", avatar: "/placeholder.svg?height=40&width=40", username: "priyas" },
    content: "I'm working on the navigation component now. Should be ready for review by EOD.",
    timestamp: "11:30 AM",
    reactions: [{ emoji: "👀", count: 2 }],
  },
]

// Sample members data
const members = [
  { id: "1", name: "John Doe", avatar: "/placeholder.svg?height=32&width=32", status: "online", role: "admin" },
  { id: "2", name: "Sarah Chen", avatar: "/placeholder.svg?height=32&width=32", status: "online", role: "member" },
  { id: "3", name: "Alex Kim", avatar: "/placeholder.svg?height=32&width=32", status: "online", role: "member" },
  { id: "4", name: "Miguel Rodriguez", avatar: "/placeholder.svg?height=32&width=32", status: "idle", role: "member" },
  { id: "5", name: "Priya Sharma", avatar: "/placeholder.svg?height=32&width=32", status: "offline", role: "member" },
  { id: "6", name: "Emma Wilson", avatar: "/placeholder.svg?height=32&width=32", status: "offline", role: "member" },
  { id: "7", name: "David Johnson", avatar: "/placeholder.svg?height=32&width=32", status: "offline", role: "member" },
]

export function ServerView({ serverId }: ServerViewProps) {
  const [activeChannel, setActiveChannel] = useState("general")
  const [showMembers, setShowMembers] = useState(true)
  const [messageInput, setMessageInput] = useState("")

  const server = serverData[serverId as keyof typeof serverData]

  if (!server) {
    return <div className="flex h-full items-center justify-center">Server not found</div>
  }

  return (
    <TooltipProvider>
      <div className="flex h-full">
        {/* Server Channels Sidebar */}
        <div className="flex w-60 flex-col border-r bg-muted/30">
          <div className="flex h-12 items-center border-b px-4">
            <h2 className="flex-1 font-semibold">{server.name}</h2>
            <Button variant="ghost" size="icon" className="h-8 w-8">
              <Settings className="h-4 w-4" />
            </Button>
          </div>

          <div className="flex-1 overflow-auto p-2">
            <div className="mb-2">
              <div className="flex items-center justify-between px-2 py-1.5">
                <h3 className="text-xs font-semibold text-muted-foreground">TEXT CHANNELS</h3>
                <Button variant="ghost" size="icon" className="h-5 w-5">
                  <PlusCircle className="h-3.5 w-3.5" />
                </Button>
              </div>
              <div className="space-y-[2px]">
                {server.channels
                  .filter((channel) => channel.type === "text")
                  .map((channel) => (
                    <Button
                      key={channel.id}
                      variant="ghost"
                      className={cn(
                        "w-full justify-start px-2",
                        activeChannel === channel.id && "bg-accent font-medium",
                      )}
                      onClick={() => setActiveChannel(channel.id)}
                    >
                      <Hash className="mr-2 h-4 w-4" />
                      {channel.name}
                    </Button>
                  ))}
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between px-2 py-1.5">
                <h3 className="text-xs font-semibold text-muted-foreground">VOICE CHANNELS</h3>
                <Button variant="ghost" size="icon" className="h-5 w-5">
                  <PlusCircle className="h-3.5 w-3.5" />
                </Button>
              </div>
              <div className="space-y-[2px]">
                {server.channels
                  .filter((channel) => channel.type === "voice")
                  .map((channel) => (
                    <Button key={channel.id} variant="ghost" className="w-full justify-start px-2">
                      <Mic className="mr-2 h-4 w-4" />
                      {channel.name}
                    </Button>
                  ))}
              </div>
            </div>
          </div>

          <div className="border-t p-2">
            <div className="flex items-center gap-2 rounded-md bg-background p-2">
              <Avatar className="h-8 w-8">
                <AvatarImage src="/placeholder.svg?height=32&width=32" />
                <AvatarFallback>JD</AvatarFallback>
              </Avatar>
              <div className="flex flex-1 flex-col">
                <span className="text-xs font-medium">John Doe</span>
                <span className="text-xs text-muted-foreground">@johndoe</span>
              </div>
              <div className="flex gap-1">
                <Button variant="ghost" size="icon" className="h-7 w-7">
                  <Mic className="h-3.5 w-3.5" />
                </Button>
                <Button variant="ghost" size="icon" className="h-7 w-7">
                  <Settings className="h-3.5 w-3.5" />
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Main Chat Area */}
        <div className="flex flex-1 flex-col">
          <div className="flex h-12 items-center justify-between border-b px-4">
            <div className="flex items-center">
              <Hash className="mr-2 h-5 w-5 text-muted-foreground" />
              <h2 className="font-medium">{activeChannel}</h2>
            </div>
            <div className="flex items-center gap-2">
              <div className="relative">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input type="text" placeholder="Search..." className="w-48 pl-8" />
              </div>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button variant="ghost" size="icon" onClick={() => setShowMembers(!showMembers)}>
                    <Users className="h-5 w-5" />
                  </Button>
                </TooltipTrigger>
                <TooltipContent>{showMembers ? "Hide" : "Show"} Member List</TooltipContent>
              </Tooltip>
              <Button variant="ghost" size="icon">
                <Video className="h-5 w-5" />
              </Button>
            </div>
          </div>

          <div className="flex flex-1 overflow-hidden">
            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4">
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
                      <div className={cn("mt-1", message.codeSnippet && "rounded-md bg-muted p-3 font-mono text-sm")}>
                        {message.content}
                      </div>
                      {message.reactions.length > 0 && (
                        <div className="mt-1 flex gap-1">
                          {message.reactions.map((reaction, index) => (
                            <div key={index} className="flex items-center rounded-full bg-muted px-2 py-0.5 text-xs">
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
            </div>

            {/* Members Sidebar */}
            {showMembers && (
              <div className="w-60 border-l bg-muted/30 p-3">
                <h3 className="mb-2 px-2 text-xs font-semibold text-muted-foreground">MEMBERS — {members.length}</h3>
                <div className="space-y-[2px]">
                  {members.map((member) => (
                    <div key={member.id} className="flex items-center gap-2 rounded-md px-2 py-1.5 hover:bg-muted">
                      <div className="relative">
                        <Avatar className="h-7 w-7">
                          <AvatarImage src={member.avatar || "/placeholder.svg"} />
                          <AvatarFallback>{member.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <span
                          className={cn(
                            "absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full border-2 border-background",
                            member.status === "online" && "bg-green-500",
                            member.status === "idle" && "bg-yellow-500",
                            member.status === "offline" && "bg-gray-400",
                          )}
                        />
                      </div>
                      <div className="flex flex-col">
                        <span className="text-sm">{member.name}</span>
                        {member.role === "admin" && <span className="text-xs text-muted-foreground">Admin</span>}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Message Input */}
          <div className="border-t p-3">
            <div className="flex items-center gap-2 rounded-md border bg-background p-2">
              <Button variant="ghost" size="icon" className="h-8 w-8">
                <PlusCircle className="h-5 w-5" />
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
        </div>
      </div>
    </TooltipProvider>
  )
}
