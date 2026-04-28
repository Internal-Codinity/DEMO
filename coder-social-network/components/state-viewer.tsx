"use client"

import { useState, useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Database, Copy, Download, Trash2, RefreshCw, Eye, Code, Monitor, Clock } from "lucide-react"
import { showNotification } from "@/lib/utils/notifications"

interface StateEntry {
  key: string
  value: any
  type: string
  size: number
  lastModified: Date
  source: "localStorage" | "sessionStorage" | "memory"
}

export function StateViewer() {
  const [states, setStates] = useState<StateEntry[]>([])
  const [selectedState, setSelectedState] = useState<StateEntry | null>(null)
  const [filter, setFilter] = useState<"all" | "localStorage" | "sessionStorage" | "memory">("all")

  const refreshStates = () => {
    const entries: StateEntry[] = []

    // Get localStorage items
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i)
      if (key) {
        try {
          const value = localStorage.getItem(key)
          const parsedValue = value ? JSON.parse(value) : value
          entries.push({
            key,
            value: parsedValue,
            type: typeof parsedValue,
            size: new Blob([value || ""]).size,
            lastModified: new Date(), // Approximation
            source: "localStorage",
          })
        } catch {
          const value = localStorage.getItem(key)
          entries.push({
            key,
            value,
            type: "string",
            size: new Blob([value || ""]).size,
            lastModified: new Date(),
            source: "localStorage",
          })
        }
      }
    }

    // Get sessionStorage items
    for (let i = 0; i < sessionStorage.length; i++) {
      const key = sessionStorage.key(i)
      if (key) {
        try {
          const value = sessionStorage.getItem(key)
          const parsedValue = value ? JSON.parse(value) : value
          entries.push({
            key,
            value: parsedValue,
            type: typeof parsedValue,
            size: new Blob([value || ""]).size,
            lastModified: new Date(),
            source: "sessionStorage",
          })
        } catch {
          const value = sessionStorage.getItem(key)
          entries.push({
            key,
            value,
            type: "string",
            size: new Blob([value || ""]).size,
            lastModified: new Date(),
            source: "sessionStorage",
          })
        }
      }
    }

    // Add some mock memory state
    const mockMemoryStates = [
      {
        key: "currentUser",
        value: {
          id: "user123",
          name: "John Doe",
          email: "john@example.com",
          preferences: {
            theme: "dark",
            language: "en",
          },
        },
        type: "object",
        size: 156,
        lastModified: new Date(),
        source: "memory" as const,
      },
      {
        key: "appConfig",
        value: {
          apiUrl: "https://api.example.com",
          version: "1.2.3",
          features: ["feature-flags", "analytics"],
        },
        type: "object",
        size: 98,
        lastModified: new Date(Date.now() - 300000),
        source: "memory" as const,
      },
    ]

    entries.push(...mockMemoryStates)
    setStates(entries)
  }

  useEffect(() => {
    refreshStates()
  }, [])

  const filteredStates = states.filter((state) => {
    if (filter === "all") return true
    return state.source === filter
  })

  const formatSize = (bytes: number) => {
    if (bytes === 0) return "0 B"
    const k = 1024
    const sizes = ["B", "KB", "MB"]
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return Number.parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + " " + sizes[i]
  }

  const formatValue = (value: any, compact = false) => {
    if (value === null) return "null"
    if (value === undefined) return "undefined"

    try {
      const formatted = JSON.stringify(value, null, compact ? 0 : 2)
      return compact && formatted.length > 50 ? formatted.substring(0, 50) + "..." : formatted
    } catch {
      return String(value)
    }
  }

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
    showNotification({
      title: "Copied",
      description: "State data copied to clipboard",
      type: "success",
    })
  }

  const exportState = (state: StateEntry) => {
    const data = {
      key: state.key,
      value: state.value,
      metadata: {
        type: state.type,
        size: state.size,
        lastModified: state.lastModified,
        source: state.source,
      },
    }

    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `state-${state.key}.json`
    a.click()
    URL.revokeObjectURL(url)
  }

  const clearStorage = (source: "localStorage" | "sessionStorage") => {
    if (source === "localStorage") {
      localStorage.clear()
    } else {
      sessionStorage.clear()
    }
    refreshStates()
    showNotification({
      title: "Storage Cleared",
      description: `${source} has been cleared`,
      type: "info",
    })
  }

  const deleteState = (key: string, source: string) => {
    if (source === "localStorage") {
      localStorage.removeItem(key)
    } else if (source === "sessionStorage") {
      sessionStorage.removeItem(key)
    }
    refreshStates()
    showNotification({
      title: "State Deleted",
      description: `${key} has been removed`,
      type: "info",
    })
  }

  const getSourceIcon = (source: string) => {
    switch (source) {
      case "localStorage":
        return <Database className="h-4 w-4" />
      case "sessionStorage":
        return <Clock className="h-4 w-4" />
      case "memory":
        return <Monitor className="h-4 w-4" />
      default:
        return <Code className="h-4 w-4" />
    }
  }

  const getSourceColor = (source: string) => {
    switch (source) {
      case "localStorage":
        return "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300"
      case "sessionStorage":
        return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300"
      case "memory":
        return "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-300"
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300"
    }
  }

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline" size="icon">
          <Database className="h-4 w-4" />
          <span className="sr-only">View application state</span>
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-4xl h-[80vh]">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Database className="h-5 w-5" />
            Application State Viewer
          </DialogTitle>
          <DialogDescription>
            Inspect and manage application state across different storage mechanisms
          </DialogDescription>
        </DialogHeader>

        <Tabs defaultValue="overview" className="flex-1 flex flex-col">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="localStorage">Local Storage</TabsTrigger>
            <TabsTrigger value="sessionStorage">Session Storage</TabsTrigger>
            <TabsTrigger value="memory">Memory</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="flex-1 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Button variant="outline" size="sm" onClick={refreshStates}>
                  <RefreshCw className="h-4 w-4 mr-2" />
                  Refresh
                </Button>
                <div className="flex gap-1">
                  {["all", "localStorage", "sessionStorage", "memory"].map((f) => (
                    <Button
                      key={f}
                      variant={filter === f ? "default" : "outline"}
                      size="sm"
                      onClick={() => setFilter(f as any)}
                      className="capitalize"
                    >
                      {f === "all" ? "All" : f}
                    </Button>
                  ))}
                </div>
              </div>
              <div className="flex gap-2">
                <Button variant="destructive" size="sm" onClick={() => clearStorage("localStorage")}>
                  Clear Local
                </Button>
                <Button variant="destructive" size="sm" onClick={() => clearStorage("sessionStorage")}>
                  Clear Session
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Database className="h-4 w-4 text-blue-500" />
                    <span className="font-medium">Local Storage</span>
                  </div>
                  <div className="text-2xl font-bold">{states.filter((s) => s.source === "localStorage").length}</div>
                  <div className="text-xs text-muted-foreground">
                    {formatSize(states.filter((s) => s.source === "localStorage").reduce((acc, s) => acc + s.size, 0))}
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Clock className="h-4 w-4 text-green-500" />
                    <span className="font-medium">Session Storage</span>
                  </div>
                  <div className="text-2xl font-bold">{states.filter((s) => s.source === "sessionStorage").length}</div>
                  <div className="text-xs text-muted-foreground">
                    {formatSize(
                      states.filter((s) => s.source === "sessionStorage").reduce((acc, s) => acc + s.size, 0),
                    )}
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Monitor className="h-4 w-4 text-purple-500" />
                    <span className="font-medium">Memory State</span>
                  </div>
                  <div className="text-2xl font-bold">{states.filter((s) => s.source === "memory").length}</div>
                  <div className="text-xs text-muted-foreground">
                    {formatSize(states.filter((s) => s.source === "memory").reduce((acc, s) => acc + s.size, 0))}
                  </div>
                </CardContent>
              </Card>
            </div>

            <ScrollArea className="h-[400px]">
              <div className="space-y-2">
                {filteredStates.map((state) => (
                  <Card
                    key={`${state.source}-${state.key}`}
                    className="cursor-pointer hover:shadow-md transition-shadow"
                  >
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between">
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-2">
                            {getSourceIcon(state.source)}
                            <span className="font-medium truncate">{state.key}</span>
                            <Badge className={getSourceColor(state.source)} variant="secondary">
                              {state.source}
                            </Badge>
                            <Badge variant="outline" className="text-xs">
                              {state.type}
                            </Badge>
                          </div>
                          <div className="text-sm text-muted-foreground mb-2">
                            <code className="bg-muted px-1 rounded text-xs">{formatValue(state.value, true)}</code>
                          </div>
                          <div className="flex items-center gap-4 text-xs text-muted-foreground">
                            <span>Size: {formatSize(state.size)}</span>
                            <span>Modified: {state.lastModified.toLocaleTimeString()}</span>
                          </div>
                        </div>
                        <div className="flex items-center gap-1 ml-4">
                          <Button variant="ghost" size="sm" onClick={() => setSelectedState(state)}>
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="sm" onClick={() => copyToClipboard(formatValue(state.value))}>
                            <Copy className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="sm" onClick={() => exportState(state)}>
                            <Download className="h-4 w-4" />
                          </Button>
                          {state.source !== "memory" && (
                            <Button variant="ghost" size="sm" onClick={() => deleteState(state.key, state.source)}>
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </ScrollArea>
          </TabsContent>

          {["localStorage", "sessionStorage", "memory"].map((storageType) => (
            <TabsContent key={storageType} value={storageType} className="flex-1">
              <ScrollArea className="h-[500px]">
                <div className="space-y-2">
                  {states
                    .filter((s) => s.source === storageType)
                    .map((state) => (
                      <Card key={state.key}>
                        <CardContent className="p-4">
                          <div className="flex items-center justify-between mb-2">
                            <h3 className="font-medium">{state.key}</h3>
                            <div className="flex gap-1">
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => copyToClipboard(formatValue(state.value))}
                              >
                                <Copy className="h-4 w-4" />
                              </Button>
                              <Button variant="ghost" size="sm" onClick={() => exportState(state)}>
                                <Download className="h-4 w-4" />
                              </Button>
                            </div>
                          </div>
                          <pre className="text-xs bg-muted p-2 rounded overflow-x-auto">{formatValue(state.value)}</pre>
                        </CardContent>
                      </Card>
                    ))}
                </div>
              </ScrollArea>
            </TabsContent>
          ))}
        </Tabs>

        {/* Detailed View Modal */}
        {selectedState && (
          <Dialog open={!!selectedState} onOpenChange={() => setSelectedState(null)}>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>{selectedState.key}</DialogTitle>
                <DialogDescription>
                  {selectedState.source} • {selectedState.type} • {formatSize(selectedState.size)}
                </DialogDescription>
              </DialogHeader>
              <ScrollArea className="h-[400px]">
                <pre className="text-sm bg-muted p-4 rounded">{formatValue(selectedState.value)}</pre>
              </ScrollArea>
            </DialogContent>
          </Dialog>
        )}
      </DialogContent>
    </Dialog>
  )
}
