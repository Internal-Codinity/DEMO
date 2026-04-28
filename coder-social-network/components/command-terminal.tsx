"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Terminal, Copy, Trash2, Play, Square } from "lucide-react"
import { showNotification } from "@/lib/utils/notifications"

interface CommandOutput {
  id: string
  command: string
  output: string
  timestamp: Date
  type: "success" | "error" | "info"
  duration?: number
}

const mockCommands = [
  {
    command: "npm install",
    output: `added 1247 packages, and audited 1248 packages in 45s

found 0 vulnerabilities`,
    type: "success" as const,
    duration: 45000,
  },
  {
    command: "npm run build",
    output: `> devbits@1.0.0 build
> next build

   ▲ Next.js 14.0.0
   - Environments: .env.local

   Creating an optimized production build ...
 ✓ Compiled successfully
 ✓ Linting and checking validity of types
 ✓ Collecting page data
 ✓ Generating static pages (8/8)
 ✓ Collecting build traces
 ✓ Finalizing page optimization

Route (app)                              Size     First Load JS
┌ ○ /                                    142 B          87.2 kB
├ ○ /about                               137 B          87.2 kB
├ ○ /bits                                2.1 kB         89.3 kB
└ ○ /profile                             1.8 kB         89.0 kB

○  (Static)  automatically rendered as static HTML`,
    type: "success" as const,
    duration: 12000,
  },
  {
    command: "git status",
    output: `On branch main
Your branch is up to date with 'origin/main'.

Changes not staged for commit:
  (use "git add <file>..." to update what will be committed)
  (use "git restore <file>..." to discard changes in working directory)
        modified:   components/terminal.tsx
        modified:   package.json

Untracked files:
  (use "git add <file>..." to include in what will be committed)
        components/new-feature.tsx

no changes added to commit (use "git add ." or "git commit -a")`,
    type: "info" as const,
  },
  {
    command: "npm test",
    output: `> devbits@1.0.0 test
> jest

 FAIL  src/components/Button.test.tsx
  ● Button component › should render correctly

    expect(received).toHaveTextContent(expected)

    Expected: "Click me"
    Received: ""

      12 |     render(<Button>Click me</Button>)
      13 |     const button = screen.getByRole('button')
    > 14 |     expect(button).toHaveTextContent('Click me')
      15 |   })

Test Suites: 1 failed, 2 passed, 3 total
Tests:       1 failed, 8 passed, 9 total
Snapshots:   0 total
Time:        2.847 s`,
    type: "error" as const,
    duration: 2847,
  },
]

const availableCommands = [
  { cmd: "npm install", desc: "Install dependencies" },
  { cmd: "npm run dev", desc: "Start development server" },
  { cmd: "npm run build", desc: "Build for production" },
  { cmd: "npm test", desc: "Run tests" },
  { cmd: "git status", desc: "Check git status" },
  { cmd: "git add .", desc: "Stage all changes" },
  { cmd: "git commit -m", desc: "Commit changes" },
  { cmd: "git push", desc: "Push to remote" },
  { cmd: "ls -la", desc: "List files" },
  { cmd: "pwd", desc: "Print working directory" },
  { cmd: "clear", desc: "Clear terminal" },
  { cmd: "help", desc: "Show available commands" },
]

