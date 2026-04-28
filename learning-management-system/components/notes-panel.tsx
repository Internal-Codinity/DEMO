"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { PenTool, Save, Clock, Tag, LinkIcon } from "lucide-react"
import { createNote } from "@/components/event-system"

interface NotesPanelProps {
  lessonId: string
  lessonTitle?: string
}

export function NotesPanel({ lessonId, lessonTitle }: NotesPanelProps) {
  const [activeNote, setActiveNote] = useState<string | null>(null)
  const [notes, setNotes] = useState<any[]>([
    {
      id: "note1",
      title: "Important concepts",
      content: "Make sure to understand the difference between 1NF, 2NF, and 3NF normalization.",
      timestamp: "10:23",
      tags: ["important", "normalization"],
    },
    {
      id: "note2",
      title: "Example query",
      content: "SELECT * FROM users JOIN orders ON users.id = orders.user_id WHERE users.active = true;",
      timestamp: "15:47",
      tags: ["example", "query"],
    },
  ])
  const [newNote, setNewNote] = useState({
    title: "",
    content: "",
    tags: "",
  })

  const handleSaveNote = () => {
    if (!newNote.content.trim()) return

    const noteId = `note${Date.now()}`
    const newNoteObj = {
      id: noteId,
      title: newNote.title || (lessonTitle ? `Notes on ${lessonTitle}` : "Untitled Note"),
      content: newNote.content,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      tags: newNote.tags ? newNote.tags.split(",").map((tag) => tag.trim()) : [],
    }

    setNotes([...notes, newNoteObj])

    // Emit note creation event
    createNote(noteId, newNoteObj.title, { type: "lesson", id: lessonId })

    setNewNote({
      title: "",
      content: "",
      tags: "",
    })
  }

  return (
    <div className="h-full flex flex-col">
      <div className="p-4 border-b flex items-center justify-between">
        <div className="flex items-center gap-2">
          <PenTool className="h-5 w-5 text-primary" />
          <h2 className="font-medium">Notes</h2>
        </div>
        {lessonTitle && (
          <div className="flex items-center gap-1 text-xs text-muted-foreground">
            <LinkIcon className="h-3 w-3" />
            <span className="truncate max-w-[150px]">{lessonTitle}</span>
          </div>
        )}
      </div>

      <Tabs defaultValue="all" className="flex-1 flex flex-col">
        <div className="px-4 pt-2">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="all">All Notes</TabsTrigger>
            <TabsTrigger value="new">New Note</TabsTrigger>
          </TabsList>
        </div>

        <TabsContent value="all" className="flex-1 overflow-auto p-4 space-y-4">
          {notes.length === 0 ? (
            <div className="text-center text-muted-foreground py-8">No notes yet. Create your first note!</div>
          ) : (
            notes.map((note) => (
              <div
                key={note.id}
                className={`p-3 border rounded-md cursor-pointer hover:bg-muted/50 transition-colors ${activeNote === note.id ? "ring-2 ring-primary" : ""}`}
                onClick={() => setActiveNote(activeNote === note.id ? null : note.id)}
              >
                <div className="flex justify-between items-start">
                  <h3 className="font-medium">{note.title}</h3>
                  <div className="flex items-center text-xs text-muted-foreground">
                    <Clock className="h-3 w-3 mr-1" />
                    {note.timestamp}
                  </div>
                </div>
                <p className="text-sm mt-1 line-clamp-2">{note.content}</p>
                {note.tags.length > 0 && (
                  <div className="flex flex-wrap gap-1 mt-2">
                    {note.tags.map((tag: string, index: number) => (
                      <span key={index} className="px-2 py-0.5 bg-muted text-xs rounded-full">
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            ))
          )}
        </TabsContent>

        <TabsContent value="new" className="flex-1 overflow-auto p-4">
          <div className="space-y-4">
            <div>
              <Label htmlFor="note-title">Title</Label>
              <Input
                id="note-title"
                placeholder={lessonTitle ? `Notes on ${lessonTitle}` : "Note title"}
                value={newNote.title}
                onChange={(e) => setNewNote({ ...newNote, title: e.target.value })}
              />
            </div>

            <div>
              <Label htmlFor="note-content">Note</Label>
              <Textarea
                id="note-content"
                placeholder="Write your note here..."
                className="min-h-[150px]"
                value={newNote.content}
                onChange={(e) => setNewNote({ ...newNote, content: e.target.value })}
              />
            </div>

            <div>
              <Label htmlFor="note-tags">Tags (comma separated)</Label>
              <div className="flex items-center">
                <Tag className="h-4 w-4 mr-2 text-muted-foreground" />
                <Input
                  id="note-tags"
                  placeholder="important, question, review"
                  value={newNote.tags}
                  onChange={(e) => setNewNote({ ...newNote, tags: e.target.value })}
                />
              </div>
            </div>

            <Button className="w-full" onClick={handleSaveNote} disabled={!newNote.content.trim()}>
              <Save className="h-4 w-4 mr-2" />
              Save Note
            </Button>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
