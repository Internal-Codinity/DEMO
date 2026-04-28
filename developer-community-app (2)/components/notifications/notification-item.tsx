"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import {
  Bell,
  MessageCircle,
  Heart,
  UserPlus,
  Calendar,
  Code,
  MoreHorizontal,
  Check,
  Trash2,
  ExternalLink,
} from "lucide-react"
import type { Notification } from "@/lib/notifications"
import { formatDistanceToNow } from "date-fns"

interface NotificationItemProps {
  notification: Notification
  onMarkAsRead: (id: string) => void
  onDelete: (id: string) => void
}

export function NotificationItem({ notification, onMarkAsRead, onDelete }: NotificationItemProps) {
  const [isHovered, setIsHovered] = useState(false)

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case "comment":
        return <MessageCircle className="h-4 w-4 text-blue-500" />
      case "like":
        return <Heart className="h-4 w-4 text-red-500" />
      case "follow":
        return <UserPlus className="h-4 w-4 text-green-500" />
      case "mention":
        return <Bell className="h-4 w-4 text-purple-500" />
      case "event":
        return <Calendar className="h-4 w-4 text-orange-500" />
      case "code":
        return <Code className="h-4 w-4 text-indigo-500" />
      default:
        return <Bell className="h-4 w-4 text-gray-500" />
    }
  }

  const getNotificationColor = (type: string) => {
    switch (type) {
      case "comment":
        return "bg-blue-50 border-blue-200"
      case "like":
        return "bg-red-50 border-red-200"
      case "follow":
        return "bg-green-50 border-green-200"
      case "mention":
        return "bg-purple-50 border-purple-200"
      case "event":
        return "bg-orange-50 border-orange-200"
      case "code":
        return "bg-indigo-50 border-indigo-200"
      default:
        return "bg-gray-50 border-gray-200"
    }
  }

  const handleClick = () => {
    if (!notification.read) {
      onMarkAsRead(notification.id)
    }
    if (notification.actionUrl) {
      window.open(notification.actionUrl, "_blank")
    }
  }

  return (
    <div
      className={`
        relative p-4 rounded-lg border transition-all duration-200 cursor-pointer
        ${notification.read ? "bg-background" : getNotificationColor(notification.type)}
        ${isHovered ? "shadow-md" : "shadow-sm"}
      `}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={handleClick}
    >
      <div className="flex items-start space-x-3">
        <div className="flex-shrink-0">
          {notification.avatar ? (
            <Avatar className="h-8 w-8">
              <AvatarImage src={notification.avatar || "/placeholder.svg"} alt={notification.title} />
              <AvatarFallback>
                {notification.title
                  .split(" ")
                  .map((n) => n[0])
                  .join("")
                  .slice(0, 2)}
              </AvatarFallback>
            </Avatar>
          ) : (
            <div className="h-8 w-8 rounded-full bg-muted flex items-center justify-center">
              {getNotificationIcon(notification.type)}
            </div>
          )}
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <p className={`text-sm ${notification.read ? "text-muted-foreground" : "text-foreground font-medium"}`}>
                {notification.title}
              </p>
              <p className="text-xs text-muted-foreground mt-1">{notification.message}</p>
              <div className="flex items-center space-x-2 mt-2">
                <span className="text-xs text-muted-foreground">
                  {formatDistanceToNow(notification.createdAt, { addSuffix: true })}
                </span>
                <Badge variant="outline" className="text-xs">
                  {notification.type}
                </Badge>
                {notification.actionUrl && <ExternalLink className="h-3 w-3 text-muted-foreground" />}
              </div>
            </div>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  size="sm"
                  className={`h-8 w-8 p-0 ${isHovered ? "opacity-100" : "opacity-0"} transition-opacity`}
                  onClick={(e) => e.stopPropagation()}
                >
                  <MoreHorizontal className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                {!notification.read && (
                  <DropdownMenuItem
                    onClick={(e) => {
                      e.stopPropagation()
                      onMarkAsRead(notification.id)
                    }}
                  >
                    <Check className="h-4 w-4 mr-2" />
                    Mark as read
                  </DropdownMenuItem>
                )}
                <DropdownMenuItem
                  onClick={(e) => {
                    e.stopPropagation()
                    onDelete(notification.id)
                  }}
                  className="text-destructive"
                >
                  <Trash2 className="h-4 w-4 mr-2" />
                  Delete
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </div>

      {!notification.read && <div className="absolute top-2 right-2 h-2 w-2 bg-blue-500 rounded-full" />}
    </div>
  )
}
