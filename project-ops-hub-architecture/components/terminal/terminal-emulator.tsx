"use client"

import type React from "react"

import { useEffect, useRef, useState } from "react"
import { ArrowDown, ArrowUp, Copy, Download, Trash } from "lucide-react"

import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import { mockTerminalHistory } from "@/mock-data/terminal-history"

export function TerminalEmulator() {
  const [history, setHistory] = useState<string[]>(mockTerminalHistory)
  const [input, setInput] = useState("")
  const [commandHistory, setCommandHistory] = useState<string[]>([])
  const [historyIndex, setHistoryIndex] = useState(-1)
  const inputRef = useRef<HTMLInputElement>(null)
  const scrollAreaRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // Focus input on mount
    inputRef.current?.focus()
  }, [])

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInput(e.target.value)
  }

  const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && input.trim()) {
      // Add command to history
      const newHistory = [...history, `$ ${input}`]

      // Process command (mock response)
      let response = ""

      if (input.startsWith("echo ")) {
        response = input.substring(5)
      } else if (input === "ls") {
        response = "app/\ncomponents/\nlib/\npublic/\nstyles/\npackage.json\ntsconfig.json"
      } else if (input === "pwd") {
        response = "/home/user/projects/projectops-hub"
      } else if (input === "date") {
        response = new Date().toString()
      } else if (input === "help") {
        response = "Available commands: ls, pwd, echo, date, clear, help"
      } else if (input === "clear") {
        setHistory([])
        setInput("")
        return
      } else {
        response = `Command not found: ${input}`
      }

      if (response) {
        newHistory.push(response)
      }

      setHistory(newHistory)
      setCommandHistory((prev) => [input, ...prev])
      setInput("")
      setHistoryIndex(-1)

      // Scroll to bottom
      setTimeout(() => {
        if (scrollAreaRef.current) {
          scrollAreaRef.current.scrollTop = scrollAreaRef.current.scrollHeight
        }
      }, 0)
    } else if (e.key === "ArrowUp") {
      e.preventDefault()
      if (commandHistory.length > 0) {
        const newIndex = historyIndex < commandHistory.length - 1 ? historyIndex + 1 : historyIndex
        setHistoryIndex(newIndex)
        setInput(commandHistory[newIndex])
      }
    } else if (e.key === "ArrowDown") {
      e.preventDefault()
      if (historyIndex > 0) {
        const newIndex = historyIndex - 1
        setHistoryIndex(newIndex)
        setInput(commandHistory[newIndex])
      } else if (historyIndex === 0) {
        setHistoryIndex(-1)
        setInput("")
      }
    }
  }

  const clearTerminal = () => {
    setHistory([])
  }

  const copyToClipboard = () => {
    navigator.clipboard.writeText(history.join("\n"))
  }

  const downloadHistory = () => {
    const element = document.createElement("a")
    const file = new Blob([history.join("\n")], { type: "text/plain" })
    element.href = URL.createObjectURL(file)
    element.download = "terminal-history.txt"
    document.body.appendChild(element)
    element.click()
    document.body.removeChild(element)
  }

  return (
    <div className="flex h-full flex-col bg-black text-green-400 font-mono text-sm">
      <div className="flex items-center justify-between border-b border-gray-800 bg-gray-900 px-4 py-2">
        <div className="flex items-center">
          <div className="mr-2 h-3 w-3 rounded-full bg-red-500"></div>
          <div className="mr-2 h-3 w-3 rounded-full bg-yellow-500"></div>
          <div className="h-3 w-3 rounded-full bg-green-500"></div>
        </div>
        <div className="flex items-center space-x-2">
          <Button
            variant="ghost"
            size="icon"
            onClick={clearTerminal}
            className="h-8 w-8 text-gray-400 hover:text-white"
          >
            <Trash className="h-4 w-4" />
            <span className="sr-only">Clear</span>
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={copyToClipboard}
            className="h-8 w-8 text-gray-400 hover:text-white"
          >
            <Copy className="h-4 w-4" />
            <span className="sr-only">Copy</span>
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={downloadHistory}
            className="h-8 w-8 text-gray-400 hover:text-white"
          >
            <Download className="h-4 w-4" />
            <span className="sr-only">Download</span>
          </Button>
        </div>
      </div>
      <ScrollArea className="flex-1 p-4" ref={scrollAreaRef}>
        <div className="space-y-1">
          {history.map((line, index) => (
            <div key={index} className="whitespace-pre-wrap">
              {line}
            </div>
          ))}
        </div>
      </ScrollArea>
      <div className="flex items-center border-t border-gray-800 bg-gray-900 px-4 py-2">
        <span className="mr-2">$</span>
        <input
          ref={inputRef}
          type="text"
          value={input}
          onChange={handleInputChange}
          onKeyDown={handleInputKeyDown}
          className="flex-1 bg-transparent outline-none"
          placeholder="Type a command..."
        />
        <div className="flex items-center space-x-1 text-gray-500">
          <ArrowUp className="h-4 w-4" />
          <ArrowDown className="h-4 w-4" />
        </div>
      </div>
    </div>
  )
}
