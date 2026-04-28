"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { X, Copy, Terminal } from "lucide-react"

type TerminalEntry = {
  id: string
  type: "command" | "output" | "error"
  content: string
}

export default function TerminalSimulatorPreview() {
  const [entries, setEntries] = useState<TerminalEntry[]>([
    {
      id: "1",
      type: "output",
      content: "Welcome to Terminal Simulator\nType a command below.\n",
    },
  ])
  const [command, setCommand] = useState("")
  const terminalRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight
    }
  }, [entries])

  const focusInput = () => {
    if (inputRef.current) {
      inputRef.current.focus()
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!command.trim()) return

    const newEntries = [...entries, { id: Date.now().toString(), type: "command", content: `$ ${command}` }]

    if (command.toLowerCase() === "help") {
      newEntries.push({
        id: (Date.now() + 1).toString(),
        type: "output",
        content:
          "Available commands:\nhelp - Show this help\nls - List files\npwd - Print working directory\nclear - Clear terminal",
      })
    } else if (command.toLowerCase() === "ls") {
      newEntries.push({
        id: (Date.now() + 1).toString(),
        type: "output",
        content: "Documents  Downloads  Pictures  Music  Videos",
      })
    } else if (command.toLowerCase() === "pwd") {
      newEntries.push({
        id: (Date.now() + 1).toString(),
        type: "output",
        content: "/home/user",
      })
    } else if (command.toLowerCase() === "clear") {
      setEntries([])
      setCommand("")
      return
    } else {
      newEntries.push({
        id: (Date.now() + 1).toString(),
        type: "error",
        content: `Command not found: ${command}`,
      })
    }

    setEntries(newEntries)
    setCommand("")
  }

  return (
    <div className="flex flex-col gap-4 p-4 max-w-3xl mx-auto">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold flex items-center gap-2">
          <Terminal className="h-4 w-4" />
          Terminal Simulator
        </h3>
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" className="h-8 w-8">
            <Copy className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="icon" className="h-8 w-8">
            <X className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <div
        className="h-[300px] bg-black text-white rounded-md p-4 overflow-auto"
        onClick={focusInput}
        ref={terminalRef}
      >
        {entries.map((entry) => (
          <div key={entry.id} className="mb-1">
            <pre className={`whitespace-pre-wrap text-sm ${entry.type === "error" ? "text-red-500" : ""}`}>
              {entry.content}
            </pre>
          </div>
        ))}
        <form onSubmit={handleSubmit} className="flex items-center mt-2">
          <span className="mr-1 text-sm">$</span>
          <input
            ref={inputRef}
            value={command}
            onChange={(e) => setCommand(e.target.value)}
            className="bg-transparent border-none outline-none text-white text-sm flex-1"
            autoFocus
          />
        </form>
      </div>

      <div className="text-sm text-muted-foreground">
        Try typing: <code className="bg-muted p-1 rounded">help</code>, <code className="bg-muted p-1 rounded">ls</code>
        , or <code className="bg-muted p-1 rounded">pwd</code>
      </div>
    </div>
  )
}
