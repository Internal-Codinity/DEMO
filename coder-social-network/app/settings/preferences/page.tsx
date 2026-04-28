"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Separator } from "@/components/ui/separator"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { Slider } from "@/components/ui/slider"
import { showNotification } from "@/lib/utils/notifications"
import { Save, RefreshCw, Keyboard, Bell, Eye, Monitor, Globe, Palette } from "lucide-react"

export default function PreferencesPage() {
  const [preferences, setPreferences] = useState({
    appearance: {
      theme: "system",
      fontSize: 16,
      reducedMotion: false,
      highContrast: false,
      customColors: false,
    },
    notifications: {
      emailDigest: "daily",
      pushNotifications: true,
      mentions: true,
      comments: true,
      likes: true,
      followers: true,
      newsletter: true,
      productUpdates: true,
    },
    privacy: {
      profileVisibility: "public",
      activityVisibility: "connections",
      showOnlineStatus: true,
      allowTagging: true,
      allowMentions: true,
      searchEngineIndexing: true,
    },
    accessibility: {
      screenReader: false,
      keyboardNavigation: true,
      textToSpeech: false,
      autoplayVideos: false,
      reduceAnimations: false,
    },
    language: {
      interface: "en",
      content: "en",
      codeSnippets: "en",
    },
    keyboard: {
      enableShortcuts: true,
      customShortcuts: false,
    },
  })

  const handleSwitchChange = (
    category: keyof typeof preferences,
    setting: string,
    checked: boolean,
  ) => {
    setPreferences((prev) => ({
      ...prev,
      [category]: {
        ...prev[category as keyof typeof preferences],
        [setting]: checked,
      },
    }))
  }

  const handleSelectChange = (
    category: keyof typeof preferences,
    setting: string,
    value: string,
  ) => {
    setPreferences((prev) => ({
      ...prev,
      [category]: {
        ...prev[category as keyof typeof preferences],
        [setting]: value,
      },
    }))
  }

  const handleSliderChange = (
    category: keyof typeof preferences,
    setting: string,
    value: number[],
  ) => {
    setPreferences((prev) => ({
      ...prev,
      [category]: {
        ...prev[category as keyof typeof preferences],
        [setting]: value[0],
      },
    }))
  }

  const handleSavePreferences = () => {
    // In a real app, this would save to a database or API
    showNotification({
      title: "Preferences Saved",
      description: "Your preferences have been updated successfully.",
      type: "success",
    })
  }

  const handleResetPreferences = () => {
    // In a real app, this would reset to default values from a database or API
    showNotification({
      title: "Preferences Reset",
      description: "Your preferences have been reset to default values.",
      type: "info",
    })
  }

  return (
    <div className="container py-10 animate-fade-in">
      <div className="max-w-4xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold gradient-text">Preferences</h1>
            <p className="text-muted-foreground">Customize your DevBits experience</p>
          </div>
          <div className="flex gap-2 w-full md:w-auto">
            <Button variant="outline" className="gap-2" onClick={handleResetPreferences}>
              <RefreshCw className="h-4 w-4" />
              <span>Reset</span>
            </Button>
            <Button className="gap-2" onClick={handleSavePreferences}>
              <Save className="h-4 w-4" />
              <span>Save Changes</span>
            </Button>
          </div>
        </div>

        <Tabs defaultValue="appearance" className="w-full">
          <TabsList className="grid w-full grid-cols-3 md:grid-cols-6">
            <TabsTrigger value="appearance">
              <Palette className="h-4 w-4 md:mr-2" />
              <span className="hidden md:inline">Appearance</span>
            </TabsTrigger>
            <TabsTrigger value="notifications">
              <Bell className="h-4 w-4 md:mr-2" />
              <span className="hidden md:inline">Notifications</span>
            </TabsTrigger>
            <TabsTrigger value="privacy">
              <Eye className="h-4 w-4 md:mr-2" />
              <span className="hidden md:inline">Privacy</span>
            </TabsTrigger>
            <TabsTrigger value="accessibility">
              <Monitor className="h-4 w-4 md:mr-2" />
              <span className="hidden md:inline">Accessibility</span>
            </TabsTrigger>
            <TabsTrigger value="language">
              <Globe className="h-4 w-4 md:mr-2" />
              <span className="hidden md:inline">Language</span>
            </TabsTrigger>
            <TabsTrigger value="keyboard">
              <Keyboard className="h-4 w-4 md:mr-2" />
              <span className="hidden md:inline">Keyboard</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="appearance" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle>Appearance Settings</CardTitle>
                <CardDescription>Customize how DevBits looks for you</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="theme">Theme</Label>
                  <Select
                    value={preferences.appearance.theme}
                    onValueChange={(value) => handleSelectChange("appearance", "theme", value)}
                  >
                    <SelectTrigger id="theme">
                      <SelectValue placeholder="Select theme" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="light">Light</SelectItem>
                      <SelectItem value="dark">Dark</SelectItem>
                      <SelectItem value="system">System</SelectItem>
                    </SelectContent>
                  </Select>
                  <p className="text-sm text-muted-foreground">
                    Choose your preferred theme or sync with your system settings
                  </p>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="font-size">Font Size ({preferences.appearance.fontSize}px)</Label>
                  <Slider
                    id="font-size"
                    min={12}
                    max={24}
                    step={1}
                    value={[preferences.appearance.fontSize]}
                    onValueChange={(value) => handleSliderChange("appearance", "fontSize", value)}
                  />
                  <div className="flex justify-between text-sm text-muted-foreground">
                    <span>Small</span>
                    <span>Default</span>
                    <span>Large</span>
                  </div>
                </div>

                <Separator />

                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label htmlFor="reduced-motion">Reduced Motion</Label>
                      <p className="text-sm text-muted-foreground">
                        Minimize animations and transitions throughout the interface
                      </p>
                    </div>
                    <Switch
                      id="reduced-motion"
                      checked={preferences.appearance.reducedMotion}
                      onCheckedChange={(checked) => handleSwitchChange("appearance", "reducedMotion", checked)}
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label htmlFor="high-contrast">High Contrast Mode</Label>
                      <p className="text-sm text-muted-foreground">
                        Increase contrast between elements for better visibility
                      </p>
                    </div>
                    <Switch
                      id="high-contrast"
                      checked={preferences.appearance.highContrast}
                      onCheckedChange={(checked) => handleSwitchChange("appearance", "highContrast", checked)}
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label htmlFor="custom-colors">Custom Color Scheme</Label>
                      <p className="text-sm text-muted-foreground">
                        Enable custom color scheme options for the interface
                      </p>
                    </div>
                    <Switch
                      id="custom-colors"
                      checked={preferences.appearance.customColors}
                      onCheckedChange={(checked) => handleSwitchChange("appearance", "customColors", checked)}
                    />
                  </div>
                </div>

                {preferences.appearance.customColors && (
                  <div className="space-y-4 pt-4 border-t">
                    <h3 className="text-sm font-medium">Custom Colors</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="primary-color">Primary Color</Label>
                        <div className="flex gap-2">
                          <Input
                            id="primary-color"
                            type="color"
                            defaultValue="#7c3aed"
                            className="w-12 h-10 p-1 cursor-pointer"
                          />
                          <Input id="primary-color-hex" defaultValue="#7c3aed" className="flex-1" />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="secondary-color">Secondary Color</Label>
                        <div className="flex gap-2">
                          <Input
                            id="secondary-color"
                            type="color"
                            defaultValue="#ec4899"
                            className="w-12 h-10 p-1 cursor-pointer"
                          />
                          <Input id="secondary-color-hex" defaultValue="#ec4899" className="flex-1" />
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </CardContent>
              <CardFooter className="border-t pt-6 flex justify-between">
                <Button variant="outline" onClick={handleResetPreferences}>
                  Reset to Defaults
                </Button>
                <Button onClick={handleSavePreferences}>Save Changes</Button>
              </CardFooter>
            </Card>
          </TabsContent>

          <TabsContent value="notifications" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle>Notification Preferences</CardTitle>
                <CardDescription>Control how and when you receive notifications</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="email-digest">Email Digest Frequency</Label>
                  <Select
                    value={preferences.notifications.emailDigest}
                    onValueChange={(value) => handleSelectChange("notifications", "emailDigest", value)}
                  >
                    <SelectTrigger id="email-digest">
                      <SelectValue placeholder="Select frequency" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="daily">Daily</SelectItem>
                      <SelectItem value="weekly">Weekly</SelectItem>
                      <SelectItem value="never">Never</SelectItem>
                    </SelectContent>
                  </Select>
                  <p className="text-sm text-muted-foreground">
                    How often you want to receive email summaries of your notifications
                  </p>
                </div>

                <Separator />

                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label htmlFor="push-notifications">Push Notifications</Label>
                      <p className="text-sm text-muted-foreground">
                        Receive notifications on your device when you're not using the app
                      </p>
                    </div>
                    <Switch
                      id="push-notifications"
                      checked={preferences.notifications.pushNotifications}
                      onCheckedChange={(checked) => handleSwitchChange("notifications", "pushNotifications", checked)}
                    />
                  </div>

                  <h3 className="text-sm font-medium pt-2">Notify me about:</h3>

                  <div className="space-y-3 pl-2">
                    <div className="flex items-center justify-between">
                      <Label htmlFor="mentions" className="cursor-pointer">
                        Mentions
                      </Label>
                      <Switch
                        id="mentions"
                        checked={preferences.notifications.mentions}
                        onCheckedChange={(checked) => handleSwitchChange("notifications", "mentions", checked)}
                      />
                    </div>

                    <div className="flex items-center justify-between">
                      <Label htmlFor="comments" className="cursor-pointer">
                        Comments on my bits
                      </Label>
                      <Switch
                        id="comments"
                        checked={preferences.notifications.comments}
                        onCheckedChange={(checked) => handleSwitchChange("notifications", "comments", checked)}
                      />
                    </div>

                    <div className="flex items-center justify-between">
                      <Label htmlFor="likes" className="cursor-pointer">
                        Likes on my bits
                      </Label>
                      <Switch
                        id="likes"
                        checked={preferences.notifications.likes}
                        onCheckedChange={(checked) => handleSwitchChange("notifications", "likes", checked)}
                      />
                    </div>

                    <div className="flex items-center justify-between">
                      <Label htmlFor="followers" className="cursor-pointer">
                        New followers
                      </Label>
                      <Switch
                        id="followers"
                        checked={preferences.notifications.followers}
                        onCheckedChange={(checked) => handleSwitchChange("notifications", "followers", checked)}
                      />
                    </div>
                  </div>

                  <Separator />

                  <h3 className="text-sm font-medium pt-2">Marketing Communications:</h3>

                  <div className="space-y-3 pl-2">
                    <div className="flex items-center justify-between">
                      <Label htmlFor="newsletter" className="cursor-pointer">
                        Newsletter
                      </Label>
                      <Switch
                        id="newsletter"
                        checked={preferences.notifications.newsletter}
                        onCheckedChange={(checked) => handleSwitchChange("notifications", "newsletter", checked)}
                      />
                    </div>

                    <div className="flex items-center justify-between">
                      <Label htmlFor="product-updates" className="cursor-pointer">
                        Product updates
                      </Label>
                      <Switch
                        id="product-updates"
                        checked={preferences.notifications.productUpdates}
                        onCheckedChange={(checked) => handleSwitchChange("notifications", "productUpdates", checked)}
                      />
                    </div>
                  </div>
                </div>
              </CardContent>
              <CardFooter className="border-t pt-6 flex justify-between">
                <Button variant="outline" onClick={handleResetPreferences}>
                  Reset to Defaults
                </Button>
                <Button onClick={handleSavePreferences}>Save Changes</Button>
              </CardFooter>
            </Card>
          </TabsContent>

          <TabsContent value="privacy" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle>Privacy Settings</CardTitle>
                <CardDescription>Control who can see your content and how your data is used</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="profile-visibility">Profile Visibility</Label>
                  <Select
                    value={preferences.privacy.profileVisibility}
                    onValueChange={(value) => handleSelectChange("privacy", "profileVisibility", value)}
                  >
                    <SelectTrigger id="profile-visibility">
                      <SelectValue placeholder="Select visibility" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="public">Public (Anyone can view)</SelectItem>
                      <SelectItem value="connections">Connections Only</SelectItem>
                      <SelectItem value="private">Private (Only you)</SelectItem>
                    </SelectContent>
                  </Select>
                  <p className="text-sm text-muted-foreground">Who can view your profile information</p>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="activity-visibility">Activity Visibility</Label>
                  <Select
                    value={preferences.privacy.activityVisibility}
                    onValueChange={(value) => handleSelectChange("privacy", "activityVisibility", value)}
                  >
                    <SelectTrigger id="activity-visibility">
                      <SelectValue placeholder="Select visibility" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="public">Public (Anyone can view)</SelectItem>
                      <SelectItem value="connections">Connections Only</SelectItem>
                      <SelectItem value="private">\
