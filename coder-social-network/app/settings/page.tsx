import type { Metadata } from "next"
import PageHeader from "@/components/ui/page-header"
import { Card, CardContent } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { User, Bell, Shield, Globe, Palette, Link, Trash2, Upload, Save } from "lucide-react"

export const metadata: Metadata = {
  title: "Settings | DevBits",
  description: "Manage your account settings and preferences.",
}

export default function SettingsPage() {
  return (
    <div className="container py-10 animate-fade-in">
      <PageHeader
        title="Settings"
        description="Manage your account settings and preferences"
        className="mb-8"
      />
      
      <Tabs defaultValue="profile" className="w-full">
        <div className="flex flex-col md:flex-row gap-8">
          <div className="md:w-64 flex-shrink-0">
            <TabsList className="flex flex-col w-full h-auto bg-transparent space-y-1">
              <TabsTrigger value="profile" className="w-full justify-start">
                <User className="mr-2 h-4 w-4" />
                Profile
              </TabsTrigger>
              <TabsTrigger value="notifications" className="w-full justify-start">
                <Bell className="mr-2 h-4 w-4" />
                Notifications
              </TabsTrigger>
              <TabsTrigger value="security" className="w-full justify-start">
                <Shield className="mr-2 h-4 w-4" />
                Security
              </TabsTrigger>
              <TabsTrigger value="privacy" className="w-full justify-start">
                <Globe className="mr-2 h-4 w-4" />
                Privacy
              </TabsTrigger>
              <TabsTrigger value="appearance" className="w-full justify-start">
                <Palette className="mr-2 h-4 w-4" />
                Appearance
              </TabsTrigger>
              <TabsTrigger value="integrations" className="w-full justify-start">
                <Link className="mr-2 h-4 w-4" />
                Integrations
              </TabsTrigger>
              <TabsTrigger value="account" className="w-full justify-start">
                <Trash2 className="mr-2 h-4 w-4" />
                Account
              </TabsTrigger>
            </TabsList>
          </div>
          
          <div className="flex-1">
            <TabsContent value="profile" className="mt-0">
              <Card>
                <CardContent className="p-6 sm:p-8">
                  <div className="space-y-6">
                    <div>
                      <h2 className="text-2xl font-bold mb-2">Profile Information</h2>
                      <p className="text-muted-foreground">
                        Update your profile information and how it appears to others.
                      </p>
                    </div>
                    
                    <Separator />
                    
                    <div className="flex flex-col md:flex-row gap-8 items-start">
                      <div className="flex flex-col items-center gap-4">
                        <Avatar className="h-24 w-24">
                          <AvatarImage src="/placeholder.svg?height=96&width=96" />
                          <AvatarFallback className="text-2xl">AJ</AvatarFallback>
                        </Avatar>
                        <Button variant="outline" size="sm" className="gap-2">
                          <Upload className="h-4 w-4" />
                          Change Avatar
                        </Button>
                      </div>
                      
                      <div className="flex-1 space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label htmlFor="name">Full Name</Label>
                            <Input id="name" defaultValue="Alex Johnson" />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="username">Username</Label>
                            <Input id="username" defaultValue="alexj" />
                          </div>
                        </div>
                        
                        <div className="space-y-2">
                          <Label htmlFor="email">Email</Label>
                          <Input id="email" type="email" defaultValue="alex@example.com" />
                        </div>
                        
                        <div className="space-y-2">
                          <Label htmlFor="title">Professional Title</Label>
                          <Input id="title" defaultValue="Full Stack Developer" />
                        </div>
                        
                        <div className="space-y-2">
                          <Label htmlFor="bio">Bio</Label>
                          <textarea 
                            id="bio" 
                            className="w-full min-h-[100px] rounded-md border border-input bg-background px-3 py-2"
                            defaultValue="Passionate about web development and solving complex problems. I love sharing my journey and learning from others."
                          />
                        </div>
                        
                        <div className="space-y-2">
                          <Label htmlFor="skills">Skills</Label>
                          <div className="flex flex-wrap gap-2 mb-2">
                            {["JavaScript", "React", "Node.js", "TypeScript", "GraphQL"].map((skill) => (
                              <Badge key={skill} variant="secondary" className="gap-1">
                                {skill}
                                <button className="ml-1 text-muted-foreground hover:text-foreground">×</button>
                              </Badge>
                            ))}
                          </div>
                          <Input id="skills" placeholder="Add a skill and press Enter" />
                        </div>
                        
                        <div className="space-y-2">
                          <Label htmlFor="location">Location</Label>
                          <Input id="location" defaultValue="San Francisco, CA" />
                        </div>
                        
                        <div className="space-y-2">
                          <Label htmlFor="website">Website</Label>
                          <Input id="website" defaultValue="https://alexjohnson.dev" />
                        </div>
                        
                        <div className="pt-4">
                          <Button className="gap-2">
                            <Save className="h-4 w-4" />
                            Save Changes
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
            
            <TabsContent value="notifications" className="mt-0">
              <Card>
                <CardContent className="p-6 sm:p-8">
                  <div className="space-y-6">
                    <div>
                      <h2 className="text-2xl font-bold mb-2">Notification Preferences</h2>
                      <p className="text-muted-foreground">
                        Control how and when you receive notifications.
                      </p>
                    </div>
                    
                    <Separator />
                    
                    <div className\
