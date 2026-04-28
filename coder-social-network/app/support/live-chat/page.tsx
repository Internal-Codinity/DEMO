"use client"

import type React from "react"

import { useState, useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Send, PaperclipIcon, Smile, Bot, User, Clock, Info, ThumbsUp, ThumbsDown } from "lucide-react"

export default function LiveChatPage() {
  const [messages, setMessages] = useState<
    Array<{
      id: string
      content: string
      sender: "user" | "bot"
      timestamp: Date
      status?: "sending" | "sent" | "read"
    }>
  >([
    {
      id: "1",
      content: "👋 Hi there! Welcome to DevBits support. How can I help you today?",
      sender: "bot",
      timestamp: new Date(Date.now() - 60000),
    },
  ])
  const [inputValue, setInputValue] = useState("")
  const [isTyping, setIsTyping] = useState(false)
  const [agentStatus, setAgentStatus] = useState<"available" | "busy" | "away">("available")
  const messagesEndRef = useRef<HTMLDivElement>(null)

  // Auto-scroll to bottom when messages change
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages])

  // Simulate agent status changes
  useEffect(() => {
    const statusInterval = setInterval(() => {
      const statuses: Array<"available" | "busy" | "away"> = ["available", "busy", "away"]
      const randomStatus = statuses[Math.floor(Math.random() * statuses.length)]
      setAgentStatus(randomStatus)
    }, 30000) // Change every 30 seconds

    return () => clearInterval(statusInterval)
  }, [])

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault()
    if (!inputValue.trim()) return

    // Add user message
    const userMessage = {
      id: Date.now().toString(),
      content: inputValue,
      sender: "user" as const,
      timestamp: new Date(),
      status: "sending" as const,
    }
    setMessages((prev) => [...prev, userMessage])
    setInputValue("")

    // Simulate message being sent
    setTimeout(() => {
      setMessages((prev) => prev.map((msg) => (msg.id === userMessage.id ? { ...msg, status: "sent" as const } : msg)))
    }, 500)

    // Simulate bot typing
    setIsTyping(true)
    setTimeout(() => {
      setIsTyping(false)

      // Simulate bot response
      const botResponses = [
        "Thanks for reaching out! I'm looking into this for you.",
        "I understand your concern. Let me check our documentation for a solution.",
        "That's a great question! Here's what you need to know...",
        "I'm sorry you're experiencing this issue. Let's troubleshoot together.",
        "Have you tried clearing your cache and cookies? That often resolves this type of issue.",
      ]
      const randomResponse = botResponses[Math.floor(Math.random() * botResponses.length)]

      setMessages((prev) => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          content: randomResponse,
          sender: "bot",
          timestamp: new Date(),
        },
      ])
    }, 2000)
  }

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
  }

  return (
    <div className="container py-10 animate-fade-in">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold tracking-tight md:text-4xl heading-gradient mb-4">Live Support Chat</h1>
          <p className="text-muted-foreground">Get real-time assistance from our support team</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="md:col-span-3">
            <Card className="h-[600px] flex flex-col">
              <CardHeader className="border-b px-4 py-3">
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-3">
                    <Avatar>
                      <AvatarImage src="/placeholder.svg?height=40&width=40" />
                      <AvatarFallback>DB</AvatarFallback>
                    </Avatar>
                    <div>
                      <CardTitle className="text-base">DevBits Support</CardTitle>
                      <div className="flex items-center gap-1">
                        <span
                          className={`h-2 w-2 rounded-full ${
                            agentStatus === "available"
                              ? "bg-green-500"
                              : agentStatus === "busy"
                                ? "bg-yellow-500"
                                : "bg-red-500"
                          }`}
                        />
                        <CardDescription className="text-xs">
                          {agentStatus === "available"
                            ? "Online - Typically replies in minutes"
                            : agentStatus === "busy"
                              ? "Busy - Replies may be delayed"
                              : "Away - Will respond when available"}
                        </CardDescription>
                      </div>
                    </div>
                  </div>
                  <Badge variant="outline">Case #12345</Badge>
                </div>
              </CardHeader>
              <CardContent className="flex-1 overflow-auto p-4">
                <div className="space-y-4">
                  {messages.map((message) => (
                    <div
                      key={message.id}
                      className={`flex ${message.sender === "user" ? "justify-end" : "justify-start"}`}
                    >
                      <div
                        className={`max-w-[80%] rounded-lg p-3 ${
                          message.sender === "user" ? "bg-primary text-primary-foreground" : "bg-muted text-foreground"
                        }`}
                      >
                        <p>{message.content}</p>
                        <div
                          className={`flex items-center gap-1 mt-1 text-xs ${
                            message.sender === "user" ? "text-primary-foreground/70" : "text-muted-foreground"
                          } justify-end`}
                        >
                          {formatTime(message.timestamp)}
                          {message.sender === "user" && message.status && (
                            <span>
                              {message.status === "sending" && "• Sending..."}
                              {message.status === "sent" && "• Sent"}
                              {message.status === "read" && "• Read"}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                  {isTyping && (
                    <div className="flex justify-start">
                      <div className="max-w-[80%] rounded-lg p-3 bg-muted text-foreground">
                        <div className="flex items-center gap-2">
                          <div className="flex gap-1">
                            <span className="animate-bounce">.</span>
                            <span className="animate-bounce" style={{ animationDelay: "0.2s" }}>
                              .
                            </span>
                            <span className="animate-bounce" style={{ animationDelay: "0.4s" }}>
                              .
                            </span>
                          </div>
                          <span className="text-xs text-muted-foreground">Support agent is typing</span>
                        </div>
                      </div>
                    </div>
                  )}
                  <div ref={messagesEndRef} />
                </div>
              </CardContent>
              <CardFooter className="border-t p-4">
                <form onSubmit={handleSendMessage} className="flex w-full gap-2">
                  <Button type="button" variant="ghost" size="icon">
                    <PaperclipIcon className="h-5 w-5" />
                  </Button>
                  <Input
                    placeholder="Type your message..."
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    className="flex-1"
                  />
                  <Button type="button" variant="ghost" size="icon">
                    <Smile className="h-5 w-5" />
                  </Button>
                  <Button type="submit" size="icon">
                    <Send className="h-5 w-5" />
                  </Button>
                </form>
              </CardFooter>
            </Card>
          </div>

          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Chat Options</CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <Tabs defaultValue="chat">
                  <TabsList className="grid w-full grid-cols-2">
                    <TabsTrigger value="chat">
                      <User className="h-4 w-4 mr-2" />
                      Human
                    </TabsTrigger>
                    <TabsTrigger value="bot">
                      <Bot className="h-4 w-4 mr-2" />
                      AI Bot
                    </TabsTrigger>
                  </TabsList>
                </Tabs>
                <div className="p-4 pt-2">
                  <p className="text-sm text-muted-foreground">
                    You're currently chatting with our AI support bot. A human agent will join if needed.
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-base flex items-center gap-2">
                  <Info className="h-4 w-4" />
                  Support Info
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 text-sm">
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-muted-foreground" />
                  <div>
                    <p className="font-medium">Support Hours</p>
                    <p className="text-muted-foreground">9AM - 5PM PT, Mon-Fri</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <User className="h-4 w-4 text-muted-foreground" />
                  <div>
                    <p className="font-medium">Your Account</p>
                    <p className="text-muted-foreground">Premium Plan</p>
                  </div>
                </div>
                <Separator />
                <div>
                  <p className="font-medium mb-1">Quick Actions</p>
                  <div className="space-y-2">
                    <Button variant="outline" size="sm" className="w-full justify-start">
                      View Knowledge Base
                    </Button>
                    <Button variant="outline" size="sm" className="w-full justify-start">
                      Email Transcript
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-base">Rate this conversation</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex justify-center gap-4">
                  <Button variant="outline" size="icon" className="h-10 w-10 rounded-full">
                    <ThumbsUp className="h-5 w-5" />
                  </Button>
                  <Button variant="outline" size="icon" className="h-10 w-10 rounded-full">
                    <ThumbsDown className="h-5 w-5" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
