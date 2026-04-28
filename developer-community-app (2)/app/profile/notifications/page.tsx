import type { Metadata } from "next"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { NotificationPreferences } from "@/components/profile/notification-preferences"

export const metadata: Metadata = {
  title: "Notification Preferences",
  description: "Manage your notification preferences",
}

export default function NotificationsPage() {
  return (
    <div className="container max-w-5xl py-10">
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Notification Preferences</h1>
          <p className="text-muted-foreground">Manage how and when you receive notifications from the platform.</p>
        </div>

        <Tabs defaultValue="email">
          <TabsList className="grid w-full grid-cols-3 mb-8">
            <TabsTrigger value="email">Email</TabsTrigger>
            <TabsTrigger value="in-app">In-App</TabsTrigger>
            <TabsTrigger value="digest">Digest Settings</TabsTrigger>
          </TabsList>

          <TabsContent value="email">
            <Card>
              <CardHeader>
                <CardTitle>Email Notifications</CardTitle>
                <CardDescription>Configure which email notifications you want to receive.</CardDescription>
              </CardHeader>
              <CardContent>
                <NotificationPreferences type="email" />
              </CardContent>
              <CardFooter className="flex justify-between">
                <Button variant="outline">Cancel</Button>
                <Button>Save Changes</Button>
              </CardFooter>
            </Card>
          </TabsContent>

          <TabsContent value="in-app">
            <Card>
              <CardHeader>
                <CardTitle>In-App Notifications</CardTitle>
                <CardDescription>Configure which in-app notifications you want to receive.</CardDescription>
              </CardHeader>
              <CardContent>
                <NotificationPreferences type="in-app" />
              </CardContent>
              <CardFooter className="flex justify-between">
                <Button variant="outline">Cancel</Button>
                <Button>Save Changes</Button>
              </CardFooter>
            </Card>
          </TabsContent>

          <TabsContent value="digest">
            <Card>
              <CardHeader>
                <CardTitle>Digest Settings</CardTitle>
                <CardDescription>Configure how often you want to receive digest emails.</CardDescription>
              </CardHeader>
              <CardContent>
                <NotificationPreferences type="digest" />
              </CardContent>
              <CardFooter className="flex justify-between">
                <Button variant="outline">Cancel</Button>
                <Button>Save Changes</Button>
              </CardFooter>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