export function CommandTerminal() {
  const [history, setHistory] = useState<CommandOutput[]>([])
  const [currentCommand, setCurrentCommand] = useState("")
  const [isRunning, setIsRunning] = useState(false)
  const [suggestions, setSuggestions] = useState<string[]>([])
  const [selectedSuggestion, setSelectedSuggestion] = useState(-1)
  const inputRef = useRef<HTMLInputElement>(null)
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [history])

  useEffect(() => {
    if (currentCommand.trim()) {
      const matches = availableCommands
        .filter((cmd) => cmd.cmd.toLowerCase().startsWith(currentCommand.toLowerCase()))
        .map((cmd) => cmd.cmd)
      setSuggestions(matches)
      setSelectedSuggestion(-1)
    } else {
      setSuggestions([])
    }
  }, [currentCommand])

  const executeCommand = async (command: string) => {
    if (!command.trim()) return

    setIsRunning(true)
    const startTime = Date.now()

    const commandEntry: CommandOutput = {
      id: Date.now().toString(),
      command,
      output: "",
      timestamp: new Date(),
      type: "info",
    }

    setHistory((prev) => [...prev, commandEntry])

    await new Promise((resolve) => setTimeout(resolve, 1000 + Math.random() * 2000))

    const duration = Date.now() - startTime

    if (command === "clear") {
      setHistory([])
      setIsRunning(false)
      return
    }

    if (command === "help") {
      const helpOutput = `Available commands:

${availableCommands.map((cmd) => `  ${cmd.cmd.padEnd(20)} ${cmd.desc}`).join("\n")}

Type any command and press Enter to execute.
Use Tab for autocompletion.`

      setHistory((prev) =>
        prev.map((entry) =>
          entry.id === commandEntry.id ? { ...entry, output: helpOutput, type: "success", duration } : entry,
        ),
      )
      setIsRunning(false)
      return
    }

    const mockCommand = mockCommands.find((mock) => command.startsWith(mock.command))

    if (mockCommand) {
      setHistory((prev) =>
        prev.map((entry) =>
          entry.id === commandEntry.id
            ? { ...entry, output: mockCommand.output, type: mockCommand.type, duration }
            : entry,
        ),
      )
    } else {
      const output =
        command.includes("error") || command.includes("fail")
          ? `bash: ${command}: command not found`
          : `Executed: ${command}\nOutput would appear here in a real terminal.`

      const type = command.includes("error") || command.includes("fail") ? "error" : "success"

      setHistory((prev) =>
        prev.map((entry) => (entry.id === commandEntry.id ? { ...entry, output, type, duration } : entry)),
      )
    }

    setIsRunning(false)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (currentCommand.trim() && !isRunning) {
      executeCommand(currentCommand.trim())
      setCurrentCommand("")
      setSuggestions([])
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Tab") {
      e.preventDefault()
      if (suggestions.length > 0) {
        const suggestion = suggestions[selectedSuggestion >= 0 ? selectedSuggestion : 0]
        setCurrentCommand(suggestion)
        setSuggestions([])
      }
    } else if (e.key === "ArrowUp") {
      e.preventDefault()
      if (suggestions.length > 0) {
        setSelectedSuggestion((prev) => (prev <= 0 ? suggestions.length - 1 : prev - 1))
      } else if (history.length > 0) {
        const lastCommand = history[history.length - 1]?.command
        if (lastCommand) {
          setCurrentCommand(lastCommand)
        }
      }
    } else if (e.key === "ArrowDown") {
      e.preventDefault()
      if (suggestions.length > 0) {
        setSelectedSuggestion((prev) => (prev >= suggestions.length - 1 ? 0 : prev + 1))
      }
    }
  }

  const copyOutput = (output: string) => {
    navigator.clipboard.writeText(output)
    showNotification({
      title: "Copied",
      description: "Output copied to clipboard",
      type: "success",
    })
  }

  const clearHistory = () => {
    setHistory([])
    showNotification({
      title: "Terminal Cleared",
      description: "Command history has been cleared",
      type: "info",
    })
  }

  return (
    <Card className="h-[600px] flex flex-col">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Terminal className="h-5 w-5" />
            <CardTitle>Terminal</CardTitle>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" onClick={clearHistory}>
              <Trash2 className="h-4 w-4" />
            </Button>
            {isRunning ? (
              <Button variant="outline" size="sm" disabled>
                <Square className="h-4 w-4" />
              </Button>
            ) : (
              <Button variant="outline" size="sm" disabled>
                <Play className="h-4 w-4" />
              </Button>
            )}
          </div>
        </div>
        <CardDescription>Interactive command line interface</CardDescription>
      </CardHeader>
      <CardContent className="flex-1 flex flex-col p-0">
        <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 bg-black text-green-400 font-mono text-sm">
          {history.map((entry) => (
            <div key={entry.id} className="mb-4">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-blue-400">$</span>
                <span className="text-white">{entry.command}</span>
                {entry.duration && (
                  <Badge variant="outline" className="text-xs">
                    {entry.duration}ms
                  </Badge>
                )}
                <Button
                  variant="ghost"
                  size="sm"
                  className="h-6 w-6 p-0 ml-auto"
                  onClick={() => copyOutput(entry.output)}
                >
                  <Copy className="h-3 w-3" />
                </Button>
              </div>
              {entry.output && (
                <pre
                  className={`whitespace-pre-wrap text-xs ${
                    entry.type === "error"
                      ? "text-red-400"
                      : entry.type === "success"
                        ? "text-green-400"
                        : "text-gray-300"
                  }`}
                >
                  {entry.output}
                </pre>
              )}
            </div>
          ))}
          {isRunning && (
            <div className="flex items-center gap-2">
              <span className="text-blue-400">$</span>
              <span className="text-white">{currentCommand}</span>
              <div className="animate-pulse">▋</div>
            </div>
          )}
        </div>

        {/* Command Input */}
        <div className="border-t bg-black p-4">
          {suggestions.length > 0 && (
            <div className="mb-2 flex flex-wrap gap-1">
              {suggestions.map((suggestion, index) => (
                <Badge
                  key={suggestion}
                  variant={index === selectedSuggestion ? "default" : "outline"}
                  className="cursor-pointer text-xs"
                  onClick={() => {
                    setCurrentCommand(suggestion)
                    setSuggestions([])
                  }}
                >
                  {suggestion}
                </Badge>
              ))}
            </div>
          )}
          <form onSubmit={handleSubmit} className="flex items-center gap-2">
            <span className="text-blue-400 font-mono">$</span>
            <input
              ref={inputRef}
              type="text"
              value={currentCommand}
              onChange={(e) => setCurrentCommand(e.target.value)}
              onKeyDown={handleKeyDown}
              disabled={isRunning}
              className="flex-1 bg-transparent text-white font-mono outline-none"
              placeholder="Type a command..."
              autoFocus
            />
          </form>
        </div>
      </CardContent>
    </Card>
  )
}
