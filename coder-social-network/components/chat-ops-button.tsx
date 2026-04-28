"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Separator } from "@/components/ui/separator"
import { CreateBitDialog } from "@/components/create-bit-dialog"
import {
  Plus,
  X,
  Send,
  Bot,
  Code,
  Terminal,
  Sparkles,
  Loader2,
  MessageSquare,
  FileText,
  ImageIcon,
  LinkIcon,
} from "lucide-react"
import { showNotification } from "@/lib/utils/notifications"
import { cn } from "@/lib/utils"

export function ChatOpsButton() {
  const [isOpen, setIsOpen] = useState(false)
  const [isExpanded, setIsExpanded] = useState(false)
  const [message, setMessage] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [messages, setMessages] = useState<{ role: "user" | "assistant"; content: string }[]>([])
  const [longPressTimer, setLongPressTimer] = useState<NodeJS.Timeout | null>(null)
  const [isLongPress, setIsLongPress] = useState(false)
  const [createBitOpen, setCreateBitOpen] = useState(false)
  const [isAnimating, setIsAnimating] = useState(false)
  const [createBitType, setCreateBitType] = useState("")
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const buttonRef = useRef<HTMLButtonElement>(null)

  // Scroll to bottom when messages change
  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" })
    }
  }, [messages])

  // Focus input when chat is opened
  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus()
    }
  }, [isOpen])

  const handleButtonClick = () => {
    if (isLongPress) {
      setIsLongPress(false)
      return
    }

    // Single click opens create bit dialog
    setCreateBitOpen(true)
  }

  const handleLongPressStart = () => {
    const timer = setTimeout(() => {
      setIsLongPress(true)

      // Trigger ripple animation
      setIsAnimating(true)
      setTimeout(() => setIsAnimating(false), 1000)

      // Open ChatOps
      setIsOpen(true)

      // Vibrate if supported
      if (navigator.vibrate) {
        navigator.vibrate([50, 20, 100])
      }
    }, 500) // 500ms for long press

    setLongPressTimer(timer)
  }

  const handleLongPressEnd = () => {
    if (longPressTimer) {
      clearTimeout(longPressTimer)
      setLongPressTimer(null)
    }
  }

  const handleSendMessage = () => {
    if (!message.trim()) return

    // Add user message
    setMessages((prev) => [...prev, { role: "user", content: message }])

    // Clear input
    setMessage("")

    // Simulate loading
    setIsLoading(true)

    // Simulate response after delay
    setTimeout(() => {
      const responses = [
        "I've analyzed your code and found a potential optimization in your algorithm.",
        "I've created a new API endpoint for you at /api/data. You can now fetch data with proper authentication.",
        "I've deployed your changes to the staging environment. You can test them at https://staging.devbits.app",
        "I've run the tests and all 42 tests are passing. Your code coverage is at 87%.",
        "I've updated your database schema with the new fields you requested.",
      ]

      const randomResponse = responses[Math.floor(Math.random() * responses.length)]

      setMessages((prev) => [...prev, { role: "assistant", content: randomResponse }])
      setIsLoading(false)

      showNotification({
        title: "ChatOps",
        description: "Operation completed successfully!",
        type: "success",
      })
    }, 1500)
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage()
    }
  }

  return (
    <>
      <div className="fixed bottom-6 right-6 z-50">
        {/* Chat Interface */}
        {isOpen && (
          <Card className="absolute bottom-16 right-0 w-80 md:w-96 shadow-lg overflow-hidden flex flex-col h-96 animate-in slide-in-from-bottom-10 duration-300">
            <div className="p-3 border-b flex items-center justify-between bg-primary text-primary-foreground">
              <div className="flex items-center gap-2">
                <Bot className="h-5 w-5" />
                <span className="font-medium">DevBits ChatOps</span>
              </div>
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8 text-primary-foreground/80 hover:text-primary-foreground hover:bg-primary/80"
                onClick={() => setIsOpen(false)}
              >
                <X className="h-4 w-4" />
              </Button>
            </div>

            <ScrollArea className="flex-1 p-3">
              {messages.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center p-4 text-muted-foreground">
                  <Bot className="h-12 w-12 mb-4 text-primary/20" />
                  <h3 className="font-medium mb-1">DevBits ChatOps Assistant</h3>
                  <p className="text-sm mb-4">
                    I can help you with coding tasks, deployments, and managing your DevBits experience.
                  </p>
                  <div className="grid grid-cols-2 gap-2 w-full">
                    <Button
                      variant="outline"
                      size="sm"
                      className="text-xs justify-start"
                      onClick={() => setMessage("Deploy my latest changes")}
                    >
                      <Terminal className="h-3 w-3 mr-1" />
                      Deploy changes
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      className="text-xs justify-start"
                      onClick={() => setMessage("Run tests for my project")}
                    >
                      <Code className="h-3 w-3 mr-1" />
                      Run tests
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      className="text-xs justify-start"
                      onClick={() => setMessage("Create a new API endpoint")}
                    >
                      <Sparkles className="h-3 w-3 mr-1" />
                      Create API
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      className="text-xs justify-start"
                      onClick={() => setMessage("Update database schema")}
                    >
                      <Terminal className="h-3 w-3 mr-1" />
                      Update DB
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  {messages.map((msg, i) => (
                    <div key={i} className={cn("flex", msg.role === "user" ? "justify-end" : "justify-start")}>
                      <div
                        className={cn(
                          "max-w-[80%] rounded-lg p-3",
                          msg.role === "user" ? "bg-primary text-primary-foreground" : "bg-muted",
                        )}
                      >
                        <p className="text-sm whitespace-pre-wrap">{msg.content}</p>
                      </div>
                    </div>
                  ))}
                  {isLoading && (
                    <div className="flex justify-start">
                      <div className="max-w-[80%] rounded-lg p-3 bg-muted">
                        <div className="flex items-center gap-2">
                          <Loader2 className="h-4 w-4 animate-spin" />
                          <p className="text-sm">Processing your request...</p>
                        </div>
                      </div>
                    </div>
                  )}
                  <div ref={messagesEndRef} />
                </div>
              )}
            </ScrollArea>

            <div className="p-3 border-t flex items-center gap-2">
              <Input
                ref={inputRef}
                placeholder="Type a command or message..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                onKeyDown={handleKeyDown}
                className="flex-1"
              />
              <Button size="icon" onClick={handleSendMessage} disabled={!message.trim() || isLoading}>
                <Send className="h-4 w-4" />
              </Button>
            </div>
          </Card>
        )}

        {/* Main Button with Ripple Effect */}
        <div className="relative">
          {isAnimating && (
            <>
              <span className="absolute inset-0 rounded-full bg-primary/20 animate-ping"></span>
              <span className="absolute inset-0 rounded-full bg-primary/40 animate-pulse"></span>
              <span className="absolute -inset-8 rounded-full bg-primary/10 animate-ripple"></span>
              <span className="absolute -inset-16 rounded-full bg-primary/5 animate-ripple-delayed"></span>
              <span className="absolute -inset-32 rounded-full bg-primary/5 animate-ripple-delayed-more"></span>
            </>
          )}
          <Button
            ref={buttonRef}
            size="icon"
            className={cn(
              "h-12 w-12 rounded-full shadow-lg transition-all duration-300 transform z-10",
              isOpen ? "rotate-45 bg-destructive hover:bg-destructive/90" : "bg-primary hover:bg-primary/90",
              isLongPress && "scale-110",
            )}
            onClick={handleButtonClick}
            onMouseDown={handleLongPressStart}
            onMouseUp={handleLongPressEnd}
            onMouseLeave={handleLongPressEnd}
            onTouchStart={handleLongPressStart}
            onTouchEnd={handleLongPressEnd}
          >
            <Plus
              className={cn(
                "h-6 w-6 transition-all",
                isOpen ? "text-destructive-foreground" : "text-primary-foreground",
              )}
            />
          </Button>
        </div>

        {/* Quick Create Menu */}
        {isExpanded && !isOpen && (
          <div className="absolute bottom-16 right-0 bg-card rounded-lg shadow-lg p-2 animate-in slide-in-from-bottom-5 duration-200">
            <div className="flex flex-col gap-2">
              <Button
                variant="ghost"
                size="sm"
                className="justify-start"
                onClick={() => {
                  setIsExpanded(false)
                  setCreateBitOpen(true)
                  setCreateBitType("post")
                }}
              >
                <FileText className="h-4 w-4 mr-2" />
                <span>Create Post</span>
              </Button>
              <Button
                variant="ghost"
                size="sm"
                className="justify-start"
                onClick={() => {
                  setIsExpanded(false)
                  setCreateBitOpen(true)
                  setCreateBitType("code")
                }}
              >
                <Code className="h-4 w-4 mr-2" />
                <span>Share Code</span>
              </Button>
              <Button
                variant="ghost"
                size="sm"
                className="justify-start"
                onClick={() => {
                  setIsExpanded(false)
                  setCreateBitOpen(true)
                  setCreateBitType("link")
                }}
              >
                <LinkIcon className="h-4 w-4 mr-2" />
                <span>Share Link</span>
              </Button>
              <Button
                variant="ghost"
                size="sm"
                className="justify-start"
                onClick={() => {
                  setIsExpanded(false)
                  setCreateBitOpen(true)
                  setCreateBitType("media")
                }}
              >
                <ImageIcon className="h-4 w-4 mr-2" />
                <span>Upload Media</span>
              </Button>
              <Separator className="my-1" />
              <Button
                variant="ghost"
                size="sm"
                className="justify-start"
                onClick={() => {
                  setIsExpanded(false)
                  setIsOpen(true)
                }}
              >
                <MessageSquare className="h-4 w-4 mr-2" />
                <span>ChatOps</span>
              </Button>
            </div>
          </div>
        )}
      </div>

      {/* Create Bit Dialog */}
      <CreateBitDialog open={createBitOpen} onOpenChange={setCreateBitOpen} />
    </>
  )
}
