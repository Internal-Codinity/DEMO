"use client"

import { useState, useRef, useEffect } from "react"
import {
  Users,
  Play,
  Save,
  Download,
  Share2,
  MessageCircle,
  Video,
  Mic,
  MicOff,
  Settings,
  GitBranch,
  GitMerge,
  GitCommit,
  Eye,
  EyeOff,
  Activity,
  FileText,
  Code2,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Switch } from "@/components/ui/switch"

interface Collaborator {
  id: string
  name: string
  avatar?: string
  color: string
  cursor: { line: number; column: number }
  selection?: { start: { line: number; column: number }; end: { line: number; column: number } }
  isTyping: boolean
  lastSeen: Date
  role: "owner" | "editor" | "viewer"
  permissions: {
    canEdit: boolean
    canExecute: boolean
    canShare: boolean
    canManageUsers: boolean
  }
}

interface CodeChange {
  id: string
  userId: string
  timestamp: Date
  type: "insert" | "delete" | "replace"
  position: { line: number; column: number }
  content: string
  oldContent?: string
}

interface CodeFile {
  id: string
  name: string
  language: string
  content: string
  isExecutable: boolean
  lastModified: Date
  modifiedBy: string
}

interface ChatMessage {
  id: string
  userId: string
  message: string
  timestamp: Date
  type: "message" | "system" | "code_suggestion"
  codeSnippet?: string
  replyTo?: string
}

interface ExecutionResult {
  id: string
  timestamp: Date
  output: string
  error?: string
  executionTime: number
  userId: string
}

