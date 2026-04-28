"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { PenTool, Search, Tag, Clock, Filter, Plus } from "lucide-react"
import { NotesEditor } from "@/components/notes-editor"

export default function NotesPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedNote, setSelectedNote] = useState<string | null>(null)

  // Mock notes data
  const notes = [
    {
      id: "note1",
      title: "Database Normalization Rules",
      content:
        "1NF: Each table cell should contain a single value, and each record needs to be unique.\n\n2NF: The table must be in 1NF and all non-key attributes are fully dependent on the primary key.\n\n3NF: The table must be in 2NF and all the attributes are directly dependent on the primary key.",
      course: "Database Design",
      timestamp: "2023-05-22T10:23:00",
      tags: ["database", "normalization", "important"],
    },
    {
      id: "note2",
      title: "JavaScript Promises vs Async/Await",
      content:
        "Promises:\n- .then() chains\n- .catch() for errors\n- Promise.all() for parallel execution\n\nAsync/Await:\n- Cleaner syntax\n- try/catch for error handling\n- await Promise.all() still works for parallel",
      course: "Advanced JavaScript",
      timestamp: "2023-05-21T14:15:00",
      tags: ["javascript", "async", "promises"],
    },
    {
      id: "note3",
      title: "UI Design Principles",
      content:
        "1. Consistency: Use consistent design patterns\n2. Hierarchy: Establish clear visual hierarchy\n3. Contrast: Create visual interest and readability\n4. White Space: Give elements room to breathe\n5. Alignment: Create order and organization",
      course: "UI/UX Principles",
      timestamp: "2023-05-20T09:45:00",
      tags: ["design", "ui", "principles"],
    },
    {
      id: "note4",
      title: "SQL JOIN Types",
      content:
        "INNER JOIN: Returns records with matching values in both tables\nLEFT JOIN: Returns all records from left table and matched records from right\nRIGHT JOIN: Returns all records from right table and matched records from left\nFULL JOIN: Returns all records when there's a match in either table",
      course: "Database Design",
      timestamp: "2023-05-19T11:30:00",
      tags: ["sql", "joins", "database"],
    },
  ]

  const filteredNotes = notes.filter(
    (note) =>
      note.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      note.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
      note.tags.some((tag) => tag.toLowerCase().includes(searchQuery.toLowerCase())),
  )

  const selectedNoteData = selectedNote ? notes.find((note) => note.id === selectedNote) : null

  return (
    <div className="container py-6">
      <div className="flex flex-col md:flex-row gap-6 h-[calc(100vh-8rem)]">
        <div className="w-full md:w-80 flex flex-col">
          <div className="mb-4 flex gap-2">
            <div className="relative flex-1">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search notes..."
                className="pl-8"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <Button size="icon">
              <Filter className="h-4 w-4" />
            </Button>
          </div>

          <Tabs defaultValue="all" className="flex-1 flex flex-col">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="all">All</TabsTrigger>
              <TabsTrigger value="courses">By Course</TabsTrigger>
              <TabsTrigger value="tags">By Tag</TabsTrigger>
            </TabsList>

            <TabsContent value="all" className="flex-1 overflow-auto space-y-2 pt-4">
              {filteredNotes.map((note) => (
                <div
                  key={note.id}
                  className={`p-3 border rounded-md cursor-pointer hover:bg-muted/50 transition-colors ${
                    selectedNote === note.id ? "ring-2 ring-primary" : ""
                  }`}
                  onClick={() => setSelectedNote(note.id)}
                >
                  <div className="flex justify-between items-start">
                    <h3 className="font-medium">{note.title}</h3>
                    <div className="flex items-center text-xs text-muted-foreground">
                      <Clock className="h-3 w-3 mr-1" />
                      {new Date(note.timestamp).toLocaleDateString()}
                    </div>
                  </div>
                  <p className="text-sm mt-1 line-clamp-2">{note.content}</p>
                  <div className="flex items-center text-xs text-muted-foreground mt-1">
                    <Tag className="h-3 w-3 mr-1" />
                    {note.tags.slice(0, 3).join(", ")}
                    {note.tags.length > 3 && "..."}
                  </div>
                </div>
              ))}
            </TabsContent>

            <TabsContent value="courses" className="flex-1 overflow-auto pt-4">
              <div className="space-y-4">
                <Card>
                  <CardHeader className="py-2">
                    <CardTitle className="text-sm">Database Design</CardTitle>
                  </CardHeader>
                  <CardContent className="py-2">
                    <div className="text-sm">2 notes</div>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader className="py-2">
                    <CardTitle className="text-sm">Advanced JavaScript</CardTitle>
                  </CardHeader>
                  <CardContent className="py-2">
                    <div className="text-sm">1 note</div>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader className="py-2">
                    <CardTitle className="text-sm">UI/UX Principles</CardTitle>
                  </CardHeader>
                  <CardContent className="py-2">
                    <div className="text-sm">1 note</div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="tags" className="flex-1 overflow-auto pt-4">
              <div className="flex flex-wrap gap-2">
                <Button variant="outline" size="sm" className="rounded-full">
                  database (2)
                </Button>
                <Button variant="outline" size="sm" className="rounded-full">
                  javascript (1)
                </Button>
                <Button variant="outline" size="sm" className="rounded-full">
                  normalization (1)
                </Button>
                <Button variant="outline" size="sm" className="rounded-full">
                  important (1)
                </Button>
                <Button variant="outline" size="sm" className="rounded-full">
                  async (1)
                </Button>
                <Button variant="outline" size="sm" className="rounded-full">
                  promises (1)
                </Button>
                <Button variant="outline" size="sm" className="rounded-full">
                  design (1)
                </Button>
                <Button variant="outline" size="sm" className="rounded-full">
                  ui (1)
                </Button>
                <Button variant="outline" size="sm" className="rounded-full">
                  principles (1)
                </Button>
                <Button variant="outline" size="sm" className="rounded-full">
                  sql (1)
                </Button>
                <Button variant="outline" size="sm" className="rounded-full">
                  joins (1)
                </Button>
              </div>
            </TabsContent>
          </Tabs>

          <Button className="mt-4">
            <Plus className="h-4 w-4 mr-2" />
            New Note
          </Button>
        </div>

        <div className="flex-1 border rounded-md overflow-hidden">
          {selectedNoteData ? (
            <NotesEditor note={selectedNoteData} />
          ) : (
            <div className="h-full flex items-center justify-center text-muted-foreground">
              <div className="text-center">
                <PenTool className="h-12 w-12 mx-auto mb-4 opacity-20" />
                <p>Select a note to view or edit</p>
                <p className="text-sm">or</p>
                <Button className="mt-2">
                  <Plus className="h-4 w-4 mr-2" />
                  Create New Note
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
