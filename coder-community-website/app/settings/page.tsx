import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Switch } from "@/components/ui/switch"
import {
  Bell,
  CreditCard,
  Download,
  Key,
  Lock,
  LogOut,
  Moon,
  PenSquare,
  Shield,
  Sun,
  Trash2,
  Upload,
  User,
  Plus,
} from "lucide-react"

export default function SettingsPage() {
  return (
    <div className="max-w-7xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold">Settings</h1>
        <Button className="button-primary">Save Changes</Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="md:col-span-1">
          <CardContent className="p-6">
            <div className="flex flex-col items-center mb-6">
              <Avatar className="h-24 w-24 mb-4">
                <AvatarImage src="/placeholder.svg?height=96&width=96" alt="User" />
                <AvatarFallback>JD</AvatarFallback>
              </Avatar>
              <div className="text-center">
                <h2 className="font-bold text-xl">John Doe</h2>
                <p className="text-muted">Full Stack Developer</p>
              </div>
              <div className="flex gap-2 mt-2">
                <Button variant="outline" size="sm">
                  <Upload className="h-4 w-4 mr-2" />
                  Upload
                </Button>
                <Button variant="outline" size="sm">
                  <Trash2 className="h-4 w-4 mr-2" />
                  Remove
                </Button>
              </div>
            </div>

            <div className="space-y-1">
              <Button variant="ghost" className="w-full justify-start" asChild>
                <a href="#profile">
                  <User className="h-5 w-5 mr-3" />
                  Profile
                </a>
              </Button>
              <Button variant="ghost" className="w-full justify-start" asChild>
                <a href="#account">
                  <Key className="h-5 w-5 mr-3" />
                  Account
                </a>
              </Button>
              <Button variant="ghost" className="w-full justify-start" asChild>
                <a href="#appearance">
                  <PenSquare className="h-5 w-5 mr-3" />
                  Appearance
                </a>
              </Button>
              <Button variant="ghost" className="w-full justify-start" asChild>
                <a href="#notifications">
                  <Bell className="h-5 w-5 mr-3" />
                  Notifications
                </a>
              </Button>
              <Button variant="ghost" className="w-full justify-start" asChild>
                <a href="#security">
                  <Shield className="h-5 w-5 mr-3" />
                  Security
                </a>
              </Button>
              <Button variant="ghost" className="w-full justify-start" asChild>
                <a href="#billing">
                  <CreditCard className="h-5 w-5 mr-3" />
                  Billing
                </a>
              </Button>
            </div>

            <div className="pt-6 mt-6 border-t border-border">
              <Button
                variant="ghost"
                className="w-full justify-start text-red-500 hover:text-red-600 hover:bg-red-100/10"
              >
                <LogOut className="h-5 w-5 mr-3" />
                Log Out
              </Button>
            </div>
          </CardContent>
        </Card>

        <div className="md:col-span-3 space-y-6">
          <Card id="profile">
            <CardHeader>
              <CardTitle className="text-xl">Profile Information</CardTitle>
              <CardDescription>Update your profile information</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium mb-2">First Name</label>
                  <input type="text" className="w-full" defaultValue="John" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Last Name</label>
                  <input type="text" className="w-full" defaultValue="Doe" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Username</label>
                  <input type="text" className="w-full" defaultValue="johndoe" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Email</label>
                  <input type="email" className="w-full" defaultValue="john@example.com" />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium mb-2">Bio</label>
                  <textarea
                    className="w-full h-24"
                    defaultValue="Full Stack Developer with 5+ years of experience building web applications. Focused on React, Node.js, and cloud technologies."
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Location</label>
                  <input type="text" className="w-full" defaultValue="San Francisco, CA" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Company</label>
                  <input type="text" className="w-full" defaultValue="TechCorp Inc." />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Website</label>
                  <input type="url" className="w-full" defaultValue="https://johndoe.dev" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Job Title</label>
                  <input type="text" className="w-full" defaultValue="Full Stack Developer" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card id="account">
            <CardHeader>
              <CardTitle className="text-xl">Account Settings</CardTitle>
              <CardDescription>Manage your account settings and preferences</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-medium mb-4">Connected Accounts</h3>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-4 bg-card rounded-lg">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-[#2DA44E]/20 flex items-center justify-center">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="h-5 w-5 text-[#2DA44E]"
                          >
                            <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                            <path d="M9 18c-4.51 2-5-2-7-2" />
                          </svg>
                        </div>
                        <div>
                          <div className="font-medium">GitHub</div>
                          <div className="text-xs text-muted">Connected as @johndoe</div>
                        </div>
                      </div>
                      <Button variant="outline" size="sm">
                        Disconnect
                      </Button>
                    </div>

                    <div className="flex items-center justify-between p-4 bg-card rounded-lg">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-[#0A66C2]/20 flex items-center justify-center">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="h-5 w-5 text-[#0A66C2]"
                          >
                            <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                            <rect width="4" height="12" x="2" y="9" />
                            <circle cx="4" cy="4" r="2" />
                          </svg>
                        </div>
                        <div>
                          <div className="font-medium">LinkedIn</div>
                          <div className="text-xs text-muted">Connected as John Doe</div>
                        </div>
                      </div>
                      <Button variant="outline" size="sm">
                        Disconnect
                      </Button>
                    </div>

                    <div className="flex items-center justify-between p-4 bg-card rounded-lg">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-[#F48024]/20 flex items-center justify-center">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="h-5 w-5 text-[#F48024]"
                          >
                            <path d="M12 16 7 21l-5-5" />
                            <path d="M19 9h2v10H3V9h2" />
                            <path d="m9 16 3-7 3 7" />
                          </svg>
                        </div>
                        <div>
                          <div className="font-medium">Stack Overflow</div>
                          <div className="text-xs text-muted">Connected as john.doe</div>
                        </div>
                      </div>
                      <Button variant="outline" size="sm">
                        Disconnect
                      </Button>
                    </div>

                    <Button className="w-full">
                      <Plus className="h-4 w-4 mr-2" />
                      Connect More Accounts
                    </Button>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-medium mb-4">Email Preferences</h3>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-medium">Marketing Emails</div>
                        <div className="text-sm text-muted">Receive emails about new features and updates</div>
                      </div>
                      <Switch />
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-medium">Social Notifications</div>
                        <div className="text-sm text-muted">
                          Receive emails when someone follows you or mentions you
                        </div>
                      </div>
                      <Switch defaultChecked />
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-medium">Security Alerts</div>
                        <div className="text-sm text-muted">
                          Receive emails about security updates and account activity
                        </div>
                      </div>
                      <Switch defaultChecked />
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-medium mb-4">Data Export</h3>
                  <p className="text-muted mb-4">Download a copy of your data from DevProfile</p>
                  <Button variant="outline">
                    <Download className="h-4 w-4 mr-2" />
                    Request Data Export
                  </Button>
                </div>

                <div>
                  <h3 className="text-lg font-medium mb-4 text-red-500">Danger Zone</h3>
                  <p className="text-muted mb-4">Permanently delete your account and all of your data</p>
                  <Button variant="destructive">
                    <Trash2 className="h-4 w-4 mr-2" />
                    Delete Account
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card id="appearance">
            <CardHeader>
              <CardTitle className="text-xl">Appearance</CardTitle>
              <CardDescription>Customize how DevProfile looks for you</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-medium mb-4">Theme</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="border border-border rounded-lg p-4 flex flex-col items-center">
                      <div className="w-full h-24 bg-white rounded-lg mb-4 flex items-center justify-center">
                        <Sun className="h-8 w-8 text-black" />
                      </div>
                      <div className="font-medium">Light</div>
                    </div>
                    <div className="border border-accent-purple rounded-lg p-4 flex flex-col items-center">
                      <div className="w-full h-24 bg-gray-900 rounded-lg mb-4 flex items-center justify-center">
                        <Moon className="h-8 w-8 text-white" />
                      </div>
                      <div className="font-medium">Dark</div>
                      <Badge className="mt-2 bg-accent-purple">Active</Badge>
                    </div>
                    <div className="border border-border rounded-lg p-4 flex flex-col items-center">
                      <div className="w-full h-24 bg-gradient-to-r from-white to-gray-900 rounded-lg mb-4 flex items-center justify-center">
                        <Sun className="h-8 w-8 text-black mr-2" />
                        <Moon className="h-8 w-8 text-white" />
                      </div>
                      <div className="font-medium">System</div>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-medium mb-4">Accent Color</h3>
                  <div className="grid grid-cols-2 md:grid-cols-6 gap-4">
                    <div className="border border-accent-purple rounded-lg p-2 flex flex-col items-center">
                      <div className="w-full h-12 bg-gradient-to-r from-accent-orange to-accent-purple rounded-lg mb-2" />
                      <div className="text-sm font-medium">Default</div>
                      <Badge className="mt-1 bg-accent-purple text-xs">Active</Badge>
                    </div>
                    <div className="border border-border rounded-lg p-2 flex flex-col items-center">
                      <div className="w-full h-12 bg-blue-500 rounded-lg mb-2" />
                      <div className="text-sm font-medium">Blue</div>
                    </div>
                    <div className="border border-border rounded-lg p-2 flex flex-col items-center">
                      <div className="w-full h-12 bg-green-500 rounded-lg mb-2" />
                      <div className="text-sm font-medium">Green</div>
                    </div>
                    <div className="border border-border rounded-lg p-2 flex flex-col items-center">
                      <div className="w-full h-12 bg-purple-500 rounded-lg mb-2" />
                      <div className="text-sm font-medium">Purple</div>
                    </div>
                    <div className="border border-border rounded-lg p-2 flex flex-col items-center">
                      <div className="w-full h-12 bg-pink-500 rounded-lg mb-2" />
                      <div className="text-sm font-medium">Pink</div>
                    </div>
                    <div className="border border-border rounded-lg p-2 flex flex-col items-center">
                      <div className="w-full h-12 bg-orange-500 rounded-lg mb-2" />
                      <div className="text-sm font-medium">Orange</div>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-medium mb-4">Font Size</h3>
                  <div className="flex items-center gap-4">
                    <Button variant="outline" size="sm">
                      A-
                    </Button>
                    <div className="flex-1">
                      <div className="h-2 bg-card rounded-full relative">
                        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-accent-purple" />
                      </div>
                    </div>
                    <Button variant="outline" size="sm">
                      A+
                    </Button>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-medium mb-4">Layout</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="border border-accent-purple rounded-lg p-4 flex flex-col items-center">
                      <div className="w-full h-24 bg-card rounded-lg mb-4 flex items-start p-2">
                        <div className="w-1/4 h-full bg-accent-purple/20 rounded-lg mr-2" />
                        <div className="flex-1 h-full bg-accent-purple/10 rounded-lg" />
                      </div>
                      <div className="font-medium">Sidebar</div>
                      <Badge className="mt-2 bg-accent-purple">Active</Badge>
                    </div>
                    <div className="border border-border rounded-lg p-4 flex flex-col items-center">
                      <div className="w-full h-24 bg-card rounded-lg mb-4 flex flex-col p-2">
                        <div className="w-full h-1/4 bg-accent-purple/20 rounded-lg mb-2" />
                        <div className="w-full h-3/4 bg-accent-purple/10 rounded-lg" />
                      </div>
                      <div className="font-medium">Top Navigation</div>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card id="notifications">
            <CardHeader>
              <CardTitle className="text-xl">Notifications</CardTitle>
              <CardDescription>Manage your notification preferences</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-medium mb-4">Notification Channels</h3>
                  <div className="space-y-4">
                    <div className="grid grid-cols-3 gap-4 p-4 bg-card rounded-lg">
                      <div className="font-medium">Type</div>
                      <div className="font-medium">Email</div>
                      <div className="font-medium">In-App</div>
                    </div>
                    <div className="grid grid-cols-3 gap-4 p-4 bg-card rounded-lg">
                      <div>
                        <div className="font-medium">New Followers</div>
                        <div className="text-xs text-muted">When someone follows you</div>
                      </div>
                      <div className="flex items-center">
                        <Switch defaultChecked />
                      </div>
                      <div className="flex items-center">
                        <Switch defaultChecked />
                      </div>
                    </div>
                    <div className="grid grid-cols-3 gap-4 p-4 bg-card rounded-lg">
                      <div>
                        <div className="font-medium">Mentions</div>
                        <div className="text-xs text-muted">When someone mentions you</div>
                      </div>
                      <div className="flex items-center">
                        <Switch defaultChecked />
                      </div>
                      <div className="flex items-center">
                        <Switch defaultChecked />
                      </div>
                    </div>
                    <div className="grid grid-cols-3 gap-4 p-4 bg-card rounded-lg">
                      <div>
                        <div className="font-medium">Comments</div>
                        <div className="text-xs text-muted">When someone comments on your post</div>
                      </div>
                      <div className="flex items-center">
                        <Switch defaultChecked />
                      </div>
                      <div className="flex items-center">
                        <Switch defaultChecked />
                      </div>
                    </div>
                    <div className="grid grid-cols-3 gap-4 p-4 bg-card rounded-lg">
                      <div>
                        <div className="font-medium">Project Updates</div>
                        <div className="text-xs text-muted">When there are updates to your projects</div>
                      </div>
                      <div className="flex items-center">
                        <Switch />
                      </div>
                      <div className="flex items-center">
                        <Switch defaultChecked />
                      </div>
                    </div>
                    <div className="grid grid-cols-3 gap-4 p-4 bg-card rounded-lg">
                      <div>
                        <div className="font-medium">New Features</div>
                        <div className="text-xs text-muted">When new features are released</div>
                      </div>
                      <div className="flex items-center">
                        <Switch defaultChecked />
                      </div>
                      <div className="flex items-center">
                        <Switch />
                      </div>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-medium mb-4">Notification Schedule</h3>
                  <p className="text-muted mb-4">Choose when you want to receive notifications</p>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-medium">Do Not Disturb</div>
                        <div className="text-sm text-muted">Pause all notifications</div>
                      </div>
                      <Switch />
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium mb-2">Start Time</label>
                        <input type="time" className="w-full" defaultValue="22:00" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-2">End Time</label>
                        <input type="time" className="w-full" defaultValue="08:00" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card id="security">
            <CardHeader>
              <CardTitle className="text-xl">Security</CardTitle>
              <CardDescription>Manage your security settings</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-medium mb-4">Change Password</h3>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium mb-2">Current Password</label>
                      <input type="password" className="w-full" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">New Password</label>
                      <input type="password" className="w-full" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">Confirm New Password</label>
                      <input type="password" className="w-full" />
                    </div>
                    <Button>Update Password</Button>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-medium mb-4">Two-Factor Authentication</h3>
                  <div className="flex items-center justify-between p-4 bg-card rounded-lg mb-4">
                    <div>
                      <div className="font-medium">Two-Factor Authentication</div>
                      <div className="text-sm text-muted">Add an extra layer of security to your account</div>
                    </div>
                    <Switch />
                  </div>
                  <Button variant="outline">
                    <Lock className="h-4 w-4 mr-2" />
                    Setup Two-Factor Authentication
                  </Button>
                </div>

                <div>
                  <h3 className="text-lg font-medium mb-4">Sessions</h3>
                  <div className="space-y-4">
                    <div className="p-4 bg-card rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <div className="font-medium">Current Session</div>
                        <Badge className="bg-green-500">Active</Badge>
                      </div>
                      <div className="text-sm text-muted mb-2">San Francisco, CA, USA • Chrome on macOS</div>
                      <div className="text-xs text-muted">Started: May 12, 2023, 10:30 AM</div>
                    </div>
                    <div className="p-4 bg-card rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <div className="font-medium">Mobile Session</div>
                        <Badge className="bg-green-500">Active</Badge>
                      </div>
                      <div className="text-sm text-muted mb-2">San Francisco, CA, USA • DevProfile App on iOS</div>
                      <div className="text-xs text-muted">Started: May 10, 2023, 8:15 AM</div>
                    </div>
                    <Button variant="outline" className="w-full">
                      <LogOut className="h-4 w-4 mr-2" />
                      Log Out of All Other Sessions
                    </Button>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-medium mb-4">API Keys</h3>
                  <p className="text-muted mb-4">Manage API keys for accessing the DevProfile API</p>
                  <div className="space-y-4">
                    <div className="p-4 bg-card rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <div className="font-medium">Personal Website Integration</div>
                        <Badge>Read-only</Badge>
                      </div>
                      <div className="text-sm text-muted mb-2">Created: April 15, 2023</div>
                      <div className="flex items-center gap-2">
                        <input
                          type="password"
                          // className="flex-1"                          // defaultValue="REDACTED_SECRET••••••••••••••••••••••••••••••••••••"
                          readOnly
                        />
                        <Button variant="outline" size="sm">
                          Copy
                        </Button>
                        <Button variant="outline" size="sm" className="text-red-500">
                          Revoke
                        </Button>
                      </div>
                    </div>
                    <Button>
                      <Plus className="h-4 w-4 mr-2" />
                      Generate New API Key
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card id="billing">
            <CardHeader>
              <CardTitle className="text-xl">Billing</CardTitle>
              <CardDescription>Manage your billing information and subscription</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-medium mb-4">Current Plan</h3>
                  <div className="p-6 bg-card rounded-lg border border-accent-purple">
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <Badge className="bg-accent-purple mb-2">Pro Plan</Badge>
                        <div className="text-2xl font-bold">$12.99 / month</div>
                      </div>
                      <Button variant="outline">Change Plan</Button>
                    </div>
                    <div className="text-sm text-muted mb-4">
                      Your plan renews on June 15, 2023. You can cancel anytime before then.
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="h-4 w-4 text-green-500"
                        >
                          <polyline points="20 6 9 17 4 12"></polyline>
                        </svg>
                        <span>Unlimited projects</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="h-4 w-4 text-green-500"
                        >
                          <polyline points="20 6 9 17 4 12"></polyline>
                        </svg>
                        <span>Advanced analytics</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="h-4 w-4 text-green-500"
                        >
                          <polyline points="20 6 9 17 4 12"></polyline>
                        </svg>
                        <span>Custom domain</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="h-4 w-4 text-green-500"
                        >
                          <polyline points="20 6 9 17 4 12"></polyline>
                        </svg>
                        <span>Priority support</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-medium mb-4">Payment Method</h3>
                  <div className="p-4 bg-card rounded-lg mb-4">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-6 bg-blue-500 rounded flex items-center justify-center text-white text-xs font-bold">
                          VISA
                        </div>
                        <div>
                          <div className="font-medium">Visa ending in 4242</div>
                          <div className="text-xs text-muted">Expires 12/2025</div>
                        </div>
                      </div>
                      <Button variant="ghost" size="sm">
                        Edit
                      </Button>
                    </div>
                  </div>
                  <Button variant="outline">
                    <Plus className="h-4 w-4 mr-2" />
                    Add Payment Method
                  </Button>
                </div>

                <div>
                  <h3 className="text-lg font-medium mb-4">Billing History</h3>
                  <div className="rounded-md border">
                    <div className="grid grid-cols-4 gap-4 p-4 font-medium text-sm border-b">
                      <div>Date</div>
                      <div>Description</div>
                      <div>Amount</div>
                      <div>Status</div>
                    </div>
                    <div className="grid grid-cols-4 gap-4 p-4 border-b text-sm">
                      <div>May 1, 2023</div>
                      <div>Pro Plan - Monthly</div>
                      <div>$12.99</div>
                      <div>
                        <Badge className="bg-green-500">Paid</Badge>
                      </div>
                    </div>
                    <div className="grid grid-cols-4 gap-4 p-4 border-b text-sm">
                      <div>Apr 1, 2023</div>
                      <div>Pro Plan - Monthly</div>
                      <div>$12.99</div>
                      <div>
                        <Badge className="bg-green-500">Paid</Badge>
                      </div>
                    </div>
                    <div className="grid grid-cols-4 gap-4 p-4 text-sm">
                      <div>Mar 1, 2023</div>
                      <div>Pro Plan - Monthly</div>
                      <div>$12.99</div>
                      <div>
                        <Badge className="bg-green-500">Paid</Badge>
                      </div>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-medium mb-4">Billing Information</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium mb-2">Name</label>
                      <input type="text" className="w-full" defaultValue="John Doe" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">Email</label>
                      <input type="email" className="w-full" defaultValue="john@example.com" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">Address</label>
                      <input type="text" className="w-full" defaultValue="123 Main St" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">City</label>
                      <input type="text" className="w-full" defaultValue="San Francisco" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">State/Province</label>
                      <input type="text" className="w-full" defaultValue="CA" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">Postal Code</label>
                      <input type="text" className="w-full" defaultValue="94105" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">Country</label>
                      <select className="w-full">
                        <option>United States</option>
                        <option>Canada</option>
                        <option>United Kingdom</option>
                        <option>Australia</option>
                        <option>Germany</option>
                      </select>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