export default function RealTimeCodeCollaboration() {
  const [collaborators, setCollaborators] = useState<Collaborator[]>([
    {
      id: "1",
      name: "Alice Johnson",
      avatar: "/placeholder.svg?height=32&width=32",
      color: "#ff6b6b",
      cursor: { line: 15, column: 23 },
      selection: { start: { line: 15, column: 20 }, end: { line: 15, column: 35 } },
      isTyping: true,
      lastSeen: new Date(),
      role: "owner",
      permissions: { canEdit: true, canExecute: true, canShare: true, canManageUsers: true },
    },
    {
      id: "2",
      name: "Bob Smith",
      avatar: "/placeholder.svg?height=32&width=32",
      color: "#4ecdc4",
      cursor: { line: 8, column: 12 },
      isTyping: false,
      lastSeen: new Date(Date.now() - 30000),
      role: "editor",
      permissions: { canEdit: true, canExecute: true, canShare: false, canManageUsers: false },
    },
    {
      id: "3",
      name: "Carol Davis",
      color: "#45b7d1",
      cursor: { line: 22, column: 5 },
      isTyping: false,
      lastSeen: new Date(Date.now() - 120000),
      role: "viewer",
      permissions: { canEdit: false, canExecute: false, canShare: false, canManageUsers: false },
    },
  ])

  const [currentFile, setCurrentFile] = useState<CodeFile>({
    id: "main",
    name: "main.js",
    language: "javascript",
    content: `// Real-time collaborative code editor
import React, { useState, useEffect } from 'react';

function CollaborativeApp() {
  const [users, setUsers] = useState([]);
  const [code, setCode] = useState('');
  
  useEffect(() => {
    // Initialize WebSocket connection
    const ws = new WebSocket('ws://localhost:8080');
    
    ws.onmessage = (event) => {
      const data = JSON.parse(event.data);
      handleCollaborativeChange(data);
    };
    
    return () => ws.close();
  }, []);
  
  const handleCollaborativeChange = (change) => {
    // Apply operational transform
    setCode(prev => applyChange(prev, change));
  };
  
  return (
    <div className="collaborative-editor">
      <CodeEditor 
        value={code}
        onChange={setCode}
        collaborators={users}
      />
    </div>
  );
}

export default CollaborativeApp;`,
    isExecutable: true,
    lastModified: new Date(),
    modifiedBy: "Alice Johnson",
  })

  const [files, setFiles] = useState<CodeFile[]>([
    currentFile,
    {
      id: "utils",
      name: "utils.js",
      language: "javascript",
      content:
        "// Utility functions\nexport const debounce = (fn, delay) => {\n  let timeoutId;\n  return (...args) => {\n    clearTimeout(timeoutId);\n    timeoutId = setTimeout(() => fn(...args), delay);\n  };\n};",
      isExecutable: false,
      lastModified: new Date(Date.now() - 300000),
      modifiedBy: "Bob Smith",
    },
  ])

  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([
    {
      id: "1",
      userId: "1",
      message: "Let's implement the WebSocket connection for real-time updates",
      timestamp: new Date(Date.now() - 600000),
      type: "message",
    },
    {
      id: "2",
      userId: "2",
      message: "Good idea! I'll work on the operational transform logic",
      timestamp: new Date(Date.now() - 540000),
      type: "message",
    },
    {
      id: "3",
      userId: "1",
      message: "Here's a code suggestion for the debounce function:",
      timestamp: new Date(Date.now() - 480000),
      type: "code_suggestion",
      codeSnippet:
        "const debounce = (fn, delay) => {\n  let timeoutId;\n  return (...args) => {\n    clearTimeout(timeoutId);\n    timeoutId = setTimeout(() => fn(...args), delay);\n  };\n};",
    },
  ])

  const [executionResults, setExecutionResults] = useState<ExecutionResult[]>([
    {
      id: "1",
      timestamp: new Date(Date.now() - 120000),
      output: "✅ Code executed successfully\nCollaborative editor initialized\nWebSocket connection established",
      executionTime: 1.2,
      userId: "1",
    },
  ])

  const [newMessage, setNewMessage] = useState("")
  const [isExecuting, setIsExecuting] = useState(false)
  const [isVoiceChatEnabled, setIsVoiceChatEnabled] = useState(false)
  const [isMuted, setIsMuted] = useState(false)
  const [showSettings, setShowSettings] = useState(false)
  const [cursorPosition, setCursorPosition] = useState({ line: 1, column: 1 })
  const [isFollowingUser, setIsFollowingUser] = useState<string | null>(null)

  const codeEditorRef = useRef<HTMLTextAreaElement>(null)

  // Simulate real-time cursor movements
  useEffect(() => {
    const interval = setInterval(() => {
      setCollaborators((prev) =>
        prev.map((collab) => ({
          ...collab,
          cursor: {
            line: Math.max(1, collab.cursor.line + Math.floor(Math.random() * 3) - 1),
            column: Math.max(1, collab.cursor.column + Math.floor(Math.random() * 5) - 2),
          },
          isTyping: Math.random() > 0.7,
          lastSeen: collab.id === "1" ? new Date() : collab.lastSeen,
        })),
      )
    }, 2000)

    return () => clearInterval(interval)
  }, [])

  // Simulate new chat messages
  useEffect(() => {
    const interval = setInterval(() => {
      if (Math.random() > 0.8) {
        const messages = [
          "This looks great!",
          "Can we optimize this function?",
          "I found a bug in line 15",
          "Let's add error handling here",
          "Good catch on that edge case",
        ]

        const newMsg: ChatMessage = {
          id: Date.now().toString(),
          userId: collaborators[Math.floor(Math.random() * collaborators.length)].id,
          message: messages[Math.floor(Math.random() * messages.length)],
          timestamp: new Date(),
          type: "message",
        }

        setChatMessages((prev) => [...prev.slice(-19), newMsg])
      }
    }, 8000)

    return () => clearInterval(interval)
  }, [collaborators])

  const executeCode = async () => {
    setIsExecuting(true)

    // Simulate code execution
    setTimeout(() => {
      const result: ExecutionResult = {
        id: Date.now().toString(),
        timestamp: new Date(),
        output:
          Math.random() > 0.3
            ? "✅ Code executed successfully\n" +
              "Output: Hello, collaborative world!\n" +
              "Performance: 0.8ms execution time"
            : "❌ Error: ReferenceError: undefined variable 'ws'\n" +
              "at line 12:5\n" +
              "Suggestion: Check variable declarations",
        error: Math.random() > 0.3 ? undefined : "ReferenceError",
        executionTime: Math.random() * 2 + 0.5,
        userId: "current_user",
      }

      setExecutionResults((prev) => [...prev.slice(-9), result])
      setIsExecuting(false)
    }, 2000)
  }

  const sendChatMessage = () => {
    if (!newMessage.trim()) return

    const message: ChatMessage = {
      id: Date.now().toString(),
      userId: "current_user",
      message: newMessage,
      timestamp: new Date(),
      type: "message",
    }

    setChatMessages((prev) => [...prev, message])
    setNewMessage("")
  }

  const followUser = (userId: string) => {
    const user = collaborators.find((c) => c.id === userId)
    if (user) {
      setIsFollowingUser(userId)
      setCursorPosition(user.cursor)

      // Auto-scroll to user's position in editor
      if (codeEditorRef.current) {
        const lines = currentFile.content.split("\n")
        const targetLine = Math.min(user.cursor.line - 1, lines.length - 1)
        const lineHeight = 20 // Approximate line height
        codeEditorRef.current.scrollTop = targetLine * lineHeight
      }
    }
  }

  const shareSession = async () => {
    const sessionUrl = `https://teachinpublic.dev/collaborate/${Date.now()}`

    if (navigator.share) {
      try {
        await navigator.share({
          title: "Join my coding session",
          text: `Collaborate with me on ${currentFile.name}`,
          url: sessionUrl,
        })
      } catch (error) {
        console.log("Error sharing:", error)
      }
    } else {
      await navigator.clipboard.writeText(sessionUrl)
      alert("Session link copied to clipboard!")
    }
  }

  const saveFile = () => {
    // Simulate saving file
    setCurrentFile((prev) => ({
      ...prev,
      lastModified: new Date(),
      modifiedBy: "You",
    }))

    // Add system message
    const systemMsg: ChatMessage = {
      id: Date.now().toString(),
      userId: "system",
      message: `${currentFile.name} saved successfully`,
      timestamp: new Date(),
      type: "system",
    }
    setChatMessages((prev) => [...prev, systemMsg])
  }

  const exportProject = () => {
    const projectData = {
      files,
      collaborators: collaborators.map((c) => ({ name: c.name, role: c.role })),
      chatHistory: chatMessages,
      executionHistory: executionResults,
    }

    const blob = new Blob([JSON.stringify(projectData, null, 2)], { type: "application/json" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `collaborative-project-${Date.now()}.json`
    a.click()
  }

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Left Sidebar - File Explorer & Collaborators */}
      <div className="w-80 bg-white border-r border-gray-200 flex flex-col">
        <div className="p-4 border-b border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold">Collaborative Session</h2>
            <div className="flex items-center space-x-2">
              <Button variant="ghost" size="sm" onClick={() => setShowSettings(!showSettings)}>
                <Settings className="h-4 w-4" />
              </Button>
              <Button variant="outline" size="sm" onClick={shareSession}>
                <Share2 className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Active Collaborators */}
          <div className="space-y-2">
            <h3 className="text-sm font-medium text-gray-700">Active Collaborators ({collaborators.length})</h3>
            {collaborators.map((collaborator) => (
              <div
                key={collaborator.id}
                className="flex items-center justify-between p-2 rounded-lg hover:bg-gray-50 cursor-pointer"
                onClick={() => followUser(collaborator.id)}
              >
                <div className="flex items-center space-x-3">
                  <div className="relative">
                    <Avatar className="h-8 w-8">
                      <AvatarImage src={collaborator.avatar || "/placeholder.svg"} />
                      <AvatarFallback style={{ backgroundColor: collaborator.color + "20" }}>
                        {collaborator.name[0]}
                      </AvatarFallback>
                    </Avatar>
                    <div
                      className={`absolute -bottom-1 -right-1 w-3 h-3 rounded-full border-2 border-white ${
                        Date.now() - collaborator.lastSeen.getTime() < 60000 ? "bg-green-500" : "bg-gray-400"
                      }`}
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center space-x-2">
                      <span className="text-sm font-medium truncate">{collaborator.name}</span>
                      <Badge variant="secondary" className="text-xs">
                        {collaborator.role}
                      </Badge>
                    </div>
                    <div className="flex items-center space-x-2 text-xs text-gray-500">
                      <span>
                        Line {collaborator.cursor.line}:{collaborator.cursor.column}
                      </span>
                      {collaborator.isTyping && (
                        <Badge variant="outline" className="text-xs">
                          typing...
                        </Badge>
                      )}
                    </div>
                  </div>
                </div>
                <div className="flex items-center space-x-1">
                  {isFollowingUser === collaborator.id && <Eye className="h-4 w-4 text-blue-500" />}
                  {!collaborator.permissions.canEdit && <EyeOff className="h-4 w-4 text-gray-400" />}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* File Explorer */}
        <div className="flex-1 p-4">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-medium text-gray-700">Project Files</h3>
            <Button variant="ghost" size="sm">
              <FileText className="h-4 w-4" />
            </Button>
          </div>

          <div className="space-y-1">
            {files.map((file) => (
              <div
                key={file.id}
                className={`p-2 rounded cursor-pointer flex items-center justify-between ${
                  file.id === currentFile.id ? "bg-blue-50 border border-blue-200" : "hover:bg-gray-50"
                }`}
                onClick={() => setCurrentFile(file)}
              >
                <div className="flex items-center space-x-2">
                  <Code2 className="h-4 w-4 text-gray-500" />
                  <span className="text-sm font-medium">{file.name}</span>
                </div>
                <div className="flex items-center space-x-1">
                  {file.isExecutable && <Play className="h-3 w-3 text-green-500" />}
                  <span className="text-xs text-gray-500">{file.language}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Recent Changes */}
          <div className="mt-6">
            <h3 className="text-sm font-medium text-gray-700 mb-3">Recent Changes</h3>
            <div className="space-y-2">
              <div className="flex items-center space-x-2 text-xs">
                <GitCommit className="h-3 w-3 text-gray-400" />
                <span className="text-gray-600">Alice updated main.js</span>
                <span className="text-gray-400">2m ago</span>
              </div>
              <div className="flex items-center space-x-2 text-xs">
                <GitBranch className="h-3 w-3 text-gray-400" />
                <span className="text-gray-600">Bob added utils.js</span>
                <span className="text-gray-400">5m ago</span>
              </div>
              <div className="flex items-center space-x-2 text-xs">
                <GitMerge className="h-3 w-3 text-gray-400" />
                <span className="text-gray-600">Carol joined session</span>
                <span className="text-gray-400">8m ago</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Editor Area */}
      <div className="flex-1 flex flex-col">
        {/* Editor Header */}
        <div className="bg-white border-b border-gray-200 p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <h2 className="text-lg font-semibold">{currentFile.name}</h2>
              <Badge variant="secondary">{currentFile.language}</Badge>
              <div className="text-sm text-gray-600">
                Last modified by {currentFile.modifiedBy} • {currentFile.lastModified.toLocaleTimeString()}
              </div>
            </div>

            <div className="flex items-center space-x-2">
              <Button variant="outline" size="sm" onClick={saveFile}>
                <Save className="h-4 w-4 mr-2" />
                Save
              </Button>

              {currentFile.isExecutable && (
                <Button onClick={executeCode} disabled={isExecuting} className="bg-green-600 hover:bg-green-700">
                  {isExecuting ? (
                    <div className="flex items-center">
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                      Running...
                    </div>
                  ) : (
                    <>
                      <Play className="h-4 w-4 mr-2" />
                      Run Code
                    </>
                  )}
                </Button>
              )}

              <Button variant="outline" size="sm" onClick={exportProject}>
                <Download className="h-4 w-4 mr-2" />
                Export
              </Button>
            </div>
          </div>

          {/* Cursor Position & Stats */}
          <div className="flex items-center justify-between mt-2 text-sm text-gray-600">
            <div className="flex items-center space-x-4">
              <span>
                Line {cursorPosition.line}, Column {cursorPosition.column}
              </span>
              <span>{currentFile.content.split("\n").length} lines</span>
              <span>{currentFile.content.length} characters</span>
            </div>

            {isFollowingUser && (
              <div className="flex items-center space-x-2">
                <Eye className="h-4 w-4 text-blue-500" />
                <span className="text-blue-600">
                  Following {collaborators.find((c) => c.id === isFollowingUser)?.name}
                </span>
                <Button variant="ghost" size="sm" onClick={() => setIsFollowingUser(null)} className="text-xs">
                  Stop Following
                </Button>
              </div>
            )}
          </div>
        </div>

        {/* Code Editor */}
        <div className="flex-1 relative">
          <textarea
            ref={codeEditorRef}
            value={currentFile.content}
            onChange={(e) => {
              setCurrentFile((prev) => ({ ...prev, content: e.target.value }))
              // Update cursor position
              const textarea = e.target
              const lines = textarea.value.substr(0, textarea.selectionStart).split("\n")
              setCursorPosition({
                line: lines.length,
                column: lines[lines.length - 1].length + 1,
              })
            }}
            className="w-full h-full p-4 font-mono text-sm border-none outline-none resize-none bg-gray-50"
            style={{
              lineHeight: "1.5",
              tabSize: 2,
              fontFamily: 'Monaco, Menlo, "Ubuntu Mono", monospace',
            }}
            spellCheck={false}
          />

          {/* Collaborator Cursors Overlay */}
          <div className="absolute inset-0 pointer-events-none">
            {collaborators.map((collaborator) => (
              <div
                key={collaborator.id}
                className="absolute"
                style={{
                  top: `${(collaborator.cursor.line - 1) * 24 + 16}px`,
                  left: `${collaborator.cursor.column * 8 + 16}px`,
                }}
              >
                <div className="w-0.5 h-6 animate-pulse" style={{ backgroundColor: collaborator.color }} />
                <div
                  className="absolute -top-6 left-0 px-2 py-1 rounded text-xs text-white whitespace-nowrap"
                  style={{ backgroundColor: collaborator.color }}
                >
                  {collaborator.name}
                </div>
              </div>
            ))}
          </div>

          {/* Selection Overlays */}
          {collaborators.map(
            (collaborator) =>
              collaborator.selection && (
                <div
                  key={`selection-${collaborator.id}`}
                  className="absolute pointer-events-none"
                  style={{
                    top: `${(collaborator.selection.start.line - 1) * 24 + 16}px`,
                    left: `${collaborator.selection.start.column * 8 + 16}px`,
                    width: `${(collaborator.selection.end.column - collaborator.selection.start.column) * 8}px`,
                    height: "24px",
                    backgroundColor: collaborator.color + "30",
                    border: `1px solid ${collaborator.color}`,
                  }}
                />
              ),
          )}
        </div>

        {/* Execution Results */}
        {executionResults.length > 0 && (
          <div className="bg-gray-900 text-green-400 p-4 max-h-48 overflow-y-auto font-mono text-sm">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-white font-semibold">Execution Results</h3>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setExecutionResults([])}
                className="text-gray-400 hover:text-white"
              >
                Clear
              </Button>
            </div>
            {executionResults.map((result) => (
              <div key={result.id} className="mb-4 border-b border-gray-700 pb-2">
                <div className="flex items-center justify-between text-xs text-gray-400 mb-1">
                  <span>{result.timestamp.toLocaleTimeString()}</span>
                  <span>Execution time: {result.executionTime.toFixed(2)}s</span>
                </div>
                <pre className="whitespace-pre-wrap">{result.output}</pre>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Right Sidebar - Chat & Activity */}
      <div className="w-80 bg-white border-l border-gray-200 flex flex-col">
        <Tabs defaultValue="chat" className="flex-1">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="chat">Chat</TabsTrigger>
            <TabsTrigger value="activity">Activity</TabsTrigger>
            <TabsTrigger value="voice">Voice</TabsTrigger>
          </TabsList>

          <TabsContent value="chat" className="flex-1 flex flex-col">
            <div className="flex-1 p-4 overflow-y-auto space-y-3">
              {chatMessages.map((message) => {
                const sender = collaborators.find((c) => c.id === message.userId)
                return (
                  <div key={message.id} className={`${message.type === "system" ? "text-center" : ""}`}>
                    {message.type === "system" ? (
                      <div className="text-xs text-gray-500 bg-gray-100 rounded px-2 py-1">{message.message}</div>
                    ) : (
                      <div className="flex items-start space-x-2">
                        <Avatar className="h-6 w-6">
                          <AvatarImage src={sender?.avatar || "/placeholder.svg"} />
                          <AvatarFallback style={{ backgroundColor: sender?.color + "20" }}>
                            {sender?.name[0] || "U"}
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center space-x-2">
                            <span className="text-sm font-medium">{sender?.name || "Unknown User"}</span>
                            <span className="text-xs text-gray-500">{message.timestamp.toLocaleTimeString()}</span>
                          </div>
                          <p className="text-sm text-gray-700 break-words">{message.message}</p>
                          {message.codeSnippet && (
                            <pre className="mt-2 p-2 bg-gray-100 rounded text-xs overflow-x-auto">
                              {message.codeSnippet}
                            </pre>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                )
              })}
            </div>

            <div className="p-4 border-t border-gray-200">
              <div className="flex space-x-2">
                <Input
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  placeholder="Type a message..."
                  onKeyPress={(e) => e.key === "Enter" && sendChatMessage()}
                  className="flex-1"
                />
                <Button onClick={sendChatMessage} size="sm">
                  <MessageCircle className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="activity" className="flex-1 p-4">
            <div className="space-y-4">
              <h3 className="font-semibold">Session Activity</h3>

              <div className="space-y-3">
                <div className="flex items-center space-x-3 text-sm">
                  <Activity className="h-4 w-4 text-green-500" />
                  <div>
                    <div className="font-medium">Code executed successfully</div>
                    <div className="text-gray-500 text-xs">2 minutes ago</div>
                  </div>
                </div>

                <div className="flex items-center space-x-3 text-sm">
                  <GitCommit className="h-4 w-4 text-blue-500" />
                  <div>
                    <div className="font-medium">Alice made changes to main.js</div>
                    <div className="text-gray-500 text-xs">5 minutes ago</div>
                  </div>
                </div>

                <div className="flex items-center space-x-3 text-sm">
                  <Users className="h-4 w-4 text-purple-500" />
                  <div>
                    <div className="font-medium">Bob joined the session</div>
                    <div className="text-gray-500 text-xs">8 minutes ago</div>
                  </div>
                </div>
              </div>

              <div className="border-t pt-4">
                <h4 className="font-medium mb-2">Session Stats</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Duration:</span>
                    <span className="font-medium">23 minutes</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Lines of code:</span>
                    <span className="font-medium">{currentFile.content.split("\n").length}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Executions:</span>
                    <span className="font-medium">{executionResults.length}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Messages:</span>
                    <span className="font-medium">{chatMessages.length}</span>
                  </div>
                </div>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="voice" className="flex-1 p-4">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold">Voice Chat</h3>
                <div className="flex items-center space-x-2">
                  <Button
                    variant={isVoiceChatEnabled ? "default" : "outline"}
                    size="sm"
                    onClick={() => setIsVoiceChatEnabled(!isVoiceChatEnabled)}
                  >
                    {isVoiceChatEnabled ? <Video className="h-4 w-4" /> : <Video className="h-4 w-4" />}
                  </Button>
                  <Button
                    variant={isMuted ? "destructive" : "outline"}
                    size="sm"
                    onClick={() => setIsMuted(!isMuted)}
                    disabled={!isVoiceChatEnabled}
                  >
                    {isMuted ? <MicOff className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
                  </Button>
                </div>
              </div>

              {isVoiceChatEnabled ? (
                <div className="space-y-3">
                  <div className="text-sm text-green-600 flex items-center space-x-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                    <span>Voice chat active</span>
                  </div>

                  {collaborators.map((collaborator) => (
                    <div key={collaborator.id} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                      <div className="flex items-center space-x-2">
                        <Avatar className="h-6 w-6">
                          <AvatarImage src={collaborator.avatar || "/placeholder.svg"} />
                          <AvatarFallback>{collaborator.name[0]}</AvatarFallback>
                        </Avatar>
                        <span className="text-sm">{collaborator.name}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                        <span className="text-xs text-gray-500">Speaking</span>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center text-gray-500 py-8">
                  <Video className="h-12 w-12 mx-auto mb-4 opacity-50" />
                  <p>Voice chat is disabled</p>
                  <p className="text-sm">Click the video button to start</p>
                </div>
              )}

              <div className="border-t pt-4">
                <h4 className="font-medium mb-2">Audio Settings</h4>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Noise Cancellation</span>
                    <Switch defaultChecked />
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Echo Cancellation</span>
                    <Switch defaultChecked />
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Auto Gain Control</span>
                    <Switch defaultChecked />
                  </div>
                </div>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
