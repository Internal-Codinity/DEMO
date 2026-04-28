"use client"

import { AvatarFallback } from "@/components/ui/avatar"

import { Avatar } from "@/components/ui/avatar"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import { X, Maximize2, Minimize2, Terminal, Globe, FileText, MessageSquare } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"

interface BottomDockProps {
  height: number
  setHeight: (height: number) => void
  activeTab: "terminal" | "preview" | "logs" | "chat"
  setActiveTab: (tab: "terminal" | "preview" | "logs" | "chat") => void
  onClose: () => void
}

export function BottomDock({ height, setHeight, activeTab, setActiveTab, onClose }: BottomDockProps) {
  const [isResizing, setIsResizing] = useState(false)
  const [terminalInput, setTerminalInput] = useState("")
  const [terminalHistory, setTerminalHistory] = useState<string[]>([
    "Welcome to DevOS Terminal",
    "Type 'help' for a list of commands",
    "> ",
  ])
  const resizeRef = useRef<HTMLDivElement>(null)
  const terminalRef = useRef<HTMLDivElement>(null)

  // Handle terminal commands
  const handleTerminalCommand = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && terminalInput.trim()) {
      const command = terminalInput.trim()
      let response = ""

      // Simple command handling
      if (command === "help") {
        response = "Available commands: help, clear, ls, cd, npm, git"
      } else if (command === "clear") {
        setTerminalHistory(["Welcome to DevOS Terminal", "> "])
        setTerminalInput("")
        return
      } else if (command === "ls") {
        response = "package.json  node_modules/  src/  public/  README.md"
      } else if (command.startsWith("cd ")) {
        response = `Changed directory to ${command.substring(3)}`
      } else if (command.startsWith("npm ")) {
        response = `Running npm command: ${command.substring(4)}`
      } else if (command.startsWith("git ")) {
        response = `Running git command: ${command.substring(4)}`
      } else {
        response = `Command not found: ${command}`
      }

      setTerminalHistory([...terminalHistory.slice(0, -1), `> ${command}`, response, "> "])
      setTerminalInput("")

      // Scroll to bottom of terminal
      if (terminalRef.current) {
        setTimeout(() => {
          if (terminalRef.current) {
            terminalRef.current.scrollTop = terminalRef.current.scrollHeight
          }
        }, 0)
      }
    }
  }

  // Handle resizing
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (isResizing) {
        const newHeight = window.innerHeight - e.clientY
        if (newHeight > 100 && newHeight < window.innerHeight - 200) {
          setHeight(newHeight)
        }
      }
    }

    const handleMouseUp = () => {
      setIsResizing(false)
    }

    if (isResizing) {
      document.addEventListener("mousemove", handleMouseMove)
      document.addEventListener("mouseup", handleMouseUp)
    }

    return () => {
      document.removeEventListener("mousemove", handleMouseMove)
      document.removeEventListener("mouseup", handleMouseUp)
    }
  }, [isResizing, setHeight])

  // Scroll to bottom of terminal on mount
  useEffect(() => {
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight
    }
  }, [activeTab])

  return (
    <div className="border-t border-border bg-card" style={{ height: `${height}px` }}>
      <div
        ref={resizeRef}
        className="h-1 w-full cursor-ns-resize bg-border hover:bg-primary/50"
        onMouseDown={() => setIsResizing(true)}
      />

      <div className="flex h-10 items-center justify-between border-b border-border px-4">
        <Tabs value={activeTab} onValueChange={(value) => setActiveTab(value as any)} className="w-full">
          <TabsList className="h-8 bg-transparent">
            <TabsTrigger value="terminal" className="h-7 data-[state=active]:bg-secondary">
              <Terminal className="mr-2 h-3.5 w-3.5" />
              Terminal
            </TabsTrigger>
            <TabsTrigger value="preview" className="h-7 data-[state=active]:bg-secondary">
              <Globe className="mr-2 h-3.5 w-3.5" />
              Preview
            </TabsTrigger>
            <TabsTrigger value="logs" className="h-7 data-[state=active]:bg-secondary">
              <FileText className="mr-2 h-3.5 w-3.5" />
              Logs
            </TabsTrigger>
            <TabsTrigger value="chat" className="h-7 data-[state=active]:bg-secondary">
              <MessageSquare className="mr-2 h-3.5 w-3.5" />
              Chat
            </TabsTrigger>
          </TabsList>
        </Tabs>

        <div className="flex items-center gap-1">
          <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => setHeight(height === 300 ? 500 : 300)}>
            {height > 300 ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
          </Button>
          <Button variant="ghost" size="icon" className="h-7 w-7" onClick={onClose}>
            <X className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <div className="h-[calc(100%-2.5rem)] overflow-hidden">
        <TabsContent value="terminal" className="h-full m-0 p-0 data-[state=active]:flex data-[state=active]:flex-col">
          <div ref={terminalRef} className="terminal flex-1 overflow-auto p-2 font-mono text-sm">
            {terminalHistory.map((line, index) => (
              <div key={index} className="terminal-line">
                {line}
              </div>
            ))}
          </div>
          <div className="border-t border-border p-2">
            <div className="flex items-center">
              <span className="terminal-prompt mr-2">{">"}</span>
              <Input
                type="text"
                value={terminalInput}
                onChange={(e) => setTerminalInput(e.target.value)}
                onKeyDown={handleTerminalCommand}
                className="border-0 bg-transparent font-mono text-sm focus-visible:ring-0 focus-visible:ring-offset-0"
                placeholder="Type a command..."
                autoFocus
              />
            </div>
          </div>
        </TabsContent>

        <TabsContent value="preview" className="h-full m-0 p-0">
          <div className="flex h-full items-center justify-center bg-white">
            <div className="text-center text-black">
              <p className="text-lg font-medium">Preview</p>
              <p className="text-sm text-gray-500">Your application preview will appear here</p>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="logs" className="h-full m-0 overflow-auto p-2">
          <div className="font-mono text-xs">
            <div className="text-muted-foreground">[10:15:32] Starting development server...</div>
            <div className="text-muted-foreground">[10:15:33] Compiled successfully!</div>
            <div className="text-muted-foreground">[10:15:33] Server running at http://localhost:3000</div>
            <div className="text-muted-foreground">[10:16:01] GET /api/users 200 42.3ms</div>
            <div className="text-yellow-400">[10:16:45] WARN Deprecated API call detected</div>
            <div className="text-muted-foreground">[10:17:12] GET /api/projects 200 38.1ms</div>
            <div className="text-red-400">[10:18:03] ERROR Failed to fetch data from external API</div>
            <div className="text-muted-foreground">[10:18:30] Retrying request...</div>
            <div className="text-muted-foreground">[10:18:35] GET /api/external 200 120.5ms</div>
            <div className="text-muted-foreground">[10:19:01] POST /api/auth/logout 200 25.3ms</div>
          </div>
        </TabsContent>

        <TabsContent value="chat" className="h-full m-0 p-0 data-[state=active]:flex data-[state=active]:flex-col">
          <div className="flex-1 overflow-auto p-4">
            <div className="space-y-4">
              <div className="flex gap-2">
                <Avatar className="h-8 w-8">
                  <AvatarFallback className="bg-primary text-primary-foreground">SC</AvatarFallback>
                </Avatar>
                <div className="rounded-lg bg-secondary p-3">
                  <p className="text-sm">Hey team, I just pushed the new button component. Can someone review it?</p>
                </div>
              </div>

              <div className="flex gap-2 justify-end">
                <div className="rounded-lg bg-primary p-3">
                  <p className="text-sm text-primary-foreground">I'll take a look at it this afternoon!</p>
                </div>
                <Avatar className="h-8 w-8">
                  <AvatarFallback className="bg-blue-500 text-primary-foreground">JD</AvatarFallback>
                </Avatar>
              </div>

              <div className="flex gap-2">
                <Avatar className="h-8 w-8">
                  <AvatarFallback className="bg-green-500 text-primary-foreground">MR</AvatarFallback>
                </Avatar>
                <div className="rounded-lg bg-secondary p-3">
                  <p className="text-sm">
                    I'm working on the navigation component now. Should be ready for review by EOD.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-border p-2">
            <div className="flex items-center gap-2">
              <Input type="text" placeholder="Type a message..." className="flex-1" />
              <Button>Send</Button>
            </div>
          </div>
        </TabsContent>
      </div>
    </div>
  )
}
