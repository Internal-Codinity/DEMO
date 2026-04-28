"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Textarea } from "@/components/ui/textarea"
import { Users, MessageSquare, Edit, Share } from "lucide-react"

interface CollaborativeNote {
  id: string
  title: string
  content: string
  collaborators: Collaborator[]
  comments: Comment[]
  versions: NoteVersion[]
  permissions: "view" | "comment" | "edit"
  isPublic: boolean
  createdBy: string
  createdAt: Date
  lastModified: Date
}

interface Collaborator {
  id: string
  name: string
  avatar: string
  role: "owner" | "editor" | "viewer"
  isOnline: boolean
  lastSeen: Date
}

interface Comment {
  id: string
  userId: string
  userName: string
  content: string
  position: number
  createdAt: Date
  replies: Comment[]
}

interface NoteVersion {
  id: string
  content: string
  authorId: string
  authorName: string
  timestamp: Date
  changes: string[]
}

export function CollaborativeNotes() {
  const [notes, setNotes] = useState<CollaborativeNote[]>([])
  const [selectedNote, setSelectedNote] = useState<CollaborativeNote | null>(null)
  const [newComment, setNewComment] = useState("")

  useEffect(() => {
    // Mock data
    setNotes([
      {
        id: "1",
        title: "React Best Practices Study Group",
        content:
          "Collaborative notes on React best practices...\n\n1. Component Design Patterns\n2. State Management\n3. Performance Optimization",
        collaborators: [
          {
            id: "1",
            name: "Alice Johnson",
            avatar: "/avatars/alice.jpg",
            role: "owner",
            isOnline: true,
            lastSeen: new Date(),
          },
          {
            id: "2",
            name: "Bob Smith",
            avatar: "/avatars/bob.jpg",
            role: "editor",
            isOnline: false,
            lastSeen: new Date("2024-01-25"),
          },
          {
            id: "3",
            name: "Carol Davis",
            avatar: "/avatars/carol.jpg",
            role: "viewer",
            isOnline: true,
            lastSeen: new Date(),
          },
        ],
        comments: [
          {
            id: "1",
            userId: "2",
            userName: "Bob Smith",
            content: "Great point about component composition!",
            position: 50,
            createdAt: new Date("2024-01-25"),
            replies: [
              {
                id: "2",
                userId: "1",
                userName: "Alice Johnson",
                content: "Thanks! I think we should add more examples.",
                position: 0,
                createdAt: new Date("2024-01-25"),
                replies: [],
              },
            ],
          },
        ],
        versions: [
          {
            id: "1",
            content: "Initial draft of React best practices",
            authorId: "1",
            authorName: "Alice Johnson",
            timestamp: new Date("2024-01-20"),
            changes: ["Created document", "Added initial structure"],
          },
          {
            id: "2",
            content: "Added performance optimization section",
            authorId: "2",
            authorName: "Bob Smith",
            timestamp: new Date("2024-01-22"),
            changes: ["Added performance section", "Updated examples"],
          },
        ],
        permissions: "edit",
        isPublic: false,
        createdBy: "1",
        createdAt: new Date("2024-01-20"),
        lastModified: new Date("2024-01-25"),
      },
    ])
    setSelectedNote(notes[0])
  }, [])

  const addComment = () => {
    if (!newComment.trim() || !selectedNote) return

    const comment: Comment = {
      id: Date.now().toString(),
      userId: "current-user",
      userName: "Current User",
      content: newComment,
      position: 0,
      createdAt: new Date(),
      replies: [],
    }

    setSelectedNote((prev) =>
      prev
        ? {
            ...prev,
            comments: [...prev.comments, comment],
          }
        : null,
    )

    setNewComment("")
  }

  const getRoleColor = (role: string) => {
    switch (role) {
      case "owner":
        return "default"
      case "editor":
        return "secondary"
      case "viewer":
        return "outline"
      default:
        return "outline"
    }
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Users className="h-5 w-5" />
            Collaborative Notes
          </CardTitle>
          <CardDescription>Shared note-taking with other learners</CardDescription>
        </CardHeader>
        <CardContent>
          {selectedNote && (
            <div className="space-y-6">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-xl font-semibold">{selectedNote.title}</h3>
                  <p className="text-sm text-muted-foreground">
                    Created by {selectedNote.collaborators.find((c) => c.id === selectedNote.createdBy)?.name} • Last
                    modified {selectedNote.lastModified.toLocaleDateString()}
                  </p>
                </div>
                <div className="flex gap-2">
                  <Button size="sm" variant="outline">
                    <Share className="h-4 w-4 mr-2" />
                    Share
                  </Button>
                  <Button size="sm">
                    <Edit className="h-4 w-4 mr-2" />
                    Edit
                  </Button>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-6">
                <div className="col-span-2 space-y-4">
                  <Card className="p-4">
                    <h4 className="font-semibold mb-3">Note Content</h4>
                    <div className="bg-muted p-4 rounded-lg">
                      <pre className="whitespace-pre-wrap text-sm">{selectedNote.content}</pre>
                    </div>
                  </Card>

                  <Card className="p-4">
                    <h4 className="font-semibold mb-3 flex items-center gap-2">
                      <MessageSquare className="h-4 w-4" />
                      Comments ({selectedNote.comments.length})
                    </h4>

                    <div className="space-y-4">
                      {selectedNote.comments.map((comment) => (
                        <div key={comment.id} className="border-l-2 border-primary pl-4">
                          <div className="flex items-center gap-2 mb-2">
                            <Avatar className="h-6 w-6">
                              <AvatarFallback>{comment.userName[0]}</AvatarFallback>
                            </Avatar>
                            <span className="font-medium text-sm">{comment.userName}</span>
                            <span className="text-xs text-muted-foreground">
                              {comment.createdAt.toLocaleDateString()}
                            </span>
                          </div>
                          <p className="text-sm mb-2">{comment.content}</p>

                          {comment.replies.length > 0 && (
                            <div className="ml-4 space-y-2">
                              {comment.replies.map((reply) => (
                                <div key={reply.id} className="bg-muted p-2 rounded">
                                  <div className="flex items-center gap-2 mb-1">
                                    <span className="font-medium text-xs">{reply.userName}</span>
                                    <span className="text-xs text-muted-foreground">
                                      {reply.createdAt.toLocaleDateString()}
                                    </span>
                                  </div>
                                  <p className="text-xs">{reply.content}</p>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      ))}

                      <div className="flex gap-2">
                        <Textarea
                          placeholder="Add a comment..."
                          value={newComment}
                          onChange={(e) => setNewComment(e.target.value)}
                          className="flex-1"
                        />
                        <Button onClick={addComment}>Post</Button>
                      </div>
                    </div>
                  </Card>
                </div>

                <div className="space-y-4">
                  <Card className="p-4">
                    <h4 className="font-semibold mb-3">Collaborators</h4>
                    <div className="space-y-3">
                      {selectedNote.collaborators.map((collaborator) => (
                        <div key={collaborator.id} className="flex items-center gap-3">
                          <div className="relative">
                            <Avatar className="h-8 w-8">
                              <AvatarFallback>{collaborator.name[0]}</AvatarFallback>
                            </Avatar>
                            {collaborator.isOnline && (
                              <div className="absolute -bottom-1 -right-1 h-3 w-3 bg-green-500 rounded-full border-2 border-white" />
                            )}
                          </div>
                          <div className="flex-1">
                            <div className="font-medium text-sm">{collaborator.name}</div>
                            <div className="text-xs text-muted-foreground">
                              {collaborator.isOnline
                                ? "Online"
                                : `Last seen ${collaborator.lastSeen.toLocaleDateString()}`}
                            </div>
                          </div>
                          <Badge variant={getRoleColor(collaborator.role) as any}>{collaborator.role}</Badge>
                        </div>
                      ))}
                    </div>
                  </Card>

                  <Card className="p-4">
                    <h4 className="font-semibold mb-3">Version History</h4>
                    <div className="space-y-3">
                      {selectedNote.versions.map((version) => (
                        <div key={version.id} className="border-l-2 border-muted pl-3">
                          <div className="font-medium text-sm">{version.authorName}</div>
                          <div className="text-xs text-muted-foreground mb-1">
                            {version.timestamp.toLocaleDateString()}
                          </div>
                          <div className="space-y-1">
                            {version.changes.map((change, index) => (
                              <div key={index} className="text-xs bg-muted px-2 py-1 rounded">
                                {change}
                              </div>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </Card>

                  <Card className="p-4">
                    <h4 className="font-semibold mb-3">Permissions</h4>
                    <div className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-sm">Your access:</span>
                        <Badge variant="outline">{selectedNote.permissions}</Badge>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm">Visibility:</span>
                        <Badge variant={selectedNote.isPublic ? "default" : "secondary"}>
                          {selectedNote.isPublic ? "Public" : "Private"}
                        </Badge>
                      </div>
                    </div>
                  </Card>
                </div>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
