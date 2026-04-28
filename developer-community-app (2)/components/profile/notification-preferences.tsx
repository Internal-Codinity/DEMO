"use client"

import { useState } from "react"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

interface NotificationSetting {
  id: string
  title: string
  description: string
  enabled: boolean
}

interface DigestSetting {
  id: string
  title: string
  description: string
}

interface NotificationPreferencesProps {
  type: "email" | "in-app" | "digest"
}

export function NotificationPreferences({ type }: NotificationPreferencesProps) {
  // Email notification settings
  const [emailSettings, setEmailSettings] = useState<NotificationSetting[]>([
    {
      id: "new-message",
      title: "New Messages",
      description: "Receive an email when someone sends you a direct message",
      enabled: true,
    },
    {
      id: "community-updates",
      title: "Community Updates",
      description: "Receive updates about communities you're a member of",
      enabled: true,
    },
    {
      id: "mentions",
      title: "Mentions",
      description: "Receive an email when someone mentions you in a post or comment",
      enabled: true,
    },
    {
      id: "event-reminders",
      title: "Event Reminders",
      description: "Receive reminders about upcoming events you've registered for",
      enabled: true,
    },
    {
      id: "achievement-badges",
      title: "Achievements & Badges",
      description: "Receive notifications when you earn new achievements or badges",
      enabled: false,
    },
    {
      id: "community-invites",
      title: "Community Invites",
      description: "Receive notifications when you're invited to join a community",
      enabled: true,
    },
  ])

  // In-app notification settings
  const [inAppSettings, setInAppSettings] = useState<NotificationSetting[]>([
    {
      id: "new-message-app",
      title: "New Messages",
      description: "Show in-app notifications for new direct messages",
      enabled: true,
    },
    {
      id: "community-updates-app",
      title: "Community Updates",
      description: "Show in-app notifications for community updates",
      enabled: true,
    },
    {
      id: "mentions-app",
      title: "Mentions",
      description: "Show in-app notifications when someone mentions you",
      enabled: true,
    },
    {
      id: "likes-app",
      title: "Likes & Reactions",
      description: "Show in-app notifications when someone likes or reacts to your content",
      enabled: true,
    },
    {
      id: "comments-app",
      title: "Comments",
      description: "Show in-app notifications when someone comments on your content",
      enabled: true,
    },
  ])

  // Digest settings
  const [digestFrequency, setDigestFrequency] = useState("weekly")
  const [digestContent, setDigestContent] = useState<string[]>(["community-updates", "trending-topics"])

  const toggleEmailSetting = (id: string) => {
    setEmailSettings(
      emailSettings.map((setting) => (setting.id === id ? { ...setting, enabled: !setting.enabled } : setting)),
    )
  }

  const toggleInAppSetting = (id: string) => {
    setInAppSettings(
      inAppSettings.map((setting) => (setting.id === id ? { ...setting, enabled: !setting.enabled } : setting)),
    )
  }

  const toggleDigestContent = (id: string) => {
    setDigestContent((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]))
  }

  if (type === "email") {
    return (
      <div className="space-y-6">
        {emailSettings.map((setting) => (
          <div key={setting.id} className="flex items-center justify-between space-x-2">
            <div className="space-y-0.5">
              <Label htmlFor={setting.id} className="text-base">
                {setting.title}
              </Label>
              <p className="text-sm text-muted-foreground">{setting.description}</p>
            </div>
            <Switch id={setting.id} checked={setting.enabled} onCheckedChange={() => toggleEmailSetting(setting.id)} />
          </div>
        ))}
      </div>
    )
  }

  if (type === "in-app") {
    return (
      <div className="space-y-6">
        {inAppSettings.map((setting) => (
          <div key={setting.id} className="flex items-center justify-between space-x-2">
            <div className="space-y-0.5">
              <Label htmlFor={setting.id} className="text-base">
                {setting.title}
              </Label>
              <p className="text-sm text-muted-foreground">{setting.description}</p>
            </div>
            <Switch id={setting.id} checked={setting.enabled} onCheckedChange={() => toggleInAppSetting(setting.id)} />
          </div>
        ))}
      </div>
    )
  }

  if (type === "digest") {
    return (
      <div className="space-y-8">
        <div className="space-y-4">
          <h3 className="text-lg font-medium">Digest Frequency</h3>
          <RadioGroup defaultValue={digestFrequency} onValueChange={setDigestFrequency}>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="daily" id="daily" />
              <Label htmlFor="daily">Daily</Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="weekly" id="weekly" />
              <Label htmlFor="weekly">Weekly</Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="monthly" id="monthly" />
              <Label htmlFor="monthly">Monthly</Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="never" id="never" />
              <Label htmlFor="never">Never</Label>
            </div>
          </RadioGroup>
        </div>

        <div className="space-y-4">
          <h3 className="text-lg font-medium">Digest Day</h3>
          <Select defaultValue="monday">
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Select day" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="monday">Monday</SelectItem>
              <SelectItem value="tuesday">Tuesday</SelectItem>
              <SelectItem value="wednesday">Wednesday</SelectItem>
              <SelectItem value="thursday">Thursday</SelectItem>
              <SelectItem value="friday">Friday</SelectItem>
              <SelectItem value="saturday">Saturday</SelectItem>
              <SelectItem value="sunday">Sunday</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-4">
          <h3 className="text-lg font-medium">Digest Content</h3>
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <Switch
                id="community-updates"
                checked={digestContent.includes("community-updates")}
                onCheckedChange={() => toggleDigestContent("community-updates")}
              />
              <Label htmlFor="community-updates">Community Updates</Label>
            </div>
            <div className="flex items-center space-x-2">
              <Switch
                id="trending-topics"
                checked={digestContent.includes("trending-topics")}
                onCheckedChange={() => toggleDigestContent("trending-topics")}
              />
              <Label htmlFor="trending-topics">Trending Topics</Label>
            </div>
            <div className="flex items-center space-x-2">
              <Switch
                id="new-features"
                checked={digestContent.includes("new-features")}
                onCheckedChange={() => toggleDigestContent("new-features")}
              />
              <Label htmlFor="new-features">New Features</Label>
            </div>
            <div className="flex items-center space-x-2">
              <Switch
                id="upcoming-events"
                checked={digestContent.includes("upcoming-events")}
                onCheckedChange={() => toggleDigestContent("upcoming-events")}
              />
              <Label htmlFor="upcoming-events">Upcoming Events</Label>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return null
}
