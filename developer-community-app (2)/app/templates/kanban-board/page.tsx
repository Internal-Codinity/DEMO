"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Label as UILable } from "@/components/ui/label"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Plus,
  MoreHorizontal,
  Calendar,
  Tag,
  LucideUser,
  Clock,
  AlertCircle,
  Trash2,
  Edit,
  Copy,
  ArrowUpRight,
  X,
  Paperclip,
  MessageSquare,
  CheckSquare,
  Search,
  Filter,
} from "lucide-react"
import { Progress } from "@/components/ui/progress"

interface Card {
  id: string
  title: string
  description?: string
  labels: LabelType[]
  dueDate?: string
  assignees: UserType[]
  attachments: number
  comments: number
  checklist?: {
    total: number
    completed: number
  }
  priority: "low" | "medium" | "high" | "urgent"
}

interface Column {
  id: string
  title: string
  cards: Card[]
}

interface Board {
  id: string
  title: string
  columns: Column[]
}

interface UserType {
  id: string
  name: string
  avatar: string
}

interface LabelType {
  id: string
  name: string
  color: string
}

// Mock data
const mockUsers: UserType[] = [
  {
    id: "user1",
    name: "Alice Chen",
    avatar: "/placeholder.svg?height=40&width=40",
  },
  {
    id: "user2",
    name: "Bob Smith",
    avatar: "/placeholder.svg?height=40&width=40",
  },
  {
    id: "user3",
    name: "Charlie Davis",
    avatar: "/placeholder.svg?height=40&width=40",
  },
  {
    id: "user4",
    name: "Diana Lee",
    avatar: "/placeholder.svg?height=40&width=40",
  },
]

const mockLabels: LabelType[] = [
  {
    id: "label1",
    name: "Bug",
    color: "#F87171", // red
  },
  {
    id: "label2",
    name: "Feature",
    color: "#60A5FA", // blue
  },
  {
    id: "label3",
    name: "Documentation",
    color: "#34D399", // green
  },
  {
    id: "label4",
    name: "Design",
    color: "#A78BFA", // purple
  },
  {
    id: "label5",
    name: "Research",
    color: "#FBBF24", // yellow
  },
]

const mockBoard: Board = {
  id: "board1",
  title: "Project Development",
  columns: [
    {
      id: "column1",
      title: "To Do",
      cards: [
        {
          id: "card1",
          title: "Research user authentication options",
          description: "Compare OAuth providers and evaluate security implications",
          labels: [mockLabels[4]],
          dueDate: "2023-12-15",
          assignees: [mockUsers[0]],
          attachments: 2,
          comments: 3,
          checklist: {
            total: 5,
            completed: 2,
          },
          priority: "medium",
        },
        {
          id: "card2",
          title: "Design landing page mockups",
          labels: [mockLabels[3]],
          assignees: [mockUsers[2], mockUsers[3]],
          attachments: 1,
          comments: 0,
          priority: "high",
        },
        {
          id: "card3",
          title: "Set up CI/CD pipeline",
          labels: [mockLabels[1]],
          dueDate: "2023-12-20",
          assignees: [mockUsers[1]],
          attachments: 0,
          comments: 2,
          priority: "low",
        },
      ],
    },
    {
      id: "column2",
      title: "In Progress",
      cards: [
        {
          id: "card4",
          title: "Implement user authentication",
          description: "Integrate OAuth with Google and GitHub",
          labels: [mockLabels[1]],
          dueDate: "2023-12-10",
          assignees: [mockUsers[0], mockUsers[1]],
          attachments: 1,
          comments: 5,
          checklist: {
            total: 4,
            completed: 2,
          },
          priority: "high",
        },
        {
          id: "card5",
          title: "Fix navigation bug on mobile",
          labels: [mockLabels[0]],
          assignees: [mockUsers[2]],
          attachments: 0,
          comments: 3,
          priority: "urgent",
        },
      ],
    },
    {
      id: "column3",
      title: "Review",
      cards: [
        {
          id: "card6",
          title: "Review API documentation",
          description: "Ensure all endpoints are properly documented",
          labels: [mockLabels[2]],
          assignees: [mockUsers[3]],
          attachments: 3,
          comments: 2,
          priority: "medium",
        },
      ],
    },
    {
      id: "column4",
      title: "Done",
      cards: [
        {
          id: "card7",
          title: "Set up project repository",
          labels: [mockLabels[1]],
          assignees: [mockUsers[1]],
          attachments: 0,
          comments: 0,
          priority: "low",
        },
        {
          id: "card8",
          title: "Create initial wireframes",
          labels: [mockLabels[3]],
          assignees: [mockUsers[2], mockUsers[3]],
          attachments: 5,
          comments: 4,
          priority: "medium",
        },
      ],
    },
  ],
}

