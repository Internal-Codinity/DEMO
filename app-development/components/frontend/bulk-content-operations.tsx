"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Checkbox } from "@/components/ui/checkbox"
import { CheckSquare, Edit, Upload, Download, Copy, Archive, Tag, MoreHorizontal } from "lucide-react"

interface ContentItem {
  id: string
  title: string
  type: "course" | "lesson" | "article"
  status: "draft" | "published" | "archived"
  author: string
  createdDate: Date
  tags: string[]
  views: number
}

export default function BulkContentOperations() {
  const [contentItems, setContentItems] = useState<ContentItem[]>([
    {
      id: "1",
      title: "React Fundamentals",
      type: "course",
      status: "published",
      author: "John Doe",
      createdDate: new Date("2024-01-15"),
      tags: ["react", "javascript"],
      views: 1250,
    },
    {
      id: "2",
      title: "Advanced TypeScript",
      type: "article",
      status: "draft",
      author: "Jane Smith",
      createdDate: new Date("2024-01-16"),
      tags: ["typescript", "advanced"],
      views: 0,
    },
  ])

  const [selectedItems, setSelectedItems] = useState<string[]>([])
  const [bulkAction, setBulkAction] = useState("")
  const [newTags, setNewTags] = useState("")
  const [newAuthor, setNewAuthor] = useState("")

  const toggleSelectAll = () => {
    if (selectedItems.length === contentItems.length) {
      setSelectedItems([])
    } else {
      setSelectedItems(contentItems.map((item) => item.id))
    }
  }

  const toggleSelectItem = (itemId: string) => {
    setSelectedItems((prev) => (prev.includes(itemId) ? prev.filter((id) => id !== itemId) : [...prev, itemId]))
  }

  const executeBulkAction = () => {
    switch (bulkAction) {
      case "delete":
        setContentItems((prev) => prev.filter((item) => !selectedItems.includes(item.id)))
        break
      case "publish":
        setContentItems((prev) =>
          prev.map((item) => (selectedItems.includes(item.id) ? { ...item, status: "published" as const } : item)),
        )
        break
      case "archive":
        setContentItems((prev) =>
          prev.map((item) => (selectedItems.includes(item.id) ? { ...item, status: "archived" as const } : item)),
        )
        break
      case "addTags":
        if (newTags) {
          const tagsToAdd = newTags.split(",").map((tag) => tag.trim())
          setContentItems((prev) =>
            prev.map((item) =>
              selectedItems.includes(item.id) ? { ...item, tags: [...new Set([...item.tags, ...tagsToAdd])] } : item,
            ),
          )
        }
        break
      case "changeAuthor":
        if (newAuthor) {
          setContentItems((prev) =>
            prev.map((item) => (selectedItems.includes(item.id) ? { ...item, author: newAuthor } : item)),
          )
        }
        break
    }
    setSelectedItems([])
    setBulkAction("")
    setNewTags("")
    setNewAuthor("")
  }

  return (
    <div className="max-w-6xl mx-auto p-6 space-y-6">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <CheckSquare className="h-5 w-5" />
              Bulk Content Operations
            </CardTitle>
            <Badge variant="outline">
              {selectedItems.length} of {contentItems.length} selected
            </Badge>
          </div>
        </CardHeader>
        <CardContent>
          {/* Bulk Actions Bar */}
          {selectedItems.length > 0 && (
            <Card className="mb-4 bg-blue-50 border-blue-200">
              <CardContent className="p-4">
                <div className="flex items-center gap-4">
                  <span className="font-medium">{selectedItems.length} items selected</span>

                  <select
                    value={bulkAction}
                    onChange={(e) => setBulkAction(e.target.value)}
                    className="p-2 border rounded"
                  >
                    <option value="">Choose action...</option>
                    <option value="publish">Publish</option>
                    <option value="archive">Archive</option>
                    <option value="delete">Delete</option>
                    <option value="addTags">Add Tags</option>
                    <option value="changeAuthor">Change Author</option>
                    <option value="export">Export</option>
                  </select>

                  {bulkAction === "addTags" && (
                    <Input
                      placeholder="Enter tags (comma-separated)"
                      value={newTags}
                      onChange={(e) => setNewTags(e.target.value)}
                      className="w-64"
                    />
                  )}

                  {bulkAction === "changeAuthor" && (
                    <Input
                      placeholder="New author name"
                      value={newAuthor}
                      onChange={(e) => setNewAuthor(e.target.value)}
                      className="w-48"
                    />
                  )}

                  <Button onClick={executeBulkAction} disabled={!bulkAction}>
                    Execute
                  </Button>

                  <Button variant="outline" onClick={() => setSelectedItems([])}>
                    Clear Selection
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Content Table */}
          <div className="border rounded-lg overflow-hidden">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="p-3 text-left">
                    <Checkbox
                      checked={selectedItems.length === contentItems.length}
                      onCheckedChange={toggleSelectAll}
                    />
                  </th>
                  <th className="p-3 text-left">Title</th>
                  <th className="p-3 text-left">Type</th>
                  <th className="p-3 text-left">Status</th>
                  <th className="p-3 text-left">Author</th>
                  <th className="p-3 text-left">Created</th>
                  <th className="p-3 text-left">Views</th>
                  <th className="p-3 text-left">Tags</th>
                  <th className="p-3 text-left">Actions</th>
                </tr>
              </thead>
              <tbody>
                {contentItems.map((item) => (
                  <tr key={item.id} className="border-t hover:bg-gray-50">
                    <td className="p-3">
                      <Checkbox
                        checked={selectedItems.includes(item.id)}
                        onCheckedChange={() => toggleSelectItem(item.id)}
                      />
                    </td>
                    <td className="p-3 font-medium">{item.title}</td>
                    <td className="p-3">
                      <Badge variant="outline">{item.type}</Badge>
                    </td>
                    <td className="p-3">
                      <Badge
                        className={
                          item.status === "published"
                            ? "bg-green-100 text-green-800"
                            : item.status === "draft"
                              ? "bg-yellow-100 text-yellow-800"
                              : "bg-gray-100 text-gray-800"
                        }
                      >
                        {item.status}
                      </Badge>
                    </td>
                    <td className="p-3">{item.author}</td>
                    <td className="p-3">{item.createdDate.toLocaleDateString()}</td>
                    <td className="p-3">{item.views.toLocaleString()}</td>
                    <td className="p-3">
                      <div className="flex gap-1 flex-wrap">
                        {item.tags.map((tag) => (
                          <Badge key={tag} variant="secondary" className="text-xs">
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    </td>
                    <td className="p-3">
                      <div className="flex gap-1">
                        <Button size="sm" variant="ghost">
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button size="sm" variant="ghost">
                          <Copy className="h-4 w-4" />
                        </Button>
                        <Button size="sm" variant="ghost">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Quick Actions */}
          <div className="flex gap-2 mt-4">
            <Button variant="outline" size="sm">
              <Upload className="h-4 w-4 mr-2" />
              Import Content
            </Button>
            <Button variant="outline" size="sm">
              <Download className="h-4 w-4 mr-2" />
              Export Selected
            </Button>
            <Button variant="outline" size="sm">
              <Archive className="h-4 w-4 mr-2" />
              Bulk Archive
            </Button>
            <Button variant="outline" size="sm">
              <Tag className="h-4 w-4 mr-2" />
              Manage Tags
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
