"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Textarea } from "@/components/ui/textarea"
import { Input } from "@/components/ui/input"
import { FileText, Copy } from "lucide-react"

interface NoteTemplate {
  id: string
  name: string
  description: string
  category: string
  template: string
  placeholders: string[]
  usageCount: number
  createdAt: Date
  isDefault: boolean
}

interface CreatedNote {
  id: string
  title: string
  content: string
  templateId: string
  createdAt: Date
}

export function NoteTemplates() {
  const [templates, setTemplates] = useState<NoteTemplate[]>([])
  const [selectedTemplate, setSelectedTemplate] = useState<NoteTemplate | null>(null)
  const [noteTitle, setNoteTitle] = useState("")
  const [noteContent, setNoteContent] = useState("")
  const [createdNotes, setCreatedNotes] = useState<CreatedNote[]>([])

  const useTemplate = (template: NoteTemplate) => {
    setSelectedTemplate(template)
    setNoteContent(template.template)
    setNoteTitle("")

    // Update usage count
    setTemplates((prev) => prev.map((t) => (t.id === template.id ? { ...t, usageCount: t.usageCount + 1 } : t)))
  }

  const createNote = () => {
    if (!selectedTemplate || !noteTitle.trim()) return

    const newNote: CreatedNote = {
      id: Date.now().toString(),
      title: noteTitle,
      content: noteContent,
      templateId: selectedTemplate.id,
      createdAt: new Date(),
    }

    setCreatedNotes((prev) => [newNote, ...prev])
    setNoteTitle("")
    setNoteContent("")
    setSelectedTemplate(null)
  }

  const fillPlaceholder = (placeholder: string, value: string) => {
    setNoteContent((prev) => prev.replace(new RegExp(`{{${placeholder}}}`, "g"), value))
  }

  const getCategoryColor = (category: string) => {
    switch (category) {
      case "Academic":
        return "bg-blue-100 text-blue-800"
      case "Development":
        return "bg-green-100 text-green-800"
      case "Business":
        return "bg-purple-100 text-purple-800"
      case "Research":
        return "bg-orange-100 text-orange-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  useEffect(() => {
    // Mock data
    setTemplates([
      {
        id: "1",
        name: "Lecture Notes",
        description: "Structured format for capturing lecture content",
        category: "Academic",
        template: `# {{LECTURE_TITLE}}
**Date:** {{DATE}}
**Course:** {{COURSE_NAME}}
**Instructor:** {{INSTRUCTOR}}

## Key Topics
- {{TOPIC_1}}
- {{TOPIC_2}}
- {{TOPIC_3}}

## Main Content
{{MAIN_CONTENT}}

## Questions/Clarifications
{{QUESTIONS}}

## Action Items
- [ ] {{ACTION_1}}
- [ ] {{ACTION_2}}

## Summary
{{SUMMARY}}`,
        placeholders: [
          "LECTURE_TITLE",
          "DATE",
          "COURSE_NAME",
          "INSTRUCTOR",
          "TOPIC_1",
          "TOPIC_2",
          "TOPIC_3",
          "MAIN_CONTENT",
          "QUESTIONS",
          "ACTION_1",
          "ACTION_2",
          "SUMMARY",
        ],
        usageCount: 45,
        createdAt: new Date("2024-01-10"),
        isDefault: true,
      },
      {
        id: "2",
        name: "Code Review Notes",
        description: "Template for documenting code reviews and feedback",
        category: "Development",
        template: `# Code Review: {{PROJECT_NAME}}
**Reviewer:** {{REVIEWER}}
**Date:** {{DATE}}
**Branch/PR:** {{BRANCH}}

## Overview
{{OVERVIEW}}

## Code Quality
### Strengths
- {{STRENGTH_1}}
- {{STRENGTH_2}}

### Areas for Improvement
- {{IMPROVEMENT_1}}
- {{IMPROVEMENT_2}}

## Security Considerations
{{SECURITY_NOTES}}

## Performance Notes
{{PERFORMANCE_NOTES}}

## Testing
{{TESTING_NOTES}}

## Final Recommendation
- [ ] Approve
- [ ] Request Changes
- [ ] Needs Discussion

**Comments:** {{FINAL_COMMENTS}}`,
        placeholders: [
          "PROJECT_NAME",
          "REVIEWER",
          "DATE",
          "BRANCH",
          "OVERVIEW",
          "STRENGTH_1",
          "STRENGTH_2",
          "IMPROVEMENT_1",
          "IMPROVEMENT_2",
          "SECURITY_NOTES",
          "PERFORMANCE_NOTES",
          "TESTING_NOTES",
          "FINAL_COMMENTS",
        ],
        usageCount: 23,
        createdAt: new Date("2024-01-12"),
        isDefault: true,
      },
      {
        id: "3",
        name: "Meeting Notes",
        description: "Structured format for meeting documentation",
        category: "Business",
        template: `# {{MEETING_TITLE}}
**Date:** {{DATE}}
**Time:** {{TIME}}
**Attendees:** {{ATTENDEES}}

## Agenda
1. {{AGENDA_ITEM_1}}
2. {{AGENDA_ITEM_2}}
3. {{AGENDA_ITEM_3}}

## Discussion Points
{{DISCUSSION}}

## Decisions Made
- {{DECISION_1}}
- {{DECISION_2}}

## Action Items
| Task | Assignee | Due Date |
|------|----------|----------|
| {{TASK_1}} | {{ASSIGNEE_1}} | {{DUE_1}} |
| {{TASK_2}} | {{ASSIGNEE_2}} | {{DUE_2}} |

## Next Steps
{{NEXT_STEPS}}`,
        placeholders: [
          "MEETING_TITLE",
          "DATE",
          "TIME",
          "ATTENDEES",
          "AGENDA_ITEM_1",
          "AGENDA_ITEM_2",
          "AGENDA_ITEM_3",
          "DISCUSSION",
          "DECISION_1",
          "DECISION_2",
          "TASK_1",
          "ASSIGNEE_1",
          "DUE_1",
          "TASK_2",
          "ASSIGNEE_2",
          "DUE_2",
          "NEXT_STEPS",
        ],
        usageCount: 67,
        createdAt: new Date("2024-01-08"),
        isDefault: true,
      },
      {
        id: "4",
        name: "Research Notes",
        description: "Template for academic research documentation",
        category: "Research",
        template: `# Research Notes: {{RESEARCH_TOPIC}}
**Date:** {{DATE}}
**Researcher:** {{RESEARCHER}}

## Research Question
{{RESEARCH_QUESTION}}

## Hypothesis
{{HYPOTHESIS}}

## Methodology
{{METHODOLOGY}}

## Sources
1. {{SOURCE_1}}
2. {{SOURCE_2}}
3. {{SOURCE_3}}

## Key Findings
- {{FINDING_1}}
- {{FINDING_2}}
- {{FINDING_3}}

## Data/Evidence
{{DATA_EVIDENCE}}

## Analysis
{{ANALYSIS}}

## Conclusions
{{CONCLUSIONS}}

## Further Research Needed
{{FURTHER_RESEARCH}}`,
        placeholders: [
          "RESEARCH_TOPIC",
          "DATE",
          "RESEARCHER",
          "RESEARCH_QUESTION",
          "HYPOTHESIS",
          "METHODOLOGY",
          "SOURCE_1",
          "SOURCE_2",
          "SOURCE_3",
          "FINDING_1",
          "FINDING_2",
          "FINDING_3",
          "DATA_EVIDENCE",
          "ANALYSIS",
          "CONCLUSIONS",
          "FURTHER_RESEARCH",
        ],
        usageCount: 12,
        createdAt: new Date("2024-01-15"),
        isDefault: false,
      },
    ])
  }, [])

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileText className="h-5 w-5" />
            Note Templates
          </CardTitle>
          <CardDescription>Structured note formats for different content types</CardDescription>
        </CardHeader>
        <CardContent>
          {!selectedTemplate ? (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {templates.map((template) => (
                  <Card key={template.id} className="p-4 cursor-pointer hover:shadow-md transition-shadow">
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <h3 className="font-semibold">{template.name}</h3>
                        <p className="text-sm text-gray-600">{template.description}</p>
                      </div>
                      <div className="flex flex-col items-end gap-2">
                        <Badge className={getCategoryColor(template.category)}>{template.category}</Badge>
                        {template.isDefault && <Badge variant="outline">Default</Badge>}
                      </div>
                    </div>

                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-500">Used {template.usageCount} times</span>
                      <Button size="sm" onClick={() => useTemplate(template)}>
                        Use Template
                      </Button>
                    </div>
                  </Card>
                ))}
              </div>

              <Card className="p-4">
                <h3 className="text-lg font-semibold mb-4">Recent Notes</h3>
                <div className="space-y-3">
                  {createdNotes.slice(0, 5).map((note) => (
                    <div key={note.id} className="flex justify-between items-center p-3 border rounded-lg">
                      <div>
                        <h4 className="font-medium">{note.title}</h4>
                        <p className="text-sm text-gray-600">
                          Created {note.createdAt.toLocaleDateString()} • Template:{" "}
                          {templates.find((t) => t.id === note.templateId)?.name}
                        </p>
                      </div>
                      <Button size="sm" variant="outline">
                        <Copy className="h-4 w-4 mr-2" />
                        View
                      </Button>
                    </div>
                  ))}
                  {createdNotes.length === 0 && (
                    <p className="text-gray-500 text-center py-4">
                      No notes created yet. Use a template to get started!
                    </p>
                  )}
                </div>
              </Card>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <div>
                  <h3 className="text-lg font-semibold">Creating Note with: {selectedTemplate.name}</h3>
                  <p className="text-sm text-gray-600">{selectedTemplate.description}</p>
                </div>
                <Button variant="outline" onClick={() => setSelectedTemplate(null)}>
                  Back to Templates
                </Button>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Note Title</label>
                    <Input
                      value={noteTitle}
                      onChange={(e) => setNoteTitle(e.target.value)}
                      placeholder="Enter note title..."
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Note Content</label>
                    <Textarea
                      value={noteContent}
                      onChange={(e) => setNoteContent(e.target.value)}
                      rows={20}
                      className="font-mono text-sm"
                    />
                  </div>

                  <Button onClick={createNote} disabled={!noteTitle.trim()}>
                    Create Note
                  </Button>
                </div>

                <div>
                  <Card className="p-4">
                    <h4 className="font-semibold mb-3">Template Placeholders</h4>
                    <div className="space-y-3">
                      {selectedTemplate.placeholders.map((placeholder) => (
                        <div key={placeholder}>
                          <label className="block text-xs font-medium mb-1">{placeholder.replace(/_/g, " ")}</label>
                          <Input
                            size="sm"
                            placeholder={`Enter ${placeholder.toLowerCase()}`}
                            onChange={(e) => fillPlaceholder(placeholder, e.target.value)}
                          />
                        </div>
                      ))}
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
