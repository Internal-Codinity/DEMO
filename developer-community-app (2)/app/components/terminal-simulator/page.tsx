"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Switch } from "@/components/ui/switch"
import { Toaster } from "@/components/ui/toaster"
import { toast } from "@/components/ui/use-toast"
import { Copy, Download, X, RefreshCw, Settings, Terminal, Maximize2, Minimize2 } from "lucide-react"

type TerminalEntry = {
  id: string
  type: "command" | "output" | "error"
  content: string
}

// Sample command responses
const commandResponses: Record<string, string | null> = {
  help: `Available commands:
  help - Show this help message
  clear - Clear the terminal
  ls - List files in the current directory
  pwd - Print working directory
  cd <dir> - Change directory
  mkdir <dir> - Create a directory
  touch <file> - Create a file
  rm <file> - Remove a file
  echo <text> - Print text
  date - Show current date
  whoami - Show current user`,
  clear: null, // Special case, handled separately
  ls: `Desktop  Documents  Downloads  Music  Pictures  Videos`,
  pwd: `/home/user`,
  cd: `Changed directory to /home/user`,
  mkdir: `Directory created`,
  touch: `File created`,
  rm: `File removed`,
  date: new Date().toString(),
  whoami: `user`,
  echo: "", // Special case, will be handled with arguments
}

