"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Label } from "@/components/ui/label"
import { Tag, Plus, Search, Filter, BookOpen, Target, Clock, Users, Star, Zap } from "lucide-react"

interface ContentTag {
  id: string
  name: string
  category: string
  color: string
  description: string
  usageCount: number
}

interface TaxonomyCategory {
  id: string
  name: string
  description: string
  tags: ContentTag[]
  parentId?: string
}

interface ContentItem {
  id: string
  title: string
  type: "lesson" | "quiz" | "article" | "video"
  tags: string[]
  difficulty: number
  duration: number
  objectives: string[]
}

export function ContentTaggingTaxonomy() {
  const [tags, setTags] = useState<ContentTag[]>([
    {
      id: "1",
      name: "JavaScript",
      category: "Technology",
      color: "bg-yellow-500",
      description: "Programming language",
      usageCount: 45,
    },
    { id: "2", name: "React", category: "Framework", color: "bg-blue-500", description: "UI library", usageCount: 32 },
    {
      id: "3",
      name: "Beginner",
      category: "Difficulty",
      color: "bg-green-500",
      description: "Entry level",
      usageCount: 28,
    },
    {
      id: "4",
      name: "Advanced",
      category: "Difficulty",
      color: "bg-red-500",
      description: "Expert level",
      usageCount: 15,
    },
    {
      id: "5",
      name: "Frontend",
      category: "Domain",
      color: "bg-purple-500",
      description: "Client-side development",
      usageCount: 38,
    },
    {
      id: "6",
      name: "Backend",
      category: "Domain",
      color: "bg-orange-500",
      description: "Server-side development",
      usageCount: 22,
    },
  ])

  const [categories, setCategories] = useState<TaxonomyCategory[]>([
    {
      id: "1",
      name: "Technology",
      description: "Programming languages and tools",
      tags: tags.filter((tag) => tag.category === "Technology"),
    },
    {
      id: "2",
      name: "Framework",
      description: "Libraries and frameworks",
      tags: tags.filter((tag) => tag.category === "Framework"),
    },
    {
      id: "3",
      name: "Difficulty",
      description: "Content difficulty levels",
      tags: tags.filter((tag) => tag.category === "Difficulty"),
    },
    {
      id: "4",
      name: "Domain",
      description: "Development domains",
      tags: tags.filter((tag) => tag.category === "Domain"),
    },
  ])

  const [contentItems, setContentItems] = useState<ContentItem[]>([
    {
      id: "1",
      title: "Introduction to React Hooks",
      type: "lesson",
      tags: ["2", "3", "5"], // React, Beginner, Frontend
      difficulty: 2,
      duration: 45,
      objectives: ["Understand useState", "Learn useEffect", "Practice custom hooks"],
    },
    {
      id: "2",
      title: "Advanced JavaScript Patterns",
      type: "article",
      tags: ["1", "4", "5"], // JavaScript, Advanced, Frontend
      difficulty: 4,
      duration: 60,
      objectives: ["Master closures", "Understand prototypes", "Apply design patterns"],
    },
  ])

  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState<string>("all")
  const [newTag, setNewTag] = useState({ name: "", category: "", description: "", color: "bg-gray-500" })
  const [isCreateTagOpen, setIsCreateTagOpen] = useState(false)

  const filteredTags = tags.filter((tag) => {
    const matchesSearch =
      tag.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      tag.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === "all" || tag.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  const handleCreateTag = () => {
    if (newTag.name && newTag.category) {
      const tag: ContentTag = {
        id: Date.now().toString(),
        name: newTag.name,
        category: newTag.category,
        color: newTag.color,
        description: newTag.description,
        usageCount: 0,
      }
      setTags([...tags, tag])
      setNewTag({ name: "", category: "", description: "", color: "bg-gray-500" })
      setIsCreateTagOpen(false)
    }
  }

  const getTagById = (tagId: string) => tags.find((tag) => tag.id === tagId)

  const getContentByTag = (tagId: string) => {
    return contentItems.filter((item) => item.tags.includes(tagId))
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Content Tagging & Taxonomy</h2>
          <p className="text-muted-foreground">Organize and categorize learning content with rich metadata</p>
        </div>
        <Dialog open={isCreateTagOpen} onOpenChange={setIsCreateTagOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Create Tag
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Create New Tag</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label htmlFor="tag-name">Tag Name</Label>
                <Input
                  id="tag-name"
                  value={newTag.name}
                  onChange={(e) => setNewTag({ ...newTag, name: e.target.value })}
                  placeholder="Enter tag name"
                />
              </div>
              <div>
                <Label htmlFor="tag-category">Category</Label>
                <Select value={newTag.category} onValueChange={(value) => setNewTag({ ...newTag, category: value })}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select category" />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map((category) => (
                      <SelectItem key={category.id} value={category.name}>
                        {category.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="tag-description">Description</Label>
                <Textarea
                  id="tag-description"
                  value={newTag.description}
                  onChange={(e) => setNewTag({ ...newTag, description: e.target.value })}
                  placeholder="Describe this tag"
                />
              </div>
              <div>
                <Label>Color</Label>
                <div className="flex gap-2 mt-2">
                  {["bg-red-500", "bg-blue-500", "bg-green-500", "bg-yellow-500", "bg-purple-500", "bg-orange-500"].map(
                    (color) => (
                      <button
                        key={color}
                        className={`w-8 h-8 rounded ${color} ${newTag.color === color ? "ring-2 ring-offset-2 ring-gray-400" : ""}`}
                        onClick={() => setNewTag({ ...newTag, color })}
                      />
                    ),
                  )}
                </div>
              </div>
              <Button onClick={handleCreateTag} className="w-full">
                Create Tag
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <Tabs defaultValue="tags" className="space-y-4">
        <TabsList>
          <TabsTrigger value="tags">Tags</TabsTrigger>
          <TabsTrigger value="taxonomy">Taxonomy</TabsTrigger>
          <TabsTrigger value="content">Tagged Content</TabsTrigger>
          <TabsTrigger value="analytics">Tag Analytics</TabsTrigger>
        </TabsList>

        <TabsContent value="tags" className="space-y-4">
          {/* Search and Filter */}
          <div className="flex gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search tags..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger className="w-48">
                <Filter className="h-4 w-4 mr-2" />
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                {categories.map((category) => (
                  <SelectItem key={category.id} value={category.name}>
                    {category.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Tags Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredTags.map((tag) => (
              <Card key={tag.id} className="hover:shadow-md transition-shadow">
                <CardContent className="p-4">
                  <div className="flex items-start justify-between mb-2">
                    <Badge className={`${tag.color} text-white`}>{tag.name}</Badge>
                    <span className="text-sm text-muted-foreground">{tag.usageCount} uses</span>
                  </div>
                  <p className="text-sm text-muted-foreground mb-2">{tag.description}</p>
                  <div className="flex items-center justify-between">
                    <Badge variant="outline">{tag.category}</Badge>
                    <Button variant="ghost" size="sm">
                      <Tag className="h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="taxonomy" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {categories.map((category) => (
              <Card key={category.id}>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <BookOpen className="h-5 w-5" />
                    {category.name}
                  </CardTitle>
                  <p className="text-sm text-muted-foreground">{category.description}</p>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {category.tags.map((tag) => (
                      <div key={tag.id} className="flex items-center justify-between p-2 rounded border">
                        <div className="flex items-center gap-2">
                          <div className={`w-3 h-3 rounded ${tag.color}`} />
                          <span className="font-medium">{tag.name}</span>
                        </div>
                        <span className="text-sm text-muted-foreground">{tag.usageCount}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="content" className="space-y-4">
          <div className="space-y-4">
            {contentItems.map((item) => (
              <Card key={item.id}>
                <CardContent className="p-4">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="font-semibold">{item.title}</h3>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground mt-1">
                        <span className="flex items-center gap-1">
                          <BookOpen className="h-4 w-4" />
                          {item.type}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="h-4 w-4" />
                          {item.duration}m
                        </span>
                        <span className="flex items-center gap-1">
                          <Star className="h-4 w-4" />
                          Level {item.difficulty}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2 mb-3">
                    {item.tags.map((tagId) => {
                      const tag = getTagById(tagId)
                      return tag ? (
                        <Badge key={tagId} className={`${tag.color} text-white`}>
                          {tag.name}
                        </Badge>
                      ) : null
                    })}
                  </div>

                  <div>
                    <h4 className="text-sm font-medium mb-2">Learning Objectives:</h4>
                    <ul className="text-sm text-muted-foreground space-y-1">
                      {item.objectives.map((objective, index) => (
                        <li key={index} className="flex items-center gap-2">
                          <Target className="h-3 w-3" />
                          {objective}
                        </li>
                      ))}
                    </ul>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="analytics" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-2">
                  <Tag className="h-5 w-5 text-blue-500" />
                  <div>
                    <p className="text-2xl font-bold">{tags.length}</p>
                    <p className="text-sm text-muted-foreground">Total Tags</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-2">
                  <BookOpen className="h-5 w-5 text-green-500" />
                  <div>
                    <p className="text-2xl font-bold">{categories.length}</p>
                    <p className="text-sm text-muted-foreground">Categories</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-2">
                  <Users className="h-5 w-5 text-purple-500" />
                  <div>
                    <p className="text-2xl font-bold">{contentItems.length}</p>
                    <p className="text-sm text-muted-foreground">Tagged Items</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-2">
                  <Zap className="h-5 w-5 text-orange-500" />
                  <div>
                    <p className="text-2xl font-bold">
                      {Math.round(tags.reduce((sum, tag) => sum + tag.usageCount, 0) / tags.length)}
                    </p>
                    <p className="text-sm text-muted-foreground">Avg Usage</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Most Used Tags */}
          <Card>
            <CardHeader>
              <CardTitle>Most Used Tags</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {tags
                  .sort((a, b) => b.usageCount - a.usageCount)
                  .slice(0, 5)
                  .map((tag) => (
                    <div key={tag.id} className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className={`w-4 h-4 rounded ${tag.color}`} />
                        <span className="font-medium">{tag.name}</span>
                        <Badge variant="outline">{tag.category}</Badge>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-24 bg-gray-200 rounded-full h-2">
                          <div
                            className={`h-2 rounded-full ${tag.color}`}
                            style={{ width: `${(tag.usageCount / Math.max(...tags.map((t) => t.usageCount))) * 100}%` }}
                          />
                        </div>
                        <span className="text-sm font-medium w-8">{tag.usageCount}</span>
                      </div>
                    </div>
                  ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
