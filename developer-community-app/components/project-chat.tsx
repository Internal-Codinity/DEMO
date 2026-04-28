"use client"

import { useState } from "react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { MessageSquare, Send, ThumbsUp, Pin, Users } from "lucide-react"
import { useInteractiveHandlers } from "@/components/interactive-handlers"

export default function ProjectChat() {
  const [message, setMessage] = useState("")
  const { handleSendMessage, handlePinMessage, handleStartVoiceHuddle } = useInteractiveHandlers()
  const [reactions, setReactions] = useState<Record<number, Record<string, number>>>({})

  // Mock chat data
  const chatMessages = [
    {
      id: 1,
      user: {
        name: "Sarah Chen",
        username: "sarahcodes",
        avatar: "/placeholder.svg?height=40&width=40&text=SC",
      },
      message: "Just pushed a fix for the authentication bug. Can someone test it on their end?",
      timestamp: "2 hours ago",
      isPinned: true,
      reactions: {
        "👍": 5,
        "🎉": 2,
      },
    },
    {
      id: 2,
      user: {
        name: "Alex Rivera",
        username: "alexdev",
        avatar: "/placeholder.svg?height=40&width=40&text=AR",
      },
      message: "I'll test it right now. Are there any specific steps I should follow?",
      timestamp: "1 hour ago",
      reactions: {
        "👍": 2,
      },
    },
    {
      id: 3,
      user: {
        name: "Sarah Chen",
        username: "sarahcodes",
        avatar: "/placeholder.svg?height=40&width=40&text=SC",
      },
      message: "Just try logging in with your Google account, that's where the issue was happening.",
      timestamp: "1 hour ago",
      reactions: {},
    },
    {
      id: 4,
      user: {
        name: "Maya Johnson",
        username: "mayacodes",
        avatar: "/placeholder.svg?height=40&width=40&text=MJ",
      },
      message: "I'm working on the dashboard UI improvements. Should have something to show by tomorrow.",
      timestamp: "45 minutes ago",
      isPinned: true,
      reactions: {
        "🚀": 7,
        "👍": 3,
      },
    },
    {
      id: 5,
      user: {
        name: "Alex Rivera",
        username: "alexdev",
        avatar: "/placeholder.svg?height=40&width=40&text=AR",
      },
      message: "Just tested the auth fix - it's working perfectly now! Great job @sarahcodes",
      timestamp: "30 minutes ago",
      reactions: {
        "🎉": 4,
        "👍": 2,
      },
    },
    {
      id: 6,
      user: {
        name: "Raj Patel",
        username: "rajdevops",
        avatar: "/placeholder.svg?height=40&width=40&text=RP",
      },
      message: "I've set up the CI/CD pipeline. Now every PR will be automatically tested and deployed to staging.",
      timestamp: "15 minutes ago",
      reactions: {
        "🚀": 5,
        "👍": 3,
      },
    },
  ]

  // Get pinned messages
  const pinnedMessages = chatMessages.filter((msg) => msg.isPinned)

  const handleSend = () => {
    if (message.trim()) {
      handleSendMessage(message, "project1")
      setMessage("")
    }
  }

  const handleReact = (messageId: number, emoji: string) => {
    setReactions((prev) => {
      const currentReactions = prev[messageId] || {}
      const currentCount = currentReactions[emoji] || 0

      return {
        ...prev,
        [messageId]: {
          ...currentReactions,
          [emoji]: currentCount + 1,
        },
      }
    })
  }

  const handlePin = (messageId: number) => {
    handlePinMessage(messageId.toString())
  }

  const startVoiceHuddle = () => {
    handleStartVoiceHuddle("project1")
  }

  return (
    <Card className="border border-border">
      <CardHeader className="p-4 pb-0">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-2">
            <MessageSquare className="h-5 w-5" />
            <h2 className="font-semibold">Public Development Chat</h2>
            <Badge variant="outline" className="flex items-center gap-1">
              <Users className="h-3 w-3" />
              <span>12 online</span>
            </Badge>
          </div>
          <Button variant="outline" size="sm" onClick={startVoiceHuddle}>
            Start Voice Huddle
          </Button>
        </div>
      </CardHeader>

      {pinnedMessages.length > 0 && (
        <div className="p-4 pb-0">
          <div className="bg-card rounded-md p-3 border border-border">
            <div className="flex items-center gap-2 mb-2">
              <Pin className="h-4 w-4 text-accent-orange" />
              <h3 className="text-sm font-medium">Pinned Messages</h3>
            </div>
            <div className="space-y-3">
              {pinnedMessages.map((msg) => (
                <div key={`pinned-${msg.id}`} className="flex items-start gap-3">
                  <Avatar className="h-6 w-6">
                    <AvatarImage src={msg.user.avatar || "/placeholder.svg"} alt={msg.user.name} />
                    <AvatarFallback>{msg.user.name[0]}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <div className="flex items-center gap-1">
                      <span className="text-sm font-medium">{msg.user.name}</span>
                      <span className="text-xs text-muted">@{msg.user.username}</span>
                    </div>
                    <p className="text-sm">{msg.message}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      <CardContent className="p-4 h-[400px] overflow-y-auto space-y-4">
        {chatMessages.map((msg) => {
          // Combine original reactions with any new ones
          const msgReactions = { ...msg.reactions }
          if (reactions[msg.id]) {
            Object.entries(reactions[msg.id]).forEach(([emoji, count]) => {
              msgReactions[emoji] = (msgReactions[emoji] || 0) + count
            })
          }

          return (
            <div key={msg.id} className="flex items-start gap-3">
              <Avatar>
                <AvatarImage src={msg.user.avatar || "/placeholder.svg"} alt={msg.user.name} />
                <AvatarFallback>{msg.user.name[0]}</AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <div className="flex items-center gap-1">
                  <span className="font-medium">{msg.user.name}</span>
                  <span className="text-sm text-muted">@{msg.user.username}</span>
                  <span className="text-xs text-muted">• {msg.timestamp}</span>
                </div>
                <p className="mt-1">{msg.message}</p>

                {Object.keys(msgReactions).length > 0 && (
                  <div className="flex flex-wrap gap-2 mt-2">
                    {Object.entries(msgReactions).map(([emoji, count]) => (
                      <Badge
                        key={emoji}
                        variant="outline"
                        className="flex items-center gap-1 cursor-pointer hover:bg-accent-blue/10"
                        onClick={() => handleReact(msg.id, emoji)}
                      >
                        <span>{emoji}</span>
                        <span>{count}</span>
                      </Badge>
                    ))}
                  </div>
                )}

                <div className="flex gap-2 mt-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-7 px-2 text-muted"
                    onClick={() => handleReact(msg.id, "👍")}
                  >
                    <ThumbsUp className="h-3 w-3 mr-1" />
                    React
                  </Button>
                  <Button variant="ghost" size="sm" className="h-7 px-2 text-muted">
                    Reply
                  </Button>
                  <Button variant="ghost" size="sm" className="h-7 px-2 text-muted" onClick={() => handlePin(msg.id)}>
                    <Pin className="h-3 w-3 mr-1" />
                    Pin
                  </Button>
                </div>
              </div>
            </div>
          )
        })}
      </CardContent>

      <Separator />

      <CardFooter className="p-4">
        <div className="flex w-full items-center gap-2">
          <Avatar className="h-8 w-8">
            <AvatarImage src="/placeholder.svg?height=40&width=40&text=SC" alt="Sarah Chen" />
            <AvatarFallback>SC</AvatarFallback>
          </Avatar>
          <Input
            placeholder="Type your message..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="flex-1"
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault()
                handleSend()
              }
            }}
          />
          <Button size="icon" onClick={handleSend}>
            <Send className="h-4 w-4" />
          </Button>
        </div>
      </CardFooter>
    </Card>
  )
}
