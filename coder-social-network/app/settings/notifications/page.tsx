"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { showNotification } from "@/lib/utils/notifications"
import { Bell, MessageSquare, Users, Star, Code, Calendar, Megaphone, Save } from "lucide-react"

export default function NotificationSettingsPage() {
  const [loading, setLoading] = useState(false)

  const handleSave = () => {
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      showNotification({
        title: "Notification Settings Saved",
        description: "Your notification preferences have been updated successfully.",
        type: "success",
      })
    }, 1000)
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Notification Settings</h1>
        <p className="text-muted-foreground">Manage how and when you receive notifications</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Bell className="h-5 w-5" />
            <span>Notification Preferences</span>
          </CardTitle>
          <CardDescription>Choose which notifications you want to receive and how</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-4">
            <h3 className="text-lg font-medium">Delivery Methods</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label htmlFor="in-app">In-app notifications</Label>
                    <p className="text-sm text-muted-foreground">Receive notifications within DevBits</p>
                  </div>
                  <Switch id="in-app" defaultChecked />
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label htmlFor="email">Email notifications</Label>
                    <p className="text-sm text-muted-foreground">Receive notifications via email</p>
                  </div>
                  <Switch id="email" defaultChecked />
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label htmlFor="browser">Browser notifications</Label>
                    <p className="text-sm text-muted-foreground">Receive desktop notifications when in browser</p>
                  </div>
                  <Switch id="browser" defaultChecked />
                </div>
              </div>

              <div className="space-y-4">
                <div className="space-y-2">
                  <Label>Email Digest Frequency</Label>
                  <RadioGroup defaultValue="daily">
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="realtime" id="realtime" />
                      <Label htmlFor="realtime">Real-time</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="daily" id="daily" />
                      <Label htmlFor="daily">Daily digest</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="weekly" id="weekly" />
                      <Label htmlFor="weekly">Weekly digest</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="never" id="never" />
                      <Label htmlFor="never">Never</Label>
                    </div>
                  </RadioGroup>
                </div>
              </div>
            </div>
          </div>

          <Separator />

          <div className="space-y-4">
            <h3 className="text-lg font-medium">Notification Types</h3>

            <div className="space-y-6">
              <div className="flex items-start gap-3">
                <div className="bg-primary/10 p-2 rounded-md">
                  <MessageSquare className="h-5 w-5 text-primary" />
                </div>
                <div className="flex-1 space-y-3">
                  <div>
                    <h4 className="font-medium">Messages & Comments</h4>
                    <p className="text-sm text-muted-foreground">Notifications about direct messages and comments</p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex items-center justify-between">
                      <Label htmlFor="direct-messages">Direct messages</Label>
                      <Switch id="direct-messages" defaultChecked />
                    </div>
                    <div className="flex items-center justify-between">
                      <Label htmlFor="comment-replies">Comment replies</Label>
                      <Switch id="comment-replies" defaultChecked />
                    </div>
                    <div className="flex items-center justify-between">
                      <Label htmlFor="mentions">Mentions</Label>
                      <Switch id="mentions" defaultChecked />
                    </div>
                    <div className="flex items-center justify-between">
                      <Label htmlFor="comment-likes">Comment likes</Label>
                      <Switch id="comment-likes" defaultChecked />
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="bg-primary/10 p-2 rounded-md">
                  <Users className="h-5 w-5 text-primary" />
                </div>
                <div className="flex-1 space-y-3">
                  <div>
                    <h4 className="font-medium">Social Interactions</h4>
                    <p className="text-sm text-muted-foreground">Notifications about followers and connections</p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex items-center justify-between">
                      <Label htmlFor="new-followers">New followers</Label>
                      <Switch id="new-followers" defaultChecked />
                    </div>
                    <div className="flex items-center justify-between">
                      <Label htmlFor="follow-requests">Follow requests</Label>
                      <Switch id="follow-requests" defaultChecked />
                    </div>
                    <div className="flex items-center justify-between">
                      <Label htmlFor="profile-views">Profile views</Label>
                      <Switch id="profile-views" defaultChecked />
                    </div>
                    <div className="flex items-center justify-between">
                      <Label htmlFor="connection-suggestions">Connection suggestions</Label>
                      <Switch id="connection-suggestions" />
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="bg-primary/10 p-2 rounded-md">
                  <Star className="h-5 w-5 text-primary" />
                </div>
                <div className="flex-1 space-y-3">
                  <div>
                    <h4 className="font-medium">Engagement</h4>
                    <p className="text-sm text-muted-foreground">Notifications about likes, shares, and bookmarks</p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex items-center justify-between">
                      <Label htmlFor="likes">Likes on your bits</Label>
                      <Switch id="likes" defaultChecked />
                    </div>
                    <div className="flex items-center justify-between">
                      <Label htmlFor="shares">Shares of your bits</Label>
                      <Switch id="shares" defaultChecked />
                    </div>
                    <div className="flex items-center justify-between">
                      <Label htmlFor="bookmarks">Bookmarks of your bits</Label>
                      <Switch id="bookmarks" defaultChecked />
                    </div>
                    <div className="flex items-center justify-between">
                      <Label htmlFor="milestones">Engagement milestones</Label>
                      <Switch id="milestones" defaultChecked />
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="bg-primary/10 p-2 rounded-md">
                  <Code className="h-5 w-5 text-primary" />
                </div>
                <div className="flex-1 space-y-3">
                  <div>
                    <h4 className="font-medium">Content & Activity</h4>
                    <p className="text-sm text-muted-foreground">Notifications about bits, projects, and activity</p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex items-center justify-between">
                      <Label htmlFor="new-bits">New bits from people you follow</Label>
                      <Switch id="new-bits" defaultChecked />
                    </div>
                    <div className="flex items-center justify-between">
                      <Label htmlFor="trending">Trending in your network</Label>
                      <Switch id="trending" defaultChecked />
                    </div>
                    <div className="flex items-center justify-between">
                      <Label htmlFor="streak">Streak reminders</Label>
                      <Switch id="streak" defaultChecked />
                    </div>
                    <div className="flex items-center justify-between">
                      <Label htmlFor="achievements">Achievements & badges</Label>
                      <Switch id="achievements" defaultChecked />
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="bg-primary/10 p-2 rounded-md">
                  <Calendar className="h-5 w-5 text-primary" />
                </div>
                <div className="flex-1 space-y-3">
                  <div>
                    <h4 className="font-medium">Events & Reminders</h4>
                    <p className="text-sm text-muted-foreground">
                      Notifications about events, deadlines, and reminders
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex items-center justify-between">
                      <Label htmlFor="events">Community events</Label>
                      <Switch id="events" defaultChecked />
                    </div>
                    <div className="flex items-center justify-between">
                      <Label htmlFor="challenges">Coding challenges</Label>
                      <Switch id="challenges" defaultChecked />
                    </div>
                    <div className="flex items-center justify-between">
                      <Label htmlFor="deadlines">Project deadlines</Label>
                      <Switch id="deadlines" defaultChecked />
                    </div>
                    <div className="flex items-center justify-between">
                      <Label htmlFor="reminders">Custom reminders</Label>
                      <Switch id="reminders" defaultChecked />
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="bg-primary/10 p-2 rounded-md">
                  <Megaphone className="h-5 w-5 text-primary" />
                </div>
                <div className="flex-1 space-y-3">
                  <div>
                    <h4 className="font-medium">Updates & Announcements</h4>
                    <p className="text-sm text-muted-foreground">Notifications about DevBits updates and news</p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex items-center justify-between">
                      <Label htmlFor="product-updates">Product updates</Label>
                      <Switch id="product-updates" defaultChecked />
                    </div>
                    <div className="flex items-center justify-between">
                      <Label htmlFor="feature-announcements">New features</Label>
                      <Switch id="feature-announcements" defaultChecked />
                    </div>
                    <div className="flex items-center justify-between">
                      <Label htmlFor="blog-posts">Blog posts</Label>
                      <Switch id="blog-posts" />
                    </div>
                    <div className="flex items-center justify-between">
                      <Label htmlFor="newsletters">Newsletters</Label>
                      <Switch id="newsletters" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <Separator />

          <div className="space-y-4">
            <h3 className="text-lg font-medium">Quiet Hours</h3>
            <p className="text-sm text-muted-foreground">
              Set times when you don't want to receive notifications. We'll deliver them after quiet hours end.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <Label htmlFor="quiet-hours">Enable quiet hours</Label>
                  <Switch id="quiet-hours" />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="quiet-start">Start time</Label>
                  <Select disabled defaultValue="22:00">
                    <SelectTrigger id="quiet-start">
                      <SelectValue placeholder="Select start time" />
                    </SelectTrigger>
                    <SelectContent>
                      {Array.from({ length: 24 }).map((_, i) => (
                        <SelectItem key={i} value={`${i.toString().padStart(2, "0")}:00`}>
                          {i.toString().padStart(2, "0")}:00
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="quiet-end">End time</Label>
                  <Select disabled defaultValue="07:00">
                    <SelectTrigger id="quiet-end">
                      <SelectValue placeholder="Select end time" />
                    </SelectTrigger>
                    <SelectContent>
                      {Array.from({ length: 24 }).map((_, i) => (
                        <SelectItem key={i} value={`${i.toString().padStart(2, "0")}:00`}>
                          {i.toString().padStart(2, "0")}:00
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-4">
                <div className="space-y-2">
                  <Label>Days of the week</Label>
                  <div className="grid grid-cols-4 gap-2">
                    {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((day) => (
                      <div key={day} className="flex items-center space-x-2">
                        <input
                          type="checkbox"
                          id={`day-${day}`}
                          disabled
                          className="rounded border-gray-300 text-primary focus:ring-primary"
                          defaultChecked={["Mon", "Tue", "Wed", "Thu", "Fri"].includes(day)}
                        />
                        <Label htmlFor={`day-${day}`}>{day}</Label>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="timezone">Timezone</Label>
                  <Select disabled defaultValue="America/Los_Angeles">
                    <SelectTrigger id="timezone">
                      <SelectValue placeholder="Select timezone" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="America/Los_Angeles">Pacific Time (PT)</SelectItem>
                      <SelectItem value="America/Denver">Mountain Time (MT)</SelectItem>
                      <SelectItem value="America/Chicago">Central Time (CT)</SelectItem>
                      <SelectItem value="America/New_York">Eastern Time (ET)</SelectItem>
                      <SelectItem value="Europe/London">Greenwich Mean Time (GMT)</SelectItem>
                      <SelectItem value="Europe/Paris">Central European Time (CET)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
        <CardFooter className="flex justify-between">
          <Button variant="outline">Reset to Defaults</Button>
          <Button onClick={handleSave} disabled={loading} className="gap-2">
            <Save className="h-4 w-4" />
            {loading ? "Saving..." : "Save Changes"}
          </Button>
        </CardFooter>
      </Card>
    </div>
  )
}
