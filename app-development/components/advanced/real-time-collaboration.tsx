"use client"

import { useState, useEffect, useRef } from "react"
import { Users, MessageCircle, Share2, Eye, Edit, Save, Download } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"

interface Collaborator {
  id: string
  name: string
  avatar: string
  cursor: { line: number; column: number } | null
  selection: { start: { line: number; column: number }; end: { line: number; column: number } } | null
  color: string
  isActive: boolean
  role: "owner" | "editor" | "viewer"
}

interface Comment {
  id: string
  userId: string
  userName: string
  content: string
  line: number
  timestamp: Date
  resolved: boolean
  replies: Comment[]
}

interface RealTimeCollaborationProps {
  code: string
  onCodeChange: (code: string) => void
  sessionId: string
  currentUserId: string
}

export default function RealTimeCollaboration({
  code,
  onCodeChange,
  sessionId,
  currentUserId,
}: RealTimeCollaborationProps) {
  const [collaborators, setCollaborators] = useState<Collaborator[]>([
    {
      id: "1",
      name: "Alice Johnson",
      avatar: "/placeholder.svg",
      cursor: { line: 15, column: 20 },
      selection: null,
      color: "#3B82F6",
      isActive: true,
      role: "owner",
    },
    {
      id: "2",
      name: "Bob Smith",
      avatar: "/placeholder.svg",
      cursor: { line: 8, column: 5 },
      selection: { start: { line: 8, column: 5 }, end: { line: 8, column: 15 } },
      color: "#EF4444",
      isActive: true,
      role: "editor",
    },
    {
      id: "3",
      name: "Carol Davis",
      avatar: "/placeholder.svg",
      cursor: null,
      selection: null,
      color: "#10B981",
      isActive: false,
      role: "viewer",
    },
  ])

  const [comments, setComments] = useState<Comment[]>([
    {
      id: "1",
      userId: "1",
      userName: "Alice Johnson",
      content: "This function could be optimized using memoization",
      line: 15,
      timestamp: new Date(Date.now() - 3600000),
      resolved: false,
      replies: [
        {
          id: "2",
          userId: "2",
          userName: "Bob Smith",
          content: "Good point! I'll implement useMemo here",
          line: 15,
          timestamp: new Date(Date.now() - 1800000),
          resolved: false,
          replies: [],
        },
      ],
    },
  ])

  const [newComment, setNewComment] = useState("")
  const [selectedLine, setSelectedLine] = useState<number | null>(null)
  const [showComments, setShowComments] = useState(true)
  const [isSharing, setIsSharing] = useState(false)
  const editorRef = useRef<HTMLTextAreaElement>(null)

  // Simulate real-time cursor updates
  useEffect(() => {
    const interval = setInterval(() => {
      setCollaborators((prev) =>
        prev.map((collab) => ({
          ...collab,
          cursor: collab.isActive
            ? {
                line: Math.floor(Math.random() * 50) + 1,
                column: Math.floor(Math.random() * 80) + 1,
              }
            : null,
        })),
      )
    }, 3000)

    return () => clearInterval(interval)
  }, [])

  const addComment = () => {
    if (!newComment.trim() || selectedLine === null) return

    const comment: Comment = {
      id: Date.now().toString(),
      userId: currentUserId,
      userName: "Current User",
      content: newComment,
      line: selectedLine,
      timestamp: new Date(),
      resolved: false,
      replies: [],
    }

    setComments((prev) => [...prev, comment])
    setNewComment("")
    setSelectedLine(null)
  }

  const resolveComment = (commentId: string) => {
    setComments((prev) => prev.map((comment) => (comment.id === commentId ? { ...comment, resolved: true } : comment)))
  }

  const shareSession = async () => {
    setIsSharing(true)
    // Simulate sharing process
    await new Promise((resolve) => setTimeout(resolve, 1000))

    const shareUrl = `${window.location.origin}/collaborate/${sessionId}`
    await navigator.clipboard.writeText(shareUrl)
    setIsSharing(false)

    // Show toast notification
    alert("Share link copied to clipboard!")
  }

  const exportCode = () => {
    const blob = new Blob([code], { type: "text/plain" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `collaboration-${sessionId}.js`
    a.click()
    URL.revokeObjectURL(url)
  }

  const activeCollaborators = collaborators.filter((c) => c.isActive)
  const unresolvedComments = comments.filter((c) => !c.resolved)

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
      {/* Main Editor Area */}
      <div className="lg:col-span-3 space-y-4">
        {/* Collaboration Header */}
        <Card>
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center gap-2">
                <Edit className="h-5 w-5" />
                Collaborative Editor
              </CardTitle>
              <div className="flex items-center gap-2">
                <Button variant="outline" size="sm" onClick={shareSession} disabled={isSharing}>
                  <Share2 className="h-4 w-4 mr-2" />
                  {isSharing ? "Sharing..." : "Share"}
                </Button>
                <Button variant="outline" size="sm" onClick={exportCode}>
                  <Download className="h-4 w-4 mr-2" />
                  Export
                </Button>
                <Button size="sm">
                  <Save className="h-4 w-4 mr-2" />
                  Save
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <Users className="h-4 w-4" />
                  <span className="text-sm font-medium">{activeCollaborators.length} active</span>
                </div>
                <div className="flex -space-x-2">
                  {activeCollaborators.slice(0, 5).map((collaborator) => (
                    <Avatar key={collaborator.id} className="h-8 w-8 border-2 border-white">
                      <AvatarImage src={collaborator.avatar || "/placeholder.svg"} alt={collaborator.name} />
                      <AvatarFallback style={{ backgroundColor: collaborator.color }}>
                        {collaborator.name.charAt(0)}
                      </AvatarFallback>
                    </Avatar>
                  ))}
                  {activeCollaborators.length > 5 && (
                    <div className="h-8 w-8 rounded-full bg-gray-200 border-2 border-white flex items-center justify-center text-xs font-medium">
                      +{activeCollaborators.length - 5}
                    </div>
                  )}
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Badge variant="outline" className="text-green-600 border-green-600">
                  <div className="w-2 h-2 bg-green-600 rounded-full mr-2"></div>
                  Connected
                </Badge>
                <span className="text-sm text-gray-500">Auto-save enabled</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Code Editor */}
        <Card>
          <CardContent className="p-0">
            <div className="relative">
              <textarea
                ref={editorRef}
                value={code}
                onChange={(e) => onCodeChange(e.target.value)}
                className="w-full h-96 p-4 font-mono text-sm border-none resize-none focus:outline-none"
                placeholder="Start typing your code..."
                onSelect={(e) => {
                  const target = e.target as HTMLTextAreaElement
                  const lines = target.value.substring(0, target.selectionStart).split("\n")
                  setSelectedLine(lines.length)
                }}
              />

              {/* Cursor indicators */}
              {collaborators.map((collaborator) =>
                collaborator.cursor && collaborator.isActive ? (
                  <div
                    key={collaborator.id}
                    className="absolute w-0.5 h-5 pointer-events-none"
                    style={{
                      backgroundColor: collaborator.color,
                      top: `${collaborator.cursor.line * 20 + 16}px`,
                      left: `${collaborator.cursor.column * 8 + 16}px`,
                    }}
                  >
                    <div
                      className="absolute -top-6 left-0 px-2 py-1 text-xs text-white rounded whitespace-nowrap"
                      style={{ backgroundColor: collaborator.color }}
                    >
                      {collaborator.name}
                    </div>
                  </div>
                ) : null,
              )}
            </div>
          </CardContent>
        </Card>

        {/* Add Comment */}
        {selectedLine && (
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-2 mb-2">
                <MessageCircle className="h-4 w-4" />
                <span className="text-sm font-medium">Add comment to line {selectedLine}</span>
              </div>
              <div className="flex gap-2">
                <Input
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                  placeholder="Add a comment..."
                  onKeyPress={(e) => e.key === "Enter" && addComment()}
                />
                <Button onClick={addComment} disabled={!newComment.trim()}>
                  Comment
                </Button>
              </div>
            </CardContent>
          </Card>
        )}
      </div>

      {/* Sidebar */}
      <div className="space-y-4">
        {/* Active Collaborators */}
        <Card>
          <CardHeader>
            <CardTitle className="text-sm">Active Collaborators</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {collaborators.map((collaborator) => (
              <div key={collaborator.id} className="flex items-center gap-3">
                <div className="relative">
                  <Avatar className="h-8 w-8">
                    <AvatarImage src={collaborator.avatar || "/placeholder.svg"} alt={collaborator.name} />
                    <AvatarFallback style={{ backgroundColor: collaborator.color }}>
                      {collaborator.name.charAt(0)}
                    </AvatarFallback>
                  </Avatar>
                  {collaborator.isActive && (
                    <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-green-500 rounded-full border-2 border-white"></div>
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium truncate">{collaborator.name}</div>
                  <div className="flex items-center gap-2">
                    <Badge variant="outline" className="text-xs">
                      {collaborator.role}
                    </Badge>
                    {collaborator.cursor && (
                      <span className="text-xs text-gray-500">Line {collaborator.cursor.line}</span>
                    )}
                  </div>
                </div>
                {collaborator.role === "viewer" && <Eye className="h-4 w-4 text-gray-400" />}
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Comments */}
        <Card>
          <CardHeader>
            <CardTitle className="text-sm flex items-center justify-between">
              Comments ({unresolvedComments.length})
              <Button variant="ghost" size="sm" onClick={() => setShowComments(!showComments)}>
                {showComments ? "Hide" : "Show"}
              </Button>
            </CardTitle>
          </CardHeader>
          {showComments && (
            <CardContent className="space-y-4 max-h-80 overflow-y-auto">
              {comments.map((comment) => (
                <div
                  key={comment.id}
                  className={`p-3 rounded-lg border ${
                    comment.resolved ? "bg-gray-50 border-gray-200" : "bg-white border-gray-300"
                  }`}
                >
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium">{comment.userName}</span>
                      <span className="text-xs text-gray-500">Line {comment.line}</span>
                    </div>
                    <span className="text-xs text-gray-500">{comment.timestamp.toLocaleTimeString()}</span>
                  </div>
                  <p className="text-sm text-gray-700 mb-2">{comment.content}</p>
                  {!comment.resolved && (
                    <Button variant="outline" size="sm" onClick={() => resolveComment(comment.id)}>
                      Resolve
                    </Button>
                  )}
                  {comment.replies.length > 0 && (
                    <div className="mt-3 pl-4 border-l-2 border-gray-200 space-y-2">
                      {comment.replies.map((reply) => (
                        <div key={reply.id} className="text-sm">
                          <div className="flex items-center gap-2 mb-1">
                            <span className="font-medium">{reply.userName}</span>
                            <span className="text-xs text-gray-500">{reply.timestamp.toLocaleTimeString()}</span>
                          </div>
                          <p className="text-gray-700">{reply.content}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </CardContent>
          )}
        </Card>
      </div>
    </div>
  )
}
