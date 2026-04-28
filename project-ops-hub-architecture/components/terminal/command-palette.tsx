"use client"

import { useState } from "react"
import { Play, Search } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ScrollArea } from "@/components/ui/scroll-area"
import { mockCommands } from "@/mock-data/terminal-commands"
import { Badge } from "@/components/ui/badge"

export function CommandPalette() {
  const [searchTerm, setSearchTerm] = useState("")
  const [output, setOutput] = useState<string | null>(null)
  const [selectedCommand, setSelectedCommand] = useState<string | null>(null)
  const [commandArgs, setCommandArgs] = useState<Record<string, string>>({})

  const filteredCommands = mockCommands.filter(
    (command) =>
      command.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      command.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      command.category.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const handleCommandSelect = (command: (typeof mockCommands)[0]) => {
    setSelectedCommand(command.name)
    setCommandArgs({})
    setOutput(null)
  }

  const handleArgChange = (name: string, value: string) => {
    setCommandArgs((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const runCommand = () => {
    const command = mockCommands.find((c) => c.name === selectedCommand)
    if (!command) return

    // Check if all required args are provided
    const missingArgs = command.args
      .filter((arg) => arg.required)
      .filter((arg) => !commandArgs[arg.name] || commandArgs[arg.name].trim() === "")

    if (missingArgs.length > 0) {
      setOutput(`Error: Missing required arguments: ${missingArgs.map((arg) => arg.name).join(", ")}`)
      return
    }

    // Mock command execution
    setOutput(`Running ${command.name}...\n\n${command.mockOutput || "Command executed successfully."}`)
  }

  return (
    <div className="flex h-full flex-col">
      <div className="border-b p-4">
        <div className="relative">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search commands..."
            className="pl-8"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <div className="flex flex-1">
        <div className="w-1/3 border-r">
          <ScrollArea className="h-full">
            <div className="p-4 space-y-4">
              {filteredCommands.length === 0 ? (
                <div className="text-center text-muted-foreground py-8">No commands found</div>
              ) : (
                filteredCommands.map((command) => (
                  <div
                    key={command.name}
                    className={`rounded-md border p-3 cursor-pointer transition-colors ${selectedCommand === command.name ? "border-primary bg-primary/5" : "hover:bg-muted/50"}`}
                    onClick={() => handleCommandSelect(command)}
                  >
                    <div className="flex items-center justify-between">
                      <div className="font-medium">{command.name}</div>
                      <Badge variant="outline">{command.category}</Badge>
                    </div>
                    <div className="text-sm text-muted-foreground mt-1">{command.description}</div>
                  </div>
                ))
              )}
            </div>
          </ScrollArea>
        </div>

        <div className="flex-1 flex flex-col">
          {selectedCommand ? (
            <>
              <div className="border-b p-4">
                <h3 className="text-lg font-medium mb-2">{selectedCommand}</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  {mockCommands.find((c) => c.name === selectedCommand)?.description}
                </p>

                <div className="space-y-3">
                  {mockCommands
                    .find((c) => c.name === selectedCommand)
                    ?.args.map((arg) => (
                      <div key={arg.name}>
                        <label className="text-sm font-medium flex items-center">
                          {arg.name}
                          {arg.required && <span className="text-red-500 ml-1">*</span>}
                        </label>
                        <Input
                          placeholder={arg.description}
                          className="mt-1"
                          value={commandArgs[arg.name] || ""}
                          onChange={(e) => handleArgChange(arg.name, e.target.value)}
                        />
                      </div>
                    ))}
                </div>

                <Button className="mt-4" onClick={runCommand}>
                  <Play className="mr-2 h-4 w-4" />
                  Run Command
                </Button>
              </div>

              {output && (
                <ScrollArea className="flex-1 p-4 bg-black text-green-400 font-mono text-sm">
                  <pre className="whitespace-pre-wrap">{output}</pre>
                </ScrollArea>
              )}
            </>
          ) : (
            <div className="flex items-center justify-center h-full text-muted-foreground">
              Select a command to get started
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