export default function KanbanBoardTemplate() {
  const [board, setBoard] = useState<Board>(mockBoard)
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCard, setSelectedCard] = useState<Card | null>(null)
  const [selectedColumn, setSelectedColumn] = useState<Column | null>(null)
  const [isAddingCard, setIsAddingCard] = useState(false)
  const [isAddingColumn, setIsAddingColumn] = useState(false)
  const [newCardTitle, setNewCardTitle] = useState("")
  const [newColumnTitle, setNewColumnTitle] = useState("")
  const [draggedCard, setDraggedCard] = useState<Card | null>(null)
  const [dragOverColumn, setDragOverColumn] = useState<string | null>(null)

  // Filter cards based on search term
  const filteredBoard = {
    ...board,
    columns: board.columns.map((column) => ({
      ...column,
      cards: column.cards.filter((card) => card.title.toLowerCase().includes(searchTerm.toLowerCase())),
    })),
  }

  const handleAddCard = (columnId: string) => {
    if (!newCardTitle.trim()) return

    const newCard: Card = {
      id: `card${Date.now()}`,
      title: newCardTitle,
      labels: [],
      assignees: [],
      attachments: 0,
      comments: 0,
      priority: "medium",
    }

    setBoard({
      ...board,
      columns: board.columns.map((column) =>
        column.id === columnId
          ? {
              ...column,
              cards: [...column.cards, newCard],
            }
          : column,
      ),
    })

    setNewCardTitle("")
    setIsAddingCard(false)
  }

  const handleAddColumn = () => {
    if (!newColumnTitle.trim()) return

    const newColumn: Column = {
      id: `column${Date.now()}`,
      title: newColumnTitle,
      cards: [],
    }

    setBoard({
      ...board,
      columns: [...board.columns, newColumn],
    })

    setNewColumnTitle("")
    setIsAddingColumn(false)
  }

  const handleDeleteCard = (cardId: string) => {
    setBoard({
      ...board,
      columns: board.columns.map((column) => ({
        ...column,
        cards: column.cards.filter((card) => card.id !== cardId),
      })),
    })
    setSelectedCard(null)
  }

  const handleDeleteColumn = (columnId: string) => {
    setBoard({
      ...board,
      columns: board.columns.filter((column) => column.id !== columnId),
    })
    setSelectedColumn(null)
  }

  const handleDragStart = (card: Card) => {
    setDraggedCard(card)
  }

  const handleDragOver = (e: React.DragEvent, columnId: string) => {
    e.preventDefault()
    setDragOverColumn(columnId)
  }

  const handleDrop = (e: React.DragEvent, columnId: string) => {
    e.preventDefault()
    if (!draggedCard) return

    // Remove card from its original column
    const updatedColumns = board.columns.map((column) => ({
      ...column,
      cards: column.cards.filter((card) => card.id !== draggedCard.id),
    }))

    // Add card to the new column
    const updatedColumnsWithCard = updatedColumns.map((column) =>
      column.id === columnId
        ? {
            ...column,
            cards: [...column.cards, draggedCard],
          }
        : column,
    )

    setBoard({
      ...board,
      columns: updatedColumnsWithCard,
    })

    setDraggedCard(null)
    setDragOverColumn(null)
  }

  const handleDragEnd = () => {
    setDraggedCard(null)
    setDragOverColumn(null)
  }

  const getPriorityColor = (priority: Card["priority"]) => {
    switch (priority) {
      case "urgent":
        return "bg-red-500"
      case "high":
        return "bg-orange-500"
      case "medium":
        return "bg-blue-500"
      case "low":
        return "bg-green-500"
      default:
        return "bg-blue-500"
    }
  }

  const getPriorityIcon = (priority: Card["priority"]) => {
    switch (priority) {
      case "urgent":
        return <AlertCircle className="h-4 w-4 text-red-500" />
      case "high":
        return <AlertCircle className="h-4 w-4 text-orange-500" />
      case "medium":
        return <Clock className="h-4 w-4 text-blue-500" />
      case "low":
        return <Clock className="h-4 w-4 text-green-500" />
      default:
        return null
    }
  }

  const formatDate = (dateString?: string) => {
    if (!dateString) return ""
    const date = new Date(dateString)
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
    })
  }

  const isDatePast = (dateString?: string) => {
    if (!dateString) return false
    const date = new Date(dateString)
    const today = new Date()
    return date < today
  }

  return (
    <div className="container py-6">
      <div className="mx-auto max-w-7xl">
        <h1 className="text-3xl font-bold mb-6">Kanban Board Template</h1>
        <p className="text-muted-foreground mb-6">
          A flexible kanban board for visual project management with drag-and-drop functionality.
        </p>

        <div className="mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <h2 className="text-2xl font-bold">{board.title}</h2>
            <Button variant="outline" size="sm">
              <Calendar className="h-4 w-4 mr-2" />
              Timeline
            </Button>
            <Button variant="outline" size="sm">
              <CheckSquare className="h-4 w-4 mr-2" />
              Backlog
            </Button>
          </div>

          <div className="flex items-center gap-2">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search cards"
                className="pl-9 w-[200px]"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <Button variant="outline" size="icon">
              <Filter className="h-4 w-4" />
            </Button>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" size="icon">
                  <MoreHorizontal className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem>Board settings</DropdownMenuItem>
                <DropdownMenuItem>Automation</DropdownMenuItem>
                <DropdownMenuItem>Change background</DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem>Archive board</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>

        <div className="flex items-center gap-2 mb-4">
          <Avatar className="h-8 w-8">
            <AvatarImage src="/placeholder.svg?height=32&width=32" />
            <AvatarFallback>YO</AvatarFallback>
          </Avatar>
          <div className="flex -space-x-2">
            {mockUsers.map((user) => (
              <Avatar key={user.id} className="h-8 w-8 border-2 border-background">
                <AvatarImage src={user.avatar || "/placeholder.svg"} />
                <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
              </Avatar>
            ))}
          </div>
          <Button variant="outline" size="sm" className="rounded-full h-8 w-8 p-0">
            <Plus className="h-4 w-4" />
          </Button>
          <span className="text-sm text-muted-foreground ml-2">{mockUsers.length} members in this board</span>
        </div>

        <div className="overflow-x-auto pb-4">
          <div className="flex gap-4 min-w-max">
            {filteredBoard.columns.map((column) => (
              <div
                key={column.id}
                className={`w-80 flex-shrink-0 flex flex-col rounded-lg ${
                  dragOverColumn === column.id ? "bg-muted/60" : "bg-muted/30"
                }`}
                onDragOver={(e) => handleDragOver(e, column.id)}
                onDrop={(e) => handleDrop(e, column.id)}
              >
                <div className="p-3 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <h3 className="font-medium">{column.title}</h3>
                    <Badge variant="outline" className="rounded-full">
                      {column.cards.length}
                    </Badge>
                  </div>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon" className="h-8 w-8">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem onClick={() => setSelectedColumn(column)}>
                        <Edit className="h-4 w-4 mr-2" />
                        Edit
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        <ArrowUpRight className="h-4 w-4 mr-2" />
                        Move all cards
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        <Copy className="h-4 w-4 mr-2" />
                        Duplicate
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem onClick={() => handleDeleteColumn(column.id)} className="text-destructive">
                        <Trash2 className="h-4 w-4 mr-2" />
                        Delete
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>

                <ScrollArea className="flex-1 p-2">
                  <div className="space-y-2">
                    {column.cards.map((card) => (
                      <div
                        key={card.id}
                        className="bg-background rounded-lg shadow-sm border p-3 cursor-pointer"
                        onClick={() => setSelectedCard(card)}
                        draggable
                        onDragStart={() => handleDragStart(card)}
                        onDragEnd={handleDragEnd}
                      >
                        {card.labels.length > 0 && (
                          <div className="flex flex-wrap gap-1 mb-2">
                            {card.labels.map((label) => (
                              <div
                                key={label.id}
                                className="h-2 w-12 rounded-full"
                                style={{ backgroundColor: label.color }}
                              ></div>
                            ))}
                          </div>
                        )}
                        <h4 className="font-medium mb-2">{card.title}</h4>
                        {card.checklist && (
                          <div className="mb-2">
                            <div className="flex items-center justify-between text-xs text-muted-foreground mb-1">
                              <div className="flex items-center gap-1">
                                <CheckSquare className="h-3 w-3" />
                                <span>
                                  {card.checklist.completed}/{card.checklist.total}
                                </span>
                              </div>
                              <span>{Math.round((card.checklist.completed / card.checklist.total) * 100)}%</span>
                            </div>
                            <Progress value={(card.checklist.completed / card.checklist.total) * 100} className="h-1" />
                          </div>
                        )}
                        <div className="flex items-center justify-between mt-3">
                          <div className="flex items-center gap-2">
                            {card.dueDate && (
                              <Badge
                                variant="outline"
                                className={`text-xs ${
                                  isDatePast(card.dueDate)
                                    ? "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300"
                                    : ""
                                }`}
                              >
                                <Calendar className="h-3 w-3 mr-1" />
                                {formatDate(card.dueDate)}
                              </Badge>
                            )}
                            <div className={`h-2 w-2 rounded-full ${getPriorityColor(card.priority)}`}></div>
                          </div>
                          <div className="flex items-center gap-2">
                            {card.attachments > 0 && (
                              <div className="flex items-center text-muted-foreground">
                                <Paperclip className="h-3 w-3 mr-1" />
                                <span className="text-xs">{card.attachments}</span>
                              </div>
                            )}
                            {card.comments > 0 && (
                              <div className="flex items-center text-muted-foreground">
                                <MessageSquare className="h-3 w-3 mr-1" />
                                <span className="text-xs">{card.comments}</span>
                              </div>
                            )}
                            {card.assignees.length > 0 && (
                              <div className="flex -space-x-2">
                                {card.assignees.map((assignee, index) => (
                                  <Avatar key={assignee.id} className="h-6 w-6 border-2 border-background">
                                    <AvatarImage src={assignee.avatar || "/placeholder.svg"} />
                                    <AvatarFallback>{assignee.name.charAt(0)}</AvatarFallback>
                                  </Avatar>
                                ))}
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </ScrollArea>

                <div className="p-2">
                  {isAddingCard && selectedColumn?.id === column.id ? (
                    <div className="bg-background rounded-lg shadow-sm border p-3">
                      <Textarea
                        placeholder="Enter card title..."
                        className="min-h-[60px] resize-none mb-2"
                        value={newCardTitle}
                        onChange={(e) => setNewCardTitle(e.target.value)}
                        autoFocus
                      />
                      <div className="flex justify-end gap-2">
                        <Button variant="ghost" size="sm" onClick={() => setIsAddingCard(false)}>
                          <X className="h-4 w-4 mr-1" />
                          Cancel
                        </Button>
                        <Button size="sm" onClick={() => handleAddCard(column.id)} disabled={!newCardTitle.trim()}>
                          <Plus className="h-4 w-4 mr-1" />
                          Add
                        </Button>
                      </div>
                    </div>
                  ) : (
                    <Button
                      variant="ghost"
                      className="w-full justify-start text-muted-foreground"
                      onClick={() => {
                        setIsAddingCard(true)
                        setSelectedColumn(column)
                      }}
                    >
                      <Plus className="h-4 w-4 mr-2" />
                      Add a card
                    </Button>
                  )}
                </div>
              </div>
            ))}

            {/* Add new column */}
            <div className="w-80 flex-shrink-0">
              {isAddingColumn ? (
                <div className="bg-muted/30 rounded-lg p-3">
                  <Input
                    placeholder="Enter column title..."
                    value={newColumnTitle}
                    onChange={(e) => setNewColumnTitle(e.target.value)}
                    className="mb-2"
                    autoFocus
                  />
                  <div className="flex justify-end gap-2">
                    <Button variant="ghost" size="sm" onClick={() => setIsAddingColumn(false)}>
                      <X className="h-4 w-4 mr-1" />
                      Cancel
                    </Button>
                    <Button size="sm" onClick={handleAddColumn} disabled={!newColumnTitle.trim()}>
                      <Plus className="h-4 w-4 mr-1" />
                      Add
                    </Button>
                  </div>
                </div>
              ) : (
                <Button variant="outline" className="w-full h-12 border-dashed" onClick={() => setIsAddingColumn(true)}>
                  <Plus className="h-4 w-4 mr-2" />
                  Add Column
                </Button>
              )}
            </div>
          </div>
        </div>

        {/* Card detail dialog */}
        <Dialog open={!!selectedCard} onOpenChange={(open) => !open && setSelectedCard(null)}>
          <DialogContent className="max-w-3xl max-h-[90vh] overflow-hidden flex flex-col">
            <DialogHeader>
              <div className="flex items-center justify-between">
                <DialogTitle className="text-xl">{selectedCard?.title}</DialogTitle>
                <div className="flex items-center gap-2">
                  <Button variant="ghost" size="icon">
                    <Edit className="h-4 w-4" />
                  </Button>
                </div>
              </div>
              <DialogDescription>
                <div className="flex items-center gap-2">
                  {selectedCard?.labels.map((label) => (
                    <Badge
                      key={label.id}
                      variant="outline"
                      className="rounded-full"
                      style={{
                        backgroundColor: `${label.color}20`,
                        color: label.color,
                        borderColor: `${label.color}40`,
                      }}
                    >
                      {label.name}
                    </Badge>
                  ))}
                </div>
              </DialogDescription>
            </DialogHeader>

            <div className="flex flex-1 overflow-hidden gap-4">
              <div className="flex-1 overflow-y-auto pr-4">
                <div className="space-y-6">
                  <div>
                    <h3 className="text-sm font-medium mb-2">Description</h3>
                    {selectedCard?.description ? (
                      <div className="prose prose-sm max-w-none">
                        <p>{selectedCard.description}</p>
                      </div>
                    ) : (
                      <Button variant="outline" className="w-full justify-start">
                        <Plus className="h-4 w-4 mr-2" />
                        Add a description
                      </Button>
                    )}
                  </div>

                  {selectedCard?.checklist && (
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="text-sm font-medium">Checklist</h3>
                        <span className="text-sm text-muted-foreground">
                          {selectedCard.checklist.completed}/{selectedCard.checklist.total}
                        </span>
                      </div>
                      <Progress
                        value={(selectedCard.checklist.completed / selectedCard.checklist.total) * 100}
                        className="h-2 mb-4"
                      />
                      <div className="space-y-2">
                        {/* Mock checklist items */}
                        <div className="flex items-start gap-2">
                          <Checkbox id="item1" checked />
                          <UILable htmlFor="item1" className="text-sm line-through text-muted-foreground">
                            Research authentication providers
                          </UILable>
                        </div>
                        <div className="flex items-start gap-2">
                          <Checkbox id="item2" checked />
                          <UILable htmlFor="item2" className="text-sm line-through text-muted-foreground">
                            Compare pricing models
                          </UILable>
                        </div>
                        <div className="flex items-start gap-2">
                          <Checkbox id="item3" />
                          <UILable htmlFor="item3" className="text-sm">
                            Evaluate security features
                          </UILable>
                        </div>
                        <div className="flex items-start gap-2">
                          <Checkbox id="item4" />
                          <UILable htmlFor="item4" className="text-sm">
                            Test integration with our stack
                          </UILable>
                        </div>
                        <div className="flex items-start gap-2">
                          <Checkbox id="item5" />
                          <UILable htmlFor="item5" className="text-sm">
                            Prepare recommendation document
                          </UILable>
                        </div>
                      </div>
                      <Button variant="ghost" size="sm" className="mt-2">
                        <Plus className="h-4 w-4 mr-2" />
                        Add item
                      </Button>
                    </div>
                  )}

                  <div>
                    <h3 className="text-sm font-medium mb-2">Attachments</h3>
                    {selectedCard?.attachments ? (
                      <div className="space-y-2">
                        <div className="flex items-center justify-between border rounded-lg p-3">
                          <div className="flex items-center gap-3">
                            <div className="bg-muted h-10 w-10 rounded flex items-center justify-center">
                              <Paperclip className="h-5 w-5 text-muted-foreground" />
                            </div>
                            <div>
                              <p className="text-sm font-medium">research-notes.pdf</p>
                              <p className="text-xs text-muted-foreground">Added Nov 15 • 2.4 MB</p>
                            </div>
                          </div>
                          <Button variant="ghost" size="sm">
                            Download
                          </Button>
                        </div>
                        <div className="flex items-center justify-between border rounded-lg p-3">
                          <div className="flex items-center gap-3">
                            <div className="bg-muted h-10 w-10 rounded flex items-center justify-center">
                              <Paperclip className="h-5 w-5 text-muted-foreground" />
                            </div>
                            <div>
                              <p className="text-sm font-medium">authentication-comparison.xlsx</p>
                              <p className="text-xs text-muted-foreground">Added Nov 16 • 1.8 MB</p>
                            </div>
                          </div>
                          <Button variant="ghost" size="sm">
                            Download
                          </Button>
                        </div>
                      </div>
                    ) : (
                      <Button variant="outline" className="w-full justify-start">
                        <Plus className="h-4 w-4 mr-2" />
                        Add an attachment
                      </Button>
                    )}
                  </div>

                  <div>
                    <h3 className="text-sm font-medium mb-2">Activity</h3>
                    <div className="space-y-4">
                      <div className="flex gap-3">
                        <Avatar className="h-8 w-8">
                          <AvatarImage src={mockUsers[0].avatar || "/placeholder.svg"} />
                          <AvatarFallback>{mockUsers[0].name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="text-sm">
                            <span className="font-medium">{mockUsers[0].name}</span> added this card to{" "}
                            <span className="font-medium">To Do</span>
                          </p>
                          <p className="text-xs text-muted-foreground">Nov 15, 2023</p>
                        </div>
                      </div>
                      <div className="flex gap-3">
                        <Avatar className="h-8 w-8">
                          <AvatarImage src={mockUsers[1].avatar || "/placeholder.svg"} />
                          <AvatarFallback>{mockUsers[1].name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="text-sm">
                            <span className="font-medium">{mockUsers[1].name}</span> added the Research label
                          </p>
                          <p className="text-xs text-muted-foreground">Nov 15, 2023</p>
                        </div>
                      </div>
                      <div className="flex gap-3">
                        <Avatar className="h-8 w-8">
                          <AvatarImage src={mockUsers[0].avatar || "/placeholder.svg"} />
                          <AvatarFallback>{mockUsers[0].name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="text-sm">
                            <span className="font-medium">{mockUsers[0].name}</span> added a checklist
                          </p>
                          <p className="text-xs text-muted-foreground">Nov 16, 2023</p>
                        </div>
                      </div>
                    </div>
                    <div className="mt-4 flex gap-3">
                      <Avatar className="h-8 w-8">
                        <AvatarImage src="/placeholder.svg?height=32&width=32" />
                        <AvatarFallback>YO</AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <Textarea placeholder="Write a comment..." className="min-h-[80px] resize-none" />
                        <Button className="mt-2">Save</Button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="w-64 border-l pl-4 space-y-6">
                <div>
                  <h3 className="text-sm font-medium mb-2">Add to card</h3>
                  <div className="space-y-2">
                    <Button variant="outline" className="w-full justify-start">
                      <LucideUser className="h-4 w-4 mr-2" />
                      Members
                    </Button>
                    <Button variant="outline" className="w-full justify-start">
                      <Tag className="h-4 w-4 mr-2" />
                      Labels
                    </Button>
                    <Button variant="outline" className="w-full justify-start">
                      <CheckSquare className="h-4 w-4 mr-2" />
                      Checklist
                    </Button>
                    <Button variant="outline" className="w-full justify-start">
                      <Calendar className="h-4 w-4 mr-2" />
                      Dates
                    </Button>
                    <Button variant="outline" className="w-full justify-start">
                      <Paperclip className="h-4 w-4 mr-2" />
                      Attachment
                    </Button>
                  </div>
                </div>

                <div>
                  <h3 className="text-sm font-medium mb-2">Actions</h3>
                  <div className="space-y-2">
                    <Button variant="outline" className="w-full justify-start">
                      <ArrowUpRight className="h-4 w-4 mr-2" />
                      Move
                    </Button>
                    <Button variant="outline" className="w-full justify-start">
                      <Copy className="h-4 w-4 mr-2" />
                      Copy
                    </Button>
                    <Button
                      variant="outline"
                      className="w-full justify-start text-destructive hover:text-destructive"
                      onClick={() => selectedCard && handleDeleteCard(selectedCard.id)}
                    >
                      <Trash2 className="h-4 w-4 mr-2" />
                      Delete
                    </Button>
                  </div>
                </div>

                <div>
                  <h3 className="text-sm font-medium mb-2">Priority</h3>
                  <Select defaultValue={selectedCard?.priority}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="urgent" className="flex items-center">
                        <div className="flex items-center">
                          <AlertCircle className="h-4 w-4 text-red-500 mr-2" />
                          Urgent
                        </div>
                      </SelectItem>
                      <SelectItem value="high">
                        <div className="flex items-center">
                          <AlertCircle className="h-4 w-4 text-orange-500 mr-2" />
                          High
                        </div>
                      </SelectItem>
                      <SelectItem value="medium">
                        <div className="flex items-center">
                          <Clock className="h-4 w-4 text-blue-500 mr-2" />
                          Medium
                        </div>
                      </SelectItem>
                      <SelectItem value="low">
                        <div className="flex items-center">
                          <Clock className="h-4 w-4 text-green-500 mr-2" />
                          Low
                        </div>
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <h3 className="text-sm font-medium mb-2">Assignees</h3>
                  {selectedCard?.assignees.length === 0 ? (
                    <p className="text-sm text-muted-foreground">No assignees</p>
                  ) : (
                    <div className="space-y-2">
                      {selectedCard?.assignees.map((assignee) => (
                        <div key={assignee.id} className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <Avatar className="h-6 w-6">
                              <AvatarImage src={assignee.avatar || "/placeholder.svg"} />
                              <AvatarFallback>{assignee.name.charAt(0)}</AvatarFallback>
                            </Avatar>
                            <span className="text-sm">{assignee.name}</span>
                          </div>
                          <Button variant="ghost" size="sm" className="h-6 w-6 p-0">
                            <X className="h-3 w-3" />
                          </Button>
                        </div>
                      ))}
                    </div>
                  )}
                  <Button variant="ghost" size="sm" className="mt-2">
                    <Plus className="h-3 w-3 mr-1" />
                    Add assignees
                  </Button>
                </div>

                <div>
                  <h3 className="text-sm font-medium mb-2">Due Date</h3>
                  {selectedCard?.dueDate ? (
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Calendar className="h-4 w-4" />
                        <span className="text-sm">{formatDate(selectedCard.dueDate)}</span>
                      </div>
                      <Button variant="ghost" size="sm" className="h-6 w-6 p-0">
                        <X className="h-3 w-3" />
                      </Button>
                    </div>
                  ) : (
                    <Button variant="ghost" size="sm">
                      <Plus className="h-3 w-3 mr-1" />
                      Add due date
                    </Button>
                  )}
                </div>
              </div>
            </div>
          </DialogContent>
        </Dialog>

        <div className="mt-8 space-y-4">
          <h2 className="text-2xl font-bold">Features</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <div className="border rounded-lg p-4">
              <h3 className="font-medium mb-2">Drag & Drop</h3>
              <p className="text-sm text-muted-foreground">
                Move cards between columns with intuitive drag and drop functionality.
              </p>
            </div>
            <div className="border rounded-lg p-4">
              <h3 className="font-medium mb-2">Card Details</h3>
              <p className="text-sm text-muted-foreground">
                View and edit detailed information for each card, including descriptions, attachments, and comments.
              </p>
            </div>
            <div className="border rounded-lg p-4">
              <h3 className="font-medium mb-2">Checklists</h3>
              <p className="text-sm text-muted-foreground">
                Break down tasks into smaller steps with interactive checklists and progress tracking.
              </p>
            </div>
            <div className="border rounded-lg p-4">
              <h3 className="font-medium mb-2">Labels & Categorization</h3>
              <p className="text-sm text-muted-foreground">
                Organize cards with color-coded labels and priority levels for better visual management.
              </p>
            </div>
            <div className="border rounded-lg p-4">
              <h3 className="font-medium mb-2">Due Dates</h3>
              <p className="text-sm text-muted-foreground">
                Set and track deadlines with visual indicators for overdue items.
              </p>
            </div>
            <div className="border rounded-lg p-4">
              <h3 className="font-medium mb-2">Assignees</h3>
              <p className="text-sm text-muted-foreground">
                Assign team members to cards and track ownership of tasks.
              </p>
            </div>
            <div className="border rounded-lg p-4">
              <h3 className="font-medium mb-2">Attachments</h3>
              <p className="text-sm text-muted-foreground">
                Add files and documents to cards for easy reference and collaboration.
              </p>
            </div>
            <div className="border rounded-lg p-4">
              <h3 className="font-medium mb-2">Comments & Activity</h3>
              <p className="text-sm text-muted-foreground">
                Discuss tasks and track changes with comments and activity logs.
              </p>
            </div>
            <div className="border rounded-lg p-4">
              <h3 className="font-medium mb-2">Search & Filtering</h3>
              <p className="text-sm text-muted-foreground">
                Quickly find cards with powerful search and filtering options.
              </p>
            </div>
            <div className="border rounded-lg p-4">
              <h3 className="font-medium mb-2">Custom Columns</h3>
              <p className="text-sm text-muted-foreground">
                Create, edit, and delete columns to match your workflow needs.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
