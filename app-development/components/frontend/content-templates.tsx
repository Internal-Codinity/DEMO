"use client"

import { useState, useCallback } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { FileText, Plus, Copy, Edit, Trash2, Star, Search, Eye } from "lucide-react"

interface ContentTemplate {
  id: string
  name: string
  description: string
  type: "course" | "lesson" | "article" | "tutorial"
  category: string
  content: string
  variables: string[]
  tags: string[]
  author: string
  createdDate: Date
  usageCount: number
  isPublic: boolean
  isFavorite: boolean
}

export default function ContentTemplates() {
  const [templates, setTemplates] = useState<ContentTemplate[]>([
    {
      id: "1",
      name: "Course Introduction Template",
      description: "Standard template for course introductions with learning objectives",
      type: "course",
      category: "Education",
      content: `# Welcome to {{COURSE_NAME}}

## What You'll Learn
{{LEARNING_OBJECTIVES}}

## Prerequisites
{{PREREQUISITES}}

## Course Structure
{{COURSE_STRUCTURE}}

Let's get started!`,
      variables: ["COURSE_NAME", "LEARNING_OBJECTIVES", "PREREQUISITES", "COURSE_STRUCTURE"],
      tags: ["course", "introduction", "education"],
      author: "John Doe",
      createdDate: new Date("2024-01-15"),
      usageCount: 25,
      isPublic: true,
      isFavorite: true,
    },
    {
      id: "2",
      name: "Tutorial Step-by-Step",
      description: "Template for creating detailed step-by-step tutorials",
      type: "tutorial",
      category: "How-to",
      content: `# {{TUTORIAL_TITLE}}

## Overview
{{OVERVIEW}}

## What You'll Need
{{REQUIREMENTS}}

## Step-by-Step Guide

### Step 1: {{STEP_1_TITLE}}
{{STEP_1_CONTENT}}

### Step 2: {{STEP_2_TITLE}}
{{STEP_2_CONTENT}}

## Conclusion
{{CONCLUSION}}`,
      variables: [
        "TUTORIAL_TITLE",
        "OVERVIEW",
        "REQUIREMENTS",
        "STEP_1_TITLE",
        "STEP_1_CONTENT",
        "STEP_2_TITLE",
        "STEP_2_CONTENT",
        "CONCLUSION",
      ],
      tags: ["tutorial", "step-by-step", "guide"],
      author: "Jane Smith",
      createdDate: new Date("2024-01-14"),
      usageCount: 18,
      isPublic: true,
      isFavorite: false,
    },
  ])

  const [selectedTemplate, setSelectedTemplate] = useState<ContentTemplate | null>(null)
  const [searchQuery, setSearchQuery] = useState("")
  const [filterCategory, setFilterCategory] = useState("all")
  const [filterType, setFilterType] = useState("all")
  const [isCreating, setIsCreating] = useState(false)
  const [newTemplate, setNewTemplate] = useState({
    name: "",
    description: "",
    type: "article" as ContentTemplate["type"],
    category: "",
    content: "",
    tags: "",
  })

  const filteredTemplates = templates.filter((template) => {
    const matchesSearch =
      template.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      template.description.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = filterCategory === "all" || template.category === filterCategory
    const matchesType = filterType === "all" || template.type === filterType
    return matchesSearch && matchesCategory && matchesType
  })

  const extractVariables = (content: string) => {
    const matches = content.match(/\{\{([^}]+)\}\}/g)
    return matches ? matches.map((match) => match.slice(2, -2)) : []
  }

  const createTemplate = () => {
    const template: ContentTemplate = {
      id: Date.now().toString(),
      name: newTemplate.name,
      description: newTemplate.description,
      type: newTemplate.type,
      category: newTemplate.category,
      content: newTemplate.content,
      variables: extractVariables(newTemplate.content),
      tags: newTemplate.tags
        .split(",")
        .map((tag) => tag.trim())
        .filter(Boolean),
      author: "Current User",
      createdDate: new Date(),
      usageCount: 0,
      isPublic: false,
      isFavorite: false,
    }

    setTemplates([...templates, template])
    setNewTemplate({
      name: "",
      description: "",
      type: "article",
      category: "",
      content: "",
      tags: "",
    })
    setIsCreating(false)
  }

  const duplicateTemplate = (template: ContentTemplate) => {
    const newTemplate: ContentTemplate = {
      ...template,
      id: Date.now().toString(),
      name: `${template.name} (Copy)`,
      usageCount: 0,
      createdDate: new Date(),
    }
    setTemplates([...templates, newTemplate])
  }

  const toggleFavorite = (templateId: string) => {
    setTemplates((prev) =>
      prev.map((template) =>
        template.id === templateId ? { ...template, isFavorite: !template.isFavorite } : template,
      ),
    )
  }

  const useTemplate = useCallback((template: ContentTemplate) => {
    // Increment usage count
    setTemplates((prev) => prev.map((t) => (t.id === template.id ? { ...t, usageCount: t.usageCount + 1 } : t)))

    // Here you would typically navigate to the content editor with the template
    console.log("Using template:", template.name)
  }, [])

  return (
    <div className="max-w-7xl mx-auto p-6 space-y-6">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <FileText className="h-5 w-5" />
              Content Templates
            </CardTitle>
            <Button onClick={() => setIsCreating(true)}>
              <Plus className="h-4 w-4 mr-2" />
              Create Template
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="browse" className="w-full">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="browse">Browse Templates</TabsTrigger>
              <TabsTrigger value="favorites">Favorites</TabsTrigger>
              <TabsTrigger value="my-templates">My Templates</TabsTrigger>
              <TabsTrigger value="create">Create New</TabsTrigger>
            </TabsList>

            <TabsContent value="browse" className="space-y-4">
              {/* Filters */}
              <div className="flex gap-4">
                <div className="flex-1">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <Input
                      placeholder="Search templates..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </div>
                <select
                  value={filterCategory}
                  onChange={(e) => setFilterCategory(e.target.value)}
                  className="p-2 border rounded"
                >
                  <option value="all">All Categories</option>
                  <option value="Education">Education</option>
                  <option value="How-to">How-to</option>
                  <option value="Business">Business</option>
                </select>
                <select
                  value={filterType}
                  onChange={(e) => setFilterType(e.target.value)}
                  className="p-2 border rounded"
                >
                  <option value="all">All Types</option>
                  <option value="course">Course</option>
                  <option value="lesson">Lesson</option>
                  <option value="article">Article</option>
                  <option value="tutorial">Tutorial</option>
                </select>
              </div>

              {/* Templates Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredTemplates.map((template) => (
                  <Card key={template.id} className="cursor-pointer hover:shadow-md">
                    <CardContent className="p-4">
                      <div className="space-y-3">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <h3 className="font-medium">{template.name}</h3>
                            <p className="text-sm text-gray-600 mt-1">{template.description}</p>
                          </div>
                          <Button size="sm" variant="ghost" onClick={() => toggleFavorite(template.id)}>
                            <Star className={`h-4 w-4 ${template.isFavorite ? "text-yellow-500 fill-current" : ""}`} />
                          </Button>
                        </div>

                        <div className="flex gap-2">
                          <Badge variant="outline">{template.type}</Badge>
                          <Badge variant="secondary">{template.category}</Badge>
                        </div>

                        <div className="flex gap-1 flex-wrap">
                          {template.tags.map((tag) => (
                            <Badge key={tag} variant="secondary" className="text-xs">
                              {tag}
                            </Badge>
                          ))}
                        </div>

                        <div className="text-xs text-gray-500">
                          <div>By {template.author}</div>
                          <div>Used {template.usageCount} times</div>
                        </div>

                        <div className="flex gap-2">
                          <Button size="sm" onClick={() => useTemplate(template)}>
                            Use Template
                          </Button>
                          <Button size="sm" variant="outline" onClick={() => setSelectedTemplate(template)}>
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button size="sm" variant="outline" onClick={() => duplicateTemplate(template)}>
                            <Copy className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="favorites">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {templates
                  .filter((t) => t.isFavorite)
                  .map((template) => (
                    <Card key={template.id} className="cursor-pointer hover:shadow-md">
                      <CardContent className="p-4">
                        <h3 className="font-medium">{template.name}</h3>
                        <p className="text-sm text-gray-600 mt-1">{template.description}</p>
                        <div className="flex gap-2 mt-3">
                          <Button size="sm" onClick={() => useTemplate(template)}>
                            Use Template
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
              </div>
            </TabsContent>

            <TabsContent value="my-templates">
              <div className="space-y-3">
                {templates
                  .filter((t) => t.author === "Current User")
                  .map((template) => (
                    <Card key={template.id}>
                      <CardContent className="p-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <h3 className="font-medium">{template.name}</h3>
                            <p className="text-sm text-gray-600">{template.description}</p>
                          </div>
                          <div className="flex gap-2">
                            <Button size="sm" variant="outline">
                              <Edit className="h-4 w-4" />
                            </Button>
                            <Button size="sm" variant="outline">
                              <Copy className="h-4 w-4" />
                            </Button>
                            <Button size="sm" variant="outline">
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
              </div>
            </TabsContent>

            <TabsContent value="create" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Create New Template</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-2">Template Name</label>
                      <Input
                        value={newTemplate.name}
                        onChange={(e) => setNewTemplate({ ...newTemplate, name: e.target.value })}
                        placeholder="Enter template name"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">Type</label>
                      <select
                        value={newTemplate.type}
                        onChange={(e) => setNewTemplate({ ...newTemplate, type: e.target.value as any })}
                        className="w-full p-2 border rounded"
                      >
                        <option value="article">Article</option>
                        <option value="course">Course</option>
                        <option value="lesson">Lesson</option>
                        <option value="tutorial">Tutorial</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Description</label>
                    <Textarea
                      value={newTemplate.description}
                      onChange={(e) => setNewTemplate({ ...newTemplate, description: e.target.value })}
                      placeholder="Describe what this template is for"
                      rows={2}
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Category</label>
                    <Input
                      value={newTemplate.category}
                      onChange={(e) => setNewTemplate({ ...newTemplate, category: e.target.value })}
                      placeholder="e.g., Education, How-to, Business"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Template Content
                      <span className="text-xs text-gray-500 ml-2">Use {`{{VARIABLE_NAME}}`} for dynamic content</span>
                    </label>
                    <Textarea
                      value={newTemplate.content}
                      onChange={(e) => setNewTemplate({ ...newTemplate, content: e.target.value })}
                      placeholder="Enter your template content with variables like {{TITLE}}"
                      rows={10}
                      className="font-mono"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Tags (comma-separated)</label>
                    <Input
                      value={newTemplate.tags}
                      onChange={(e) => setNewTemplate({ ...newTemplate, tags: e.target.value })}
                      placeholder="template, education, course"
                    />
                  </div>

                  <div className="flex gap-2">
                    <Button onClick={createTemplate}>Create Template</Button>
                    <Button variant="outline" onClick={() => setIsCreating(false)}>
                      Cancel
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      {/* Template Preview Modal */}
      {selectedTemplate && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <Card className="max-w-4xl w-full max-h-[90vh] overflow-auto">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>{selectedTemplate.name}</CardTitle>
                <Button variant="ghost" onClick={() => setSelectedTemplate(null)}>
                  ×
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <p className="text-gray-600">{selectedTemplate.description}</p>

                <div className="flex gap-2">
                  <Badge variant="outline">{selectedTemplate.type}</Badge>
                  <Badge variant="secondary">{selectedTemplate.category}</Badge>
                </div>

                <div>
                  <h4 className="font-medium mb-2">Variables:</h4>
                  <div className="flex gap-2 flex-wrap">
                    {selectedTemplate.variables.map((variable) => (
                      <Badge key={variable} variant="outline" className="font-mono">
                        {`{{${variable}}}`}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="font-medium mb-2">Template Content:</h4>
                  <div className="bg-gray-50 p-4 rounded font-mono text-sm whitespace-pre-wrap">
                    {selectedTemplate.content}
                  </div>
                </div>

                <div className="flex gap-2">
                  <Button onClick={() => useTemplate(selectedTemplate)}>Use This Template</Button>
                  <Button variant="outline" onClick={() => duplicateTemplate(selectedTemplate)}>
                    <Copy className="h-4 w-4 mr-2" />
                    Duplicate
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}
