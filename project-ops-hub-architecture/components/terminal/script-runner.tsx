"use client"

import { useState } from "react"
import { Play, Save, Search } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ScrollArea } from "@/components/ui/scroll-area"
import { mockScripts } from "@/mock-data/terminal-scripts"
import { Badge } from "@/components/ui/badge"
import { Textarea } from "@/components/ui/textarea"

export function ScriptRunner() {
  const [searchTerm, setSearchTerm] = useState("")
  const [output, setOutput] = useState<string | null>(null)
  const [selectedScript, setSelectedScript] = useState<(typeof mockScripts)[0] | null>(null)
  const [scriptContent, setScriptContent] = useState("")
  const [isEditing, setIsEditing] = useState(false)

  const filteredScripts = mockScripts.filter(
    (script) =>
      script.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      script.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      script.category.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const handleScriptSelect = (script: (typeof mockScripts)[0]) => {
    setSelectedScript(script)
    setScriptContent(script.content)
    setIsEditing(false)
    setOutput(null)
  }

  const runScript = () => {
    if (!selectedScript) return

    // Mock script execution
    setOutput(`Running ${selectedScript.name}...\n\n${selectedScript.mockOutput || "Script executed successfully."}`)
  }

  const saveScript = () => {
    if (!selectedScript) return

    // Mock save script
    setIsEditing(false)
    setOutput(`Script ${selectedScript.name} saved successfully.`)
  }

  return (
    <div className="flex h-full flex-col">
      <div className="border-b p-4">
        <div className="relative">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search scripts..."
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
              {filteredScripts.length === 0 ? (
                <div className="text-center text-muted-foreground py-8">No scripts found</div>
              ) : (
                filteredScripts.map((script) => (
                  <div
                    key={script.name}
                    className={`rounded-md border p-3 cursor-pointer transition-colors ${selectedScript?.name === script.name ? "border-primary bg-primary/5" : "hover:bg-muted/50"}`}
                    onClick={() => handleScriptSelect(script)}
                  >
                    <div className="flex items-center justify-between">
                      <div className="font-medium">{script.name}</div>
                      <Badge variant="outline">{script.category}</Badge>
                    </div>
                    <div className="text-sm text-muted-foreground mt-1">{script.description}</div>
                  </div>
                ))
              )}
            </div>
          </ScrollArea>
        </div>

        <div className="flex-1 flex flex-col">
          {selectedScript ? (
            <>
              <div className="border-b p-4">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-lg font-medium">{selectedScript.name}</h3>
                  <div className="flex items-center gap-2">
                    <Button variant="outline" onClick={() => setIsEditing(!isEditing)}>
                      {isEditing ? "Cancel" : "Edit"}
                    </Button>
                    {isEditing && (
                      <Button onClick={saveScript}>
                        <Save className="mr-2 h-4 w-4" />
                        Save
                      </Button>
                    )}
                    <Button onClick={runScript}>
                      <Play className="mr-2 h-4 w-4" />
                      Run
                    </Button>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground mb-4">{selectedScript.description}</p>

                {isEditing ? (
                  <Textarea
                    className="font-mono h-64"
                    value={scriptContent}
                    onChange={(e) => setScriptContent(e.target.value)}
                  />
                ) : (
                  <div className="bg-muted p-4 rounded-md font-mono text-sm overflow-auto h-64">
                    <pre>{scriptContent}</pre>
                  </div>
                )}
              </div>

              {output && (
                <ScrollArea className="flex-1 p-4 bg-black text-green-400 font-mono text-sm">
                  <pre className="whitespace-pre-wrap">{output}</pre>
                </ScrollArea>
              )}
            </>
          ) : (
            <div className="flex items-center justify-center h-full text-muted-foreground">
              Select a script to get started
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