export default function TerminalSimulatorPage() {
  const [entries, setEntries] = useState<TerminalEntry[]>([
    {
      id: "1",
      type: "output",
      content: "Welcome to Terminal Simulator v1.0.0\nType 'help' to see available commands.\n",
    },
  ])
  const [command, setCommand] = useState("")
  const [isFullscreen, setIsFullscreen] = useState(false)
  const [theme, setTheme] = useState("dark")
  const [fontFamily, setFontFamily] = useState("monospace")
  const [fontSize, setFontSize] = useState("14")
  const inputRef = useRef<HTMLInputElement>(null)
  const terminalRef = useRef<HTMLDivElement>(null)

  // Scroll to bottom of terminal when entries change
  useEffect(() => {
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight
    }
  }, [entries])

  // Focus input when terminal is clicked
  const focusInput = () => {
    if (inputRef.current) {
      inputRef.current.focus()
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!command.trim()) return

    // Add command to entries
    const newEntries = [...entries, { id: Date.now().toString(), type: "command", content: `$ ${command}` }]

    // Parse command and arguments
    const [cmd, ...args] = command.trim().split(/\s+/)
    const lowerCmd = cmd.toLowerCase()

    // Handle special commands
    if (lowerCmd === "clear") {
      setEntries([])
      setCommand("")
      return
    }

    // Handle echo command specially to include arguments
    if (lowerCmd === "echo") {
      newEntries.push({
        id: (Date.now() + 1).toString(),
        type: "output",
        content: args.join(" "),
      })
    }
    // Handle command with response
    else if (commandResponses[lowerCmd] !== undefined) {
      newEntries.push({
        id: (Date.now() + 1).toString(),
        type: "output",
        content: commandResponses[lowerCmd] || "",
      })
    }
    // Unknown command
    else {
      newEntries.push({
        id: (Date.now() + 1).toString(),
        type: "error",
        content: `Command not found: ${cmd}`,
      })
    }

    setEntries(newEntries)
    setCommand("")
  }

  const handleClearTerminal = () => {
    setEntries([])
    toast({
      title: "Terminal Cleared",
      description: "All terminal history has been cleared.",
    })
  }

  const handleCopyTerminal = () => {
    const text = entries.map((entry) => entry.content).join("\n")
    navigator.clipboard.writeText(text)
    toast({
      title: "Terminal Copied",
      description: "Terminal content has been copied to clipboard.",
    })
  }

  const handleDownloadTerminal = () => {
    const text = entries.map((entry) => entry.content).join("\n")
    const element = document.createElement("a")
    const file = new Blob([text], { type: "text/plain" })
    element.href = URL.createObjectURL(file)
    element.download = "terminal-session.txt"
    document.body.appendChild(element)
    element.click()
    document.body.removeChild(element)
    toast({
      title: "Terminal Downloaded",
      description: "Terminal session saved as terminal-session.txt",
    })
  }

  const toggleFullscreen = () => {
    setIsFullscreen(!isFullscreen)
  }

  return (
    <div className="container py-6 space-y-8">
      <Toaster />
      <div className={`mx-auto ${isFullscreen ? "fixed inset-0 z-50 p-4 bg-background" : "max-w-4xl"}`}>
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
          <div>
            <h1 className="text-3xl font-bold">Terminal Simulator</h1>
            <p className="text-muted-foreground mt-1">Interactive command-line environment for practice and learning</p>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="icon" onClick={toggleFullscreen}>
              {isFullscreen ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
            </Button>
            <Button variant="outline" size="icon" onClick={handleClearTerminal}>
              <X className="h-4 w-4" />
            </Button>
            <Button variant="outline" size="icon" onClick={handleCopyTerminal}>
              <Copy className="h-4 w-4" />
            </Button>
            <Button variant="outline" size="icon" onClick={handleDownloadTerminal}>
              <Download className="h-4 w-4" />
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="md:col-span-2">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <div className="space-y-1">
                <CardTitle>Terminal</CardTitle>
                <CardDescription>Type commands and see the output</CardDescription>
              </div>
              <Button variant="ghost" size="icon">
                <RefreshCw className="h-4 w-4" />
              </Button>
            </CardHeader>
            <CardContent className="p-0">
              <div
                className={`h-[400px] ${theme === "dark" ? "bg-black text-white" : "bg-white text-black"} rounded-md p-4 overflow-auto`}
                onClick={focusInput}
                ref={terminalRef}
                style={{ fontFamily, fontSize: `${fontSize}px` }}
              >
                {entries.map((entry) => (
                  <div key={entry.id} className="mb-1">
                    <pre className={`whitespace-pre-wrap ${entry.type === "error" ? "text-red-500" : ""}`}>
                      {entry.content}
                    </pre>
                  </div>
                ))}
                <form onSubmit={handleSubmit} className="flex items-center mt-2">
                  <span className="mr-1">$</span>
                  <Input
                    ref={inputRef}
                    value={command}
                    onChange={(e) => setCommand(e.target.value)}
                    className={`border-none shadow-none focus-visible:ring-0 ${theme === "dark" ? "bg-black text-white" : "bg-white text-black"}`}
                    style={{ fontFamily, fontSize: `${fontSize}px` }}
                    autoFocus
                  />
                </form>
              </div>
            </CardContent>
            <CardFooter className="pt-4">
              <div className="flex items-center justify-between w-full">
                <div className="flex items-center gap-2">
                  <Terminal className="h-4 w-4" />
                  <span className="text-sm">bash</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-sm text-muted-foreground">{entries.length} commands</span>
                </div>
              </div>
            </CardFooter>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Settings</CardTitle>
              <CardDescription>Customize your terminal experience</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="theme">Theme</Label>
                <Tabs defaultValue={theme} onValueChange={setTheme}>
                  <TabsList className="grid w-full grid-cols-2">
                    <TabsTrigger value="dark">Dark</TabsTrigger>
                    <TabsTrigger value="light">Light</TabsTrigger>
                  </TabsList>
                </Tabs>
              </div>

              <div className="space-y-2">
                <Label htmlFor="font-family">Font Family</Label>
                <Tabs defaultValue={fontFamily} onValueChange={setFontFamily}>
                  <TabsList className="grid w-full grid-cols-3">
                    <TabsTrigger value="monospace">Mono</TabsTrigger>
                    <TabsTrigger value="'Courier New', monospace">Courier</TabsTrigger>
                    <TabsTrigger value="'Consolas', monospace">Consolas</TabsTrigger>
                  </TabsList>
                </Tabs>
              </div>

              <div className="space-y-2">
                <Label htmlFor="font-size">Font Size: {fontSize}px</Label>
                <div className="flex items-center gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setFontSize((prev) => Math.max(Number.parseInt(prev) - 1, 10).toString())}
                  >
                    -
                  </Button>
                  <Input
                    id="font-size"
                    type="range"
                    min="10"
                    max="20"
                    value={fontSize}
                    onChange={(e) => setFontSize(e.target.value)}
                    className="flex-1"
                  />
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setFontSize((prev) => Math.min(Number.parseInt(prev) + 1, 20).toString())}
                  >
                    +
                  </Button>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <Label htmlFor="sound-effects">Sound Effects</Label>
                <Switch id="sound-effects" />
              </div>

              <div className="flex items-center justify-between">
                <Label htmlFor="auto-complete">Auto Complete</Label>
                <Switch id="auto-complete" defaultChecked />
              </div>

              <div className="flex items-center justify-between">
                <Label htmlFor="prompt-suggestions">Prompt Suggestions</Label>
                <Switch id="prompt-suggestions" defaultChecked />
              </div>
            </CardContent>
            <CardFooter>
              <Button variant="outline" className="w-full">
                <Settings className="mr-2 h-4 w-4" />
                Advanced Settings
              </Button>
            </CardFooter>
          </Card>
        </div>

        <div className="mt-8 space-y-6">
          <h2 className="text-2xl font-bold">Features</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <Card>
              <CardHeader>
                <CardTitle>Basic Linux Commands</CardTitle>
                <CardDescription>Practice common Linux commands like ls, cd, mkdir, rm, etc.</CardDescription>
              </CardHeader>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Customizable Interface</CardTitle>
                <CardDescription>Adjust theme, font, and display settings to your preference</CardDescription>
              </CardHeader>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Command History</CardTitle>
                <CardDescription>Access previously entered commands and their outputs</CardDescription>
              </CardHeader>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Save & Share</CardTitle>
                <CardDescription>Download terminal sessions or copy content to clipboard</CardDescription>
              </CardHeader>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Learning Exercises</CardTitle>
                <CardDescription>Guided exercises to improve command-line skills</CardDescription>
              </CardHeader>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Error Handling</CardTitle>
                <CardDescription>Clear error messages and suggestions for fixing commands</CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
