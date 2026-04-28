"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Bell, Filter, BarChart3, CheckCheck, Clock, Star, User } from "lucide-react"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Input } from "@/components/ui/input"
import { Separator } from "@/components/ui/separator"
import { ScrollArea } from "@/components/ui/scroll-area"

export function NotificationsDialog() {
  const [open, setOpen] = useState(false)
  const [filter, setFilter] = useState("all")

  const notifications = [
    {
      id: 1,
      type: "like",
      user: { name: "Sarah Chen", avatar: "/placeholder.svg?height=32&width=32", initials: "SC" },
      content: "liked your bit about React performance optimization",
      time: "5 minutes ago",
      read: false,
    },
    {
      id: 2,
      type: "comment",
      user: { name: "David Kim", avatar: "/placeholder.svg?height=32&width=32", initials: "DK" },
      content: "commented on your LeetCode solution",
      time: "2 hours ago",
      read: false,
    },
    {
      id: 3,
      type: "follow",
      user: { name: "Maria Rodriguez", avatar: "/placeholder.svg?height=32&width=32", initials: "MR" },
      content: "started following you",
      time: "Yesterday",
      read: false,
    },
    {
      id: 4,
      type: "mention",
      user: { name: "James Wilson", avatar: "/placeholder.svg?height=32&width=32", initials: "JW" },
      content: "mentioned you in a comment",
      time: "2 days ago",
      read: true,
    },
    {
      id: 5,
      type: "system",
      content: "Your account has been verified",
      time: "3 days ago",
      read: true,
    },
    {
      id: 6,
      type: "like",
      user: { name: "Emma Thompson", avatar: "/placeholder.svg?height=32&width=32", initials: "ET" },
      content: "liked your portfolio project",
      time: "4 days ago",
      read: true,
    },
    {
      id: 7,
      type: "comment",
      user: { name: "Alex Johnson", avatar: "/placeholder.svg?height=32&width=32", initials: "AJ" },
      content: "replied to your comment on TypeScript generics",
      time: "5 days ago",
      read: true,
    },
  ]

  const filteredNotifications = notifications.filter((notification) => {
    if (filter === "all") return true
    if (filter === "unread") return !notification.read
    return notification.type === filter
  })

  const unreadCount = notifications.filter((n) => !n.read).length

  return (
    <>
      {/* Notification Bell Button */}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogTrigger asChild>
          <Button variant="ghost" size="icon" className="relative">
            <Bell className="h-5 w-5" />
            {unreadCount > 0 && (
              <Badge className="absolute -top-1 -right-1 h-5 w-5 p-0 flex items-center justify-center">
                {unreadCount}
              </Badge>
            )}
          </Button>
        </DialogTrigger>

        <DialogContent className="sm:max-w-[600px] max-h-[80vh] flex flex-col">
          <DialogHeader className="flex flex-row items-center justify-between">
            <DialogTitle>Notifications</DialogTitle>
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="sm" className="gap-1">
                <CheckCheck className="h-4 w-4" />
                <span>Mark all as read</span>
              </Button>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon">
                    <Filter className="h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuLabel>Filter by</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={() => setFilter("all")}>All notifications</DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setFilter("unread")}>Unread</DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setFilter("like")}>Likes</DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setFilter("comment")}>Comments</DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setFilter("follow")}>Follows</DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setFilter("mention")}>Mentions</DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setFilter("system")}>System</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </DialogHeader>

          <div className="mt-4">
            <Tabs defaultValue="notifications">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="notifications">Notifications</TabsTrigger>
                <TabsTrigger value="analytics">Analytics</TabsTrigger>
              </TabsList>

              <TabsContent value="notifications" className="mt-4">
                <div className="relative mb-4">
                  <Input placeholder="Search notifications..." className="pl-8" />
                  <Bell className="absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                </div>

                <ScrollArea className="h-[400px] pr-4">
                  {filteredNotifications.length === 0 ? (
                    <div className="flex flex-col items-center justify-center h-[200px] text-center">
                      <Bell className="h-10 w-10 text-muted-foreground mb-2" />
                      <p className="text-muted-foreground">No notifications found</p>
                    </div>
                  ) : (
                    <div className="space-y-1">
                      {filteredNotifications.map((notification) => (
                        <div
                          key={notification.id}
                          className={`p-3 rounded-md hover:bg-muted flex items-start gap-3 ${!notification.read ? "bg-muted/50" : ""}`}
                        >
                          {notification.type === "system" ? (
                            <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center">
                              <Bell className="h-4 w-4 text-primary" />
                            </div>
                          ) : (
                            <Avatar className="h-8 w-8">
                              <AvatarImage src={notification.user?.avatar || "/placeholder.svg"} />
                              <AvatarFallback>{notification.user?.initials}</AvatarFallback>
                            </Avatar>
                          )}

                          <div className="flex-1 space-y-1">
                            <p className="text-sm">
                              {notification.user && <span className="font-medium">{notification.user.name} </span>}
                              {notification.content}
                            </p>
                            <p className="text-xs text-muted-foreground">{notification.time}</p>
                          </div>

                          {!notification.read && <div className="h-2 w-2 rounded-full bg-primary mt-1.5"></div>}
                        </div>
                      ))}
                    </div>
                  )}
                </ScrollArea>
              </TabsContent>

              <TabsContent value="analytics" className="mt-4">
                <div className="space-y-6">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="border rounded-md p-4">
                      <div className="flex items-center gap-2 mb-2">
                        <Star className="h-4 w-4 text-amber-500" />
                        <h3 className="text-sm font-medium">Engagement</h3>
                      </div>
                      <p className="text-2xl font-bold">87%</p>
                      <p className="text-xs text-muted-foreground">+12% from last week</p>
                    </div>

                    <div className="border rounded-md p-4">
                      <div className="flex items-center gap-2 mb-2">
                        <User className="h-4 w-4 text-blue-500" />
                        <h3 className="text-sm font-medium">New Followers</h3>
                      </div>
                      <p className="text-2xl font-bold">24</p>
                      <p className="text-xs text-muted-foreground">+8 from last week</p>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-sm font-medium mb-2 flex items-center gap-2">
                      <BarChart3 className="h-4 w-4" />
                      Notification Breakdown
                    </h3>
                    <div className="space-y-2">
                      <div>
                        <div className="flex justify-between text-sm mb-1">
                          <span>Likes</span>
                          <span>42%</span>
                        </div>
                        <div className="h-2 bg-muted rounded-full overflow-hidden">
                          <div className="h-full bg-purple-500 rounded-full" style={{ width: "42%" }}></div>
                        </div>
                      </div>
                      <div>
                        <div className="flex justify-between text-sm mb-1">
                          <span>Comments</span>
                          <span>28%</span>
                        </div>
                        <div className="h-2 bg-muted rounded-full overflow-hidden">
                          <div className="h-full bg-blue-500 rounded-full" style={{ width: "28%" }}></div>
                        </div>
                      </div>
                      <div>
                        <div className="flex justify-between text-sm mb-1">
                          <span>Follows</span>
                          <span>18%</span>
                        </div>
                        <div className="h-2 bg-muted rounded-full overflow-hidden">
                          <div className="h-full bg-green-500 rounded-full" style={{ width: "18%" }}></div>
                        </div>
                      </div>
                      <div>
                        <div className="flex justify-between text-sm mb-1">
                          <span>Mentions</span>
                          <span>12%</span>
                        </div>
                        <div className="h-2 bg-muted rounded-full overflow-hidden">
                          <div className="h-full bg-amber-500 rounded-full" style={{ width: "12%" }}></div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-sm font-medium mb-2 flex items-center gap-2">
                      <Clock className="h-4 w-4" />
                      Activity Times
                    </h3>
                    <div className="h-[150px] bg-muted/30 rounded-md flex items-center justify-center">
                      <p className="text-muted-foreground text-sm">Activity chart will be displayed here</p>
                    </div>
                  </div>
                </div>
              </TabsContent>
            </Tabs>
          </div>

          <Separator className="my-4" />

          <div className="flex justify-between items-center text-sm">
            <Button variant="ghost" size="sm" asChild>
              <a href="/settings/notifications">Notification settings</a>
            </Button>
            <p className="text-muted-foreground">
              Showing {filteredNotifications.length} of {notifications.length}
            </p>
          </div>
        </DialogContent>
      </Dialog>
    </>
  )
}
