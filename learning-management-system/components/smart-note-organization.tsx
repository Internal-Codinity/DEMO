"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Brain, Tag, Link, Sparkles } from "lucide-react"

interface Note {
  id: string
  title: string
  content: string
  tags: string[]
  category: string
  connections: string[]
  aiSuggestions: string[]
  createdAt: Date
  lastModified: Date
  importance: number
  readingTime: number
}

interface NoteCategory {
  id: string
  name: string
  color: string
  noteCount: number
  subcategories: string[]
}

export function SmartNoteOrganization() {
  const [notes, setNotes] = useState<Note[]>([])
  const [categories, setCategories] = useState<NoteCategory[]>([])
  const [selectedNote, setSelectedNote] = useState<Note | null>(null)
  const [searchQuery, setSearchQuery] = useState("")
  const [isAnalyzing, setIsAnalyzing] = useState(false)

  useEffect(() => {
    // Mock data
    setNotes([
      {
        id: "1",
        title: "React Hooks Fundamentals",
        content: "React Hooks allow you to use state and other React features without writing a class component...",
        tags: ["react", "hooks", "frontend", "javascript"],
        category: "Frontend Development",
        connections: ["2", "3"],
        aiSuggestions: ["Add examples of custom hooks", "Include useEffect cleanup patterns"],
        createdAt: new Date("2024-01-15"),
        lastModified: new Date("2024-01-20"),
        importance: 4,
        readingTime: 5,
      },
      {
        id: "2",
        title: "State Management Patterns",
        content: "Different approaches to managing state in React applications including Context API, Redux...",
        tags: ["react", "state-management", "redux", "context"],
        category: "Frontend Development",
        connections: ["1", "4"],
        aiSuggestions: ["Compare performance implications", "Add Zustand examples"],
        createdAt: new Date("2024-01-18"),
        lastModified: new Date("2024-01-22"),
        importance: 5,
        readingTime: 8,
      },
      {
        id: "3",
        title: "Component Lifecycle",
        content: "Understanding the React component lifecycle and how hooks relate to class component methods...",
        tags: ["react", "lifecycle", "components"],
        category: "Frontend Development",
        connections: ["1"],
        aiSuggestions: ["Add useEffect equivalents", "Include error boundaries"],
        createdAt: new Date("2024-01-20"),
        lastModified: new Date("2024-01-25"),
        importance: 3,
        readingTime: 6,
      },
    ])

    setCategories([
      {
        id: "1",
        name: "Frontend Development",
        color: "#3B82F6",
        noteCount: 3,
        subcategories: ["React", "JavaScript", "CSS"],
      },
      {
        id: "2",
        name: "Backend Development",
        color: "#10B981",
        noteCount: 0,
        subcategories: ["Node.js", "Databases", "APIs"],
      },
      {
        id: "3",
        name: "DevOps",
        color: "#F59E0B",
        noteCount: 0,
        subcategories: ["Docker", "CI/CD", "Cloud"],
      },
    ])

    setSelectedNote(notes[0])
  }, [])

  const analyzeNotes = async () => {
    setIsAnalyzing(true)
    // Simulate AI analysis
    await new Promise((resolve) => setTimeout(resolve, 2000))

    // Update notes with AI suggestions
    setNotes((prev) =>
      prev.map((note) => ({
        ...note,
        aiSuggestions: [...note.aiSuggestions, "Consider adding visual diagrams", "Link to related documentation"],
      })),
    )

    setIsAnalyzing(false)
  }

  const filteredNotes = notes.filter(
    (note) =>
      note.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      note.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
      note.tags.some((tag) => tag.toLowerCase().includes(searchQuery.toLowerCase())),
  )

  const getConnectedNotes = (noteId: string) => {
    const note = notes.find((n) => n.id === noteId)
    if (!note) return []
    return notes.filter((n) => note.connections.includes(n.id))
  }

  const getImportanceColor = (importance: number) => {
    if (importance >= 4) return "text-red-500"
    if (importance >= 3) return "text-yellow-500"
    return "text-green-500"
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Brain className="h-5 w-5" />
            Smart Note Organization
          </CardTitle>
          <CardDescription>AI-powered categorization and linking of notes</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex gap-4 mb-6">
            <div className="flex-1">
              <Input
                placeholder="Search notes, tags, or content..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full"
              />
            </div>
            <Button onClick={analyzeNotes} disabled={isAnalyzing}>
              <Sparkles className="h-4 w-4 mr-2" />
              {isAnalyzing ? "Analyzing..." : "AI Analyze"}
            </Button>
          </div>

          <Tabs defaultValue="notes" className="w-full">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="notes">Notes</TabsTrigger>
              <TabsTrigger value="categories">Categories</TabsTrigger>
              <TabsTrigger value="connections">Connections</TabsTrigger>
              <TabsTrigger value="insights">Insights</TabsTrigger>
            </TabsList>

            <TabsContent value="notes" className="space-y-4">
              <div className="grid gap-4">
                {filteredNotes.map((note) => (
                  <Card
                    key={note.id}
                    className={`p-4 cursor-pointer transition-colors ${
                      selectedNote?.id === note.id ? "border-primary" : ""
                    }`}
                    onClick={() => setSelectedNote(note)}
                  >
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <h4 className="font-semibold">{note.title}</h4>
                        <p className="text-sm text-muted-foreground">{note.category}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className={`text-lg font-bold ${getImportanceColor(note.importance)}`}>
                          {"★".repeat(note.importance)}
                        </div>
                        <Badge variant="outline">{note.readingTime} min</Badge>
                      </div>
                    </div>

                    <p className="text-sm text-muted-foreground mb-3 line-clamp-2">{note.content}</p>

                    <div className="flex flex-wrap gap-2 mb-3">
                      {note.tags.map((tag) => (
                        <Badge key={tag} variant="secondary" className="text-xs">
                          <Tag className="h-3 w-3 mr-1" />
                          {tag}
                        </Badge>
                      ))}
                    </div>

                    <div className="flex justify-between items-center text-xs text-muted-foreground">
                      <span>Modified: {note.lastModified.toLocaleDateString()}</span>
                      <div className="flex items-center gap-2">
                        <Link className="h-3 w-3" />
                        <span>{note.connections.length} connections</span>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="categories" className="space-y-4">
              <div className="grid gap-4">
                {categories.map((category) => (
                  <Card key={category.id} className="p-4">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-4 h-4 rounded-full" style={{ backgroundColor: category.color }} />
                      <h4 className="font-semibold">{category.name}</h4>
                      <Badge variant="outline">{category.noteCount} notes</Badge>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {category.subcategories.map((sub) => (
                        <Badge key={sub} variant="secondary" className="text-xs">
                          {sub}
                        </Badge>
                      ))}
                    </div>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="connections" className="space-y-4">
              {selectedNote && (
                <div className="space-y-4">
                  <Card className="p-4">
                    <h3 className="text-lg font-semibold mb-4">Connections for "{selectedNote.title}"</h3>

                    <div className="space-y-3">
                      {getConnectedNotes(selectedNote.id).map((connectedNote) => (
                        <Card key={connectedNote.id} className="p-3">
                          <div className="flex items-center gap-3">
                            <Link className="h-4 w-4 text-primary" />
                            <div>
                              <h5 className="font-medium">{connectedNote.title}</h5>
                              <p className="text-sm text-muted-foreground">{connectedNote.category}</p>
                            </div>
                          </div>
                        </Card>
                      ))}

                      {getConnectedNotes(selectedNote.id).length === 0 && (
                        <p className="text-muted-foreground text-center py-4">
                          No connections found. AI analysis can suggest related notes.
                        </p>
                      )}
                    </div>
                  </Card>
                </div>
              )}
            </TabsContent>

            <TabsContent value="insights" className="space-y-4">
              {selectedNote && (
                <div className="space-y-4">
                  <Card className="p-4">
                    <h3 className="text-lg font-semibold mb-4">AI Suggestions for "{selectedNote.title}"</h3>

                    <div className="space-y-3">
                      {selectedNote.aiSuggestions.map((suggestion, index) => (
                        <div key={index} className="flex items-start gap-3 p-3 bg-muted rounded-lg">
                          <Sparkles className="h-4 w-4 text-purple-500 mt-0.5" />
                          <span className="text-sm">{suggestion}</span>
                        </div>
                      ))}
                    </div>
                  </Card>

                  <Card className="p-4">
                    <h3 className="text-lg font-semibold mb-4">Note Statistics</h3>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="text-center">
                        <div className="text-2xl font-bold text-blue-600">{notes.length}</div>
                        <div className="text-sm text-muted-foreground">Total Notes</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-green-600">
                          {notes.reduce((sum, note) => sum + note.connections.length, 0)}
                        </div>
                        <div className="text-sm text-muted-foreground">Total Connections</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-purple-600">
                          {Array.from(new Set(notes.flatMap((note) => note.tags))).length}
                        </div>
                        <div className="text-sm text-muted-foreground">Unique Tags</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-orange-600">
                          {Math.round(notes.reduce((sum, note) => sum + note.readingTime, 0) / notes.length)}
                        </div>
                        <div className="text-sm text-muted-foreground">Avg Reading Time</div>
                      </div>
                    </div>
                  </Card>
                </div>
              )}
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  )
}
