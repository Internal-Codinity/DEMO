"use client"

import type React from "react"

import { useState, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent } from "@/components/ui/card"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"
import { toast } from "@/components/ui/use-toast"
import { Toaster } from "@/components/ui/toaster"
import {
  Send,
  Paperclip,
  ImageIcon,
  Smile,
  AtSign,
  Bold,
  Italic,
  Link,
  Code,
  X,
  FileText,
  Video,
  Music,
  Archive,
} from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

interface Attachment {
  id: string
  name: string
  size: number
  type: string
  url?: string
}

interface Mention {
  id: string
  name: string
  avatar: string
}

interface MessageComposerProps {
  onSendMessage: (content: string, attachments: Attachment[], mentions: string[]) => void
  placeholder?: string
  disabled?: boolean
  maxLength?: number
}

export function MessageComposer({
  onSendMessage,
  placeholder = "Type your message...",
  disabled = false,
  maxLength = 2000,
}: MessageComposerProps) {
  const [message, setMessage] = useState("")
  const [attachments, setAttachments] = useState<Attachment[]>([])
  const [mentions, setMentions] = useState<string[]>([])
  const [showMentions, setShowMentions] = useState(false)
  const [showEmojis, setShowEmojis] = useState(false)
  const [isUploading, setIsUploading] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  // Mock data for mentions
  const availableMentions: Mention[] = [
    { id: "1", name: "Alice Chen", avatar: "/placeholder.svg?height=32&width=32" },
    { id: "2", name: "Bob Smith", avatar: "/placeholder.svg?height=32&width=32" },
    { id: "3", name: "Charlie Davis", avatar: "/placeholder.svg?height=32&width=32" },
    { id: "4", name: "Diana Lee", avatar: "/placeholder.svg?height=32&width=32" },
  ]

  // Mock emojis
  const emojis = ["😀", "😂", "😍", "🤔", "👍", "👎", "❤️", "🎉", "🔥", "💯", "🚀", "⭐"]

  const handleSend = () => {
    if (!message.trim() && attachments.length === 0) return

    onSendMessage(message, attachments, mentions)
    setMessage("")
    setAttachments([])
    setMentions([])

    toast({
      title: "Message Sent",
      description: "Your message has been sent successfully.",
    })
  }

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files
    if (!files) return

    setIsUploading(true)

    Array.from(files).forEach((file) => {
      const attachment: Attachment = {
        id: Date.now().toString() + Math.random(),
        name: file.name,
        size: file.size,
        type: file.type,
        url: URL.createObjectURL(file),
      }

      setAttachments((prev) => [...prev, attachment])
    })

    setIsUploading(false)
    if (fileInputRef.current) {
      fileInputRef.current.value = ""
    }
  }

  const removeAttachment = (id: string) => {
    setAttachments((prev) => prev.filter((att) => att.id !== id))
  }

  const handleMention = (mention: Mention) => {
    const textarea = textareaRef.current
    if (!textarea) return

    const cursorPosition = textarea.selectionStart
    const textBefore = message.substring(0, cursorPosition)
    const textAfter = message.substring(cursorPosition)

    // Find the last @ symbol
    const lastAtIndex = textBefore.lastIndexOf("@")
    if (lastAtIndex !== -1) {
      const newText = textBefore.substring(0, lastAtIndex) + `@${mention.name} ` + textAfter
      setMessage(newText)
      setMentions((prev) => [...prev, mention.id])
    }

    setShowMentions(false)
  }

  const handleEmojiSelect = (emoji: string) => {
    const textarea = textareaRef.current
    if (!textarea) return

    const cursorPosition = textarea.selectionStart
    const textBefore = message.substring(0, cursorPosition)
    const textAfter = message.substring(cursorPosition)

    setMessage(textBefore + emoji + textAfter)
    setShowEmojis(false)

    // Focus back to textarea
    setTimeout(() => {
      textarea.focus()
      textarea.setSelectionRange(cursorPosition + emoji.length, cursorPosition + emoji.length)
    }, 0)
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }

    // Check for @ mentions
    if (e.key === "@") {
      setShowMentions(true)
    }

    // Hide mentions on escape
    if (e.key === "Escape") {
      setShowMentions(false)
      setShowEmojis(false)
    }
  }

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return "0 Bytes"
    const k = 1024
    const sizes = ["Bytes", "KB", "MB", "GB"]
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return Number.parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i]
  }

  const getFileIcon = (type: string) => {
    if (type.startsWith("image/")) return <ImageIcon className="h-4 w-4" />
    if (type.startsWith("video/")) return <Video className="h-4 w-4" />
    if (type.startsWith("audio/")) return <Music className="h-4 w-4" />
    if (type.includes("pdf") || type.includes("document")) return <FileText className="h-4 w-4" />
    if (type.includes("zip") || type.includes("rar")) return <Archive className="h-4 w-4" />
    return <FileText className="h-4 w-4" />
  }

  const insertFormatting = (format: string) => {
    const textarea = textareaRef.current
    if (!textarea) return

    const start = textarea.selectionStart
    const end = textarea.selectionEnd
    const selectedText = message.substring(start, end)

    let formattedText = ""
    switch (format) {
      case "bold":
        formattedText = `**${selectedText}**`
        break
      case "italic":
        formattedText = `*${selectedText}*`
        break
      case "code":
        formattedText = `\`${selectedText}\``
        break
      case "link":
        formattedText = `[${selectedText}](url)`
        break
      default:
        return
    }

    const newMessage = message.substring(0, start) + formattedText + message.substring(end)
    setMessage(newMessage)

    // Focus and set cursor position
    setTimeout(() => {
      textarea.focus()
      const newCursorPos = start + formattedText.length
      textarea.setSelectionRange(newCursorPos, newCursorPos)
    }, 0)
  }

  return (
    <div className="space-y-4">
      <Toaster />

      {/* Attachments Preview */}
      {attachments.length > 0 && (
        <div className="space-y-2">
          <Label className="text-sm font-medium">Attachments ({attachments.length})</Label>
          <div className="grid gap-2">
            {attachments.map((attachment) => (
              <Card key={attachment.id}>
                <CardContent className="p-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      {getFileIcon(attachment.type)}
                      <div>
                        <p className="text-sm font-medium">{attachment.name}</p>
                        <p className="text-xs text-muted-foreground">{formatFileSize(attachment.size)}</p>
                      </div>
                    </div>
                    <Button variant="ghost" size="icon" onClick={() => removeAttachment(attachment.id)}>
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                  {attachment.type.startsWith("image/") && attachment.url && (
                    <div className="mt-2">
                      <img
                        src={attachment.url || "/placeholder.svg"}
                        alt={attachment.name}
                        className="max-w-full h-32 object-cover rounded"
                      />
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* Message Composer */}
      <div className="relative">
        <Card>
          <CardContent className="p-4">
            {/* Formatting Toolbar */}
            <div className="flex items-center space-x-2 mb-3 pb-3 border-b">
              <Button variant="ghost" size="sm" onClick={() => insertFormatting("bold")} title="Bold">
                <Bold className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="sm" onClick={() => insertFormatting("italic")} title="Italic">
                <Italic className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="sm" onClick={() => insertFormatting("code")} title="Code">
                <Code className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="sm" onClick={() => insertFormatting("link")} title="Link">
                <Link className="h-4 w-4" />
              </Button>
              <div className="flex-1" />
              <Badge variant="outline" className="text-xs">
                {message.length}/{maxLength}
              </Badge>
            </div>

            {/* Text Area */}
            <Textarea
              ref={textareaRef}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder={placeholder}
              disabled={disabled}
              maxLength={maxLength}
              className="min-h-[100px] resize-none border-0 focus-visible:ring-0 shadow-none"
            />

            {/* Action Buttons */}
            <div className="flex items-center justify-between mt-3 pt-3 border-t">
              <div className="flex items-center space-x-2">
                <input
                  ref={fileInputRef}
                  type="file"
                  multiple
                  onChange={handleFileUpload}
                  className="hidden"
                  accept="image/*,video/*,audio/*,.pdf,.doc,.docx,.txt,.zip,.rar"
                />
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => fileInputRef.current?.click()}
                  disabled={isUploading}
                  title="Attach files"
                >
                  <Paperclip className="h-4 w-4" />
                </Button>

                <Dialog open={showEmojis} onOpenChange={setShowEmojis}>
                  <DialogTrigger asChild>
                    <Button variant="ghost" size="sm" title="Add emoji">
                      <Smile className="h-4 w-4" />
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-md">
                    <DialogHeader>
                      <DialogTitle>Choose Emoji</DialogTitle>
                    </DialogHeader>
                    <div className="grid grid-cols-6 gap-2 p-4">
                      {emojis.map((emoji) => (
                        <Button
                          key={emoji}
                          variant="ghost"
                          size="sm"
                          onClick={() => handleEmojiSelect(emoji)}
                          className="text-lg"
                        >
                          {emoji}
                        </Button>
                      ))}
                    </div>
                  </DialogContent>
                </Dialog>

                <Dialog open={showMentions} onOpenChange={setShowMentions}>
                  <DialogTrigger asChild>
                    <Button variant="ghost" size="sm" title="Mention someone">
                      <AtSign className="h-4 w-4" />
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-md">
                    <DialogHeader>
                      <DialogTitle>Mention Someone</DialogTitle>
                      <DialogDescription>Select a person to mention in your message</DialogDescription>
                    </DialogHeader>
                    <ScrollArea className="h-[200px]">
                      <div className="space-y-2">
                        {availableMentions.map((mention) => (
                          <Button
                            key={mention.id}
                            variant="ghost"
                            className="w-full justify-start"
                            onClick={() => handleMention(mention)}
                          >
                            <Avatar className="h-6 w-6 mr-2">
                              <AvatarImage src={mention.avatar || "/placeholder.svg"} />
                              <AvatarFallback>{mention.name.charAt(0)}</AvatarFallback>
                            </Avatar>
                            {mention.name}
                          </Button>
                        ))}
                      </div>
                    </ScrollArea>
                  </DialogContent>
                </Dialog>
              </div>

              <Button
                onClick={handleSend}
                disabled={disabled || (!message.trim() && attachments.length === 0) || isUploading}
                className="ml-2"
              >
                <Send className="h-4 w-4 mr-2" />
                Send
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
