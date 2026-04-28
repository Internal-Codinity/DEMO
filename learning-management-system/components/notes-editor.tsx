"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Save, Tag, Clock, BookOpen, Trash } from "lucide-react"

interface NotesEditorProps {
  note: {
    id: string
    title: string
    content: string
    course: string
    timestamp: string
    tags: string[]
  }
}

export function NotesEditor({ note }: NotesEditorProps) {
  const [editedNote, setEditedNote] = useState({
    title: note.title,
    content: note.content,
    tags: note.tags.join(", "),
  })

  const handleSave = () => {
    // In a real app, this would save to a database
    console.log("Saving note:", editedNote)
  }

  return (
    <div className="h-full flex flex-col">
      <div className="border-b p-4 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <Input
            value={editedNote.title}
            onChange={(e) => setEditedNote({ ...editedNote, title: e.target.value })}
            className="text-lg font-medium border-none focus-visible:ring-0 px-0 h-auto"
          />
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            <Trash className="h-4 w-4 mr-2" />
            Delete
          </Button>
          <Button size="sm" onClick={handleSave}>
            <Save className="h-4 w-4 mr-2" />
            Save
          </Button>
        </div>
      </div>

      <div className="p-4 border-b flex flex-wrap gap-2 text-sm">
        <div className="flex items-center gap-1 text-muted-foreground">
          <Clock className="h-4 w-4" />
          <span>{new Date(note.timestamp).toLocaleString()}</span>
        </div>
        <div className="flex items-center gap-1 text-muted-foreground">
          <BookOpen className="h-4 w-4" />
          <span>{note.course}</span>
        </div>
        <div className="flex items-center gap-1 text-muted-foreground">
          <Tag className="h-4 w-4" />
          <Input
            value={editedNote.tags}
            onChange={(e) => setEditedNote({ ...editedNote, tags: e.target.value })}
            className="h-6 text-xs border-none focus-visible:ring-0 px-0"
            placeholder="Add tags (comma separated)"
          />
        </div>
      </div>

      <div className="flex-1 overflow-auto p-4">
        <Textarea
          value={editedNote.content}
          onChange={(e) => setEditedNote({ ...editedNote, content: e.target.value })}
          className="min-h-[300px] border-none focus-visible:ring-0 p-0 resize-none h-full"
        />
      </div>
    </div>
  )
}
