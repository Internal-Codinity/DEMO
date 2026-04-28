"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Switch } from "@/components/ui/switch"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { getCommunityById } from "@/mock-data/communities"

export function CommunitySettings({ communityId }: { communityId: string }) {
  const community = getCommunityById(communityId)

  if (!community) {
    return <div>Community not found</div>
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>General Settings</CardTitle>
          <CardDescription>Manage your community's basic information</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name">Community Name</Label>
            <Input id="name" defaultValue={community.name} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Textarea id="description" defaultValue={community.description} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="visibility">Visibility</Label>
            <Select defaultValue="public">
              <SelectTrigger id="visibility">
                <SelectValue placeholder="Select visibility" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="public">Public</SelectItem>
                <SelectItem value="private">Private</SelectItem>
                <SelectItem value="invite">Invite Only</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
        <CardFooter>
          <Button>Save Changes</Button>
        </CardFooter>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Experience Mode</CardTitle>
          <CardDescription>Configure how members experience your community</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label htmlFor="single-topic">Single-Topic Mode</Label>
              <p className="text-sm text-muted-foreground">Limit discussion to one focused goal</p>
            </div>
            <Switch id="single-topic" />
          </div>
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label htmlFor="bootcamp">Immersive Bootcamp Mode</Label>
              <p className="text-sm text-muted-foreground">Guide users through streak-based learning</p>
            </div>
            <Switch id="bootcamp" />
          </div>
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label htmlFor="arcane">Invite-Only "Arcane Mode"</Label>
              <p className="text-sm text-muted-foreground">Unlock secret levels after reaching goals</p>
            </div>
            <Switch id="arcane" />
          </div>
        </CardContent>
        <CardFooter>
          <Button>Save Experience Settings</Button>
        </CardFooter>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Component Configuration</CardTitle>
          <CardDescription>Manage the components used in your community</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="text-sm">
            <p>
              Your community is using{" "}
              <span className="font-medium">{community.components?.length || 0} components</span>.
            </p>
            <p className="mt-2">Configure or add new components from the Component Library.</p>
          </div>
        </CardContent>
        <CardFooter>
          <Button variant="outline">Manage Components</Button>
        </CardFooter>
      </Card>
    </div>
  )
}
