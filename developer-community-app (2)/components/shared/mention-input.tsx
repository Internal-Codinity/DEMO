"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { X, AtSign } from "lucide-react"
import { cn } from "@/lib/utils"

interface User {
  id: string
  name: string
  username: string
  avatar?: string
  role?: string
}

interface MentionInputProps {
  value: string
  onChange: (value: string) => void
  onMentionSelect?: (user: User) => void
  placeholder?: string
  users?: User[]
  className?: string
  disabled?: boolean
}

const mockUsers: User[] = [
  {
    id: "1",
    name: "Alice Chen",
    username: "alice",
    avatar: "/placeholder.svg?height=32&width=32",
    role: "Admin",
  },
  {
    id: "2",
    name: "Bob Smith",
    username: "bob",
    avatar: "/placeholder.svg?height=32&width=32",
    role: "Moderator",
  },
  {
    id: "3",
    name: "Charlie Davis",
    username: "charlie",
    avatar: "/placeholder.svg?height=32&width=32",
    role: "Member",
  },
  {
    id: "4",
    name: "Diana Lee",
    username: "diana",
    avatar: "/placeholder.svg?height=32&width=32",
    role: "Member",
  },
  {
    id: "5",
    name: "Ethan Wilson",
    username: "ethan",
    avatar: "/placeholder.svg?height=32&width=32",
    role: "Member",
  },
]

export function MentionInput({
  value,
  onChange,
  onMentionSelect,
  placeholder = "Type @ to mention someone...",
  users = mockUsers,
  className,
  disabled = false,
}: MentionInputProps) {
  const [showSuggestions, setShowSuggestions] = useState(false)
  const [filteredUsers, setFilteredUsers] = useState<User[]>([])
  const [selectedIndex, setSelectedIndex] = useState(0)
  const [mentionQuery, setMentionQuery] = useState("")
  const [cursorPosition, setCursorPosition] = useState(0)
  const [mentions, setMentions] = useState<User[]>([])

  const inputRef = useRef<HTMLInputElement>(null)
  const suggestionsRef = useRef<HTMLDivElement>(null)

  // Extract mentions from text
  useEffect(() => {
    const mentionRegex = /@(\w+)/g
    const foundMentions: User[] = []
    let match

    while ((match = mentionRegex.exec(value)) !== null) {
      const username = match[1]
      const user = users.find((u) => u.username === username)
      if (user && !foundMentions.find((m) => m.id === user.id)) {
        foundMentions.push(user)
      }
    }

    setMentions(foundMentions)
  }, [value, users])

  // Handle input changes
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value
    const cursorPos = e.target.selectionStart || 0

    onChange(newValue)
    setCursorPosition(cursorPos)

    // Check if we're typing a mention
    const textBeforeCursor = newValue.substring(0, cursorPos)
    const mentionMatch = textBeforeCursor.match(/@(\w*)$/)

    if (mentionMatch) {
      const query = mentionMatch[1].toLowerCase()
      setMentionQuery(query)

      const filtered = users.filter(
        (user) => user.name.toLowerCase().includes(query) || user.username.toLowerCase().includes(query),
      )

      setFilteredUsers(filtered)
      setShowSuggestions(true)
      setSelectedIndex(0)
    } else {
      setShowSuggestions(false)
      setMentionQuery("")
    }
  }

  // Handle mention selection
  const selectMention = (user: User) => {
    const textBeforeCursor = value.substring(0, cursorPosition)
    const textAfterCursor = value.substring(cursorPosition)

    // Find the @ symbol position
    const atIndex = textBeforeCursor.lastIndexOf("@")

    if (atIndex !== -1) {
      const newValue = value.substring(0, atIndex) + `@${user.username} ` + textAfterCursor

      onChange(newValue)
      setShowSuggestions(false)
      setMentionQuery("")

      if (onMentionSelect) {
        onMentionSelect(user)
      }

      // Focus back to input
      setTimeout(() => {
        if (inputRef.current) {
          const newCursorPos = atIndex + user.username.length + 2
          inputRef.current.setSelectionRange(newCursorPos, newCursorPos)
          inputRef.current.focus()
        }
      }, 0)
    }
  }

  // Handle keyboard navigation
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (!showSuggestions) return

    switch (e.key) {
      case "ArrowDown":
        e.preventDefault()
        setSelectedIndex((prev) => (prev < filteredUsers.length - 1 ? prev + 1 : 0))
        break
      case "ArrowUp":
        e.preventDefault()
        setSelectedIndex((prev) => (prev > 0 ? prev - 1 : filteredUsers.length - 1))
        break
      case "Enter":
      case "Tab":
        e.preventDefault()
        if (filteredUsers[selectedIndex]) {
          selectMention(filteredUsers[selectedIndex])
        }
        break
      case "Escape":
        setShowSuggestions(false)
        break
    }
  }

  // Remove mention
  const removeMention = (userId: string) => {
    const userToRemove = mentions.find((m) => m.id === userId)
    if (userToRemove) {
      const newValue = value.replace(new RegExp(`@${userToRemove.username}\\b`, "g"), "")
      onChange(newValue)
    }
  }

  return (
    <div className={cn("relative", className)}>
      {/* Mentioned users display */}
      {mentions.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-2">
          {mentions.map((user) => (
            <Badge key={user.id} variant="secondary" className="flex items-center gap-1">
              <Avatar className="h-4 w-4">
                <AvatarImage src={user.avatar || "/placeholder.svg"} alt={user.name} />
                <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
              </Avatar>
              <span>@{user.username}</span>
              <Button
                variant="ghost"
                size="icon"
                className="h-4 w-4 p-0 hover:bg-destructive hover:text-destructive-foreground"
                onClick={() => removeMention(user.id)}
              >
                <X className="h-3 w-3" />
              </Button>
            </Badge>
          ))}
        </div>
      )}

      {/* Input field */}
      <div className="relative">
        <Input
          ref={inputRef}
          value={value}
          onChange={handleInputChange}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          disabled={disabled}
          className="pr-8"
        />
        <AtSign className="absolute right-2 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
      </div>

      {/* Suggestions dropdown */}
      {showSuggestions && filteredUsers.length > 0 && (
        <Card className="absolute top-full left-0 right-0 z-50 mt-1 max-h-60 overflow-y-auto">
          <CardContent className="p-0">
            {filteredUsers.map((user, index) => (
              <div
                key={user.id}
                ref={index === selectedIndex ? suggestionsRef : undefined}
                className={cn(
                  "flex items-center gap-3 p-3 cursor-pointer transition-colors",
                  index === selectedIndex ? "bg-muted" : "hover:bg-muted/50",
                )}
                onClick={() => selectMention(user)}
              >
                <Avatar className="h-8 w-8">
                  <AvatarImage src={user.avatar || "/placeholder.svg"} alt={user.name} />
                  <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-medium truncate">{user.name}</p>
                    {user.role && (
                      <Badge variant="outline" className="text-xs">
                        {user.role}
                      </Badge>
                    )}
                  </div>
                  <p className="text-xs text-muted-foreground">@{user.username}</p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      )}

      {/* Help text */}
      <p className="text-xs text-muted-foreground mt-1">Type @ followed by a username to mention someone</p>
    </div>
  )
}
