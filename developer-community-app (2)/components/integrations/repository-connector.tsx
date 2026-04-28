"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { toast } from "@/components/ui/use-toast"
import { Toaster } from "@/components/ui/toaster"
import {
  Github,
  Star,
  Eye,
  GitFork,
  Calendar,
  Code,
  Plus,
  Trash2,
  RefreshCw,
  ExternalLink,
  Settings,
  CheckCircle,
  XCircle,
  AlertCircle,
} from "lucide-react"

interface Repository {
  id: string
  name: string
  fullName: string
  description: string
  url: string
  provider: "github" | "gitlab" | "bitbucket"
  isPrivate: boolean
  stars: number
  forks: number
  watchers: number
  language: string
  lastUpdated: Date
  isConnected: boolean
  syncEnabled: boolean
  webhookUrl?: string
}

interface RepositoryConnectorProps {
  communityId: string
}

export function RepositoryConnector({ communityId }: RepositoryConnectorProps) {
  const [repositories, setRepositories] = useState<Repository[]>([
    {
      id: "1",
      name: "awesome-react-components",
      fullName: "community/awesome-react-components",
      description: "A curated list of awesome React components and libraries",
      url: "https://github.com/community/awesome-react-components",
      provider: "github",
      isPrivate: false,
      stars: 1234,
      forks: 567,
      watchers: 89,
      language: "TypeScript",
      lastUpdated: new Date(),
      isConnected: true,
      syncEnabled: true,
      webhookUrl: "https://api.example.com/webhooks/repo-1",
    },
    {
      id: "2",
      name: "community-backend",
      fullName: "community/community-backend",
      description: "Backend API for the developer community platform",
      url: "https://github.com/community/community-backend",
      provider: "github",
      isPrivate: true,
      stars: 45,
      forks: 12,
      watchers: 8,
      language: "Node.js",
      lastUpdated: new Date(Date.now() - 2 * 60 * 60 * 1000),
      isConnected: true,
      syncEnabled: false,
    },
  ])

  const [isConnectDialogOpen, setIsConnectDialogOpen] = useState(false)
  const [newRepoUrl, setNewRepoUrl] = useState("")
  const [selectedProvider, setSelectedProvider] = useState<Repository["provider"]>("github")
  const [accessToken, setAccessToken] = useState("")
  const [isLoading, setIsLoading] = useState(false)

  const handleConnectRepository = async () => {
    if (!newRepoUrl) return

    setIsLoading(true)

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000))

    const newRepo: Repository = {
      id: Date.now().toString(),
      name: newRepoUrl.split("/").pop() || "new-repo",
      fullName: newRepoUrl.replace("https://github.com/", ""),
      description: "Connected repository",
      url: newRepoUrl,
      provider: selectedProvider,
      isPrivate: false,
      stars: 0,
      forks: 0,
      watchers: 0,
      language: "JavaScript",
      lastUpdated: new Date(),
      isConnected: true,
      syncEnabled: true,
    }

    setRepositories((prev) => [...prev, newRepo])
    setNewRepoUrl("")
    setAccessToken("")
    setIsConnectDialogOpen(false)
    setIsLoading(false)

    toast({
      title: "Repository Connected",
      description: `Successfully connected ${newRepo.name}`,
    })
  }

  const handleDisconnectRepository = (repoId: string) => {
    setRepositories((prev) => prev.filter((repo) => repo.id !== repoId))
    toast({
      title: "Repository Disconnected",
      description: "Repository has been disconnected from the community",
    })
  }

  const handleToggleSync = (repoId: string) => {
    setRepositories((prev) =>
      prev.map((repo) => (repo.id === repoId ? { ...repo, syncEnabled: !repo.syncEnabled } : repo)),
    )

    const repo = repositories.find((r) => r.id === repoId)
    toast({
      title: repo?.syncEnabled ? "Sync Disabled" : "Sync Enabled",
      description: `Repository sync has been ${repo?.syncEnabled ? "disabled" : "enabled"}`,
    })
  }

  const handleRefreshRepository = async (repoId: string) => {
    const repo = repositories.find((r) => r.id === repoId)
    if (!repo) return

    toast({
      title: "Refreshing Repository",
      description: `Updating ${repo.name} data...`,
    })

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000))

    setRepositories((prev) => prev.map((r) => (r.id === repoId ? { ...r, lastUpdated: new Date() } : r)))

    toast({
      title: "Repository Updated",
      description: `${repo.name} data has been refreshed`,
    })
  }

  const getProviderIcon = (provider: Repository["provider"]) => {
    switch (provider) {
      case "github":
        return <Github className="h-4 w-4" />
      case "gitlab":
        return <div className="h-4 w-4 bg-orange-500 rounded" />
      case "bitbucket":
        return <div className="h-4 w-4 bg-blue-500 rounded" />
      default:
        return <Code className="h-4 w-4" />
    }
  }

  const getConnectionStatus = (repo: Repository) => {
    if (!repo.isConnected) {
      return (
        <Badge variant="destructive">
          <XCircle className="h-3 w-3 mr-1" />
          Disconnected
        </Badge>
      )
    }
    if (repo.syncEnabled) {
      return (
        <Badge className="bg-green-500">
          <CheckCircle className="h-3 w-3 mr-1" />
          Syncing
        </Badge>
      )
    }
    return (
      <Badge variant="outline">
        <AlertCircle className="h-3 w-3 mr-1" />
        Connected
      </Badge>
    )
  }

  const formatLastUpdated = (date: Date) => {
    const now = new Date()
    const diff = now.getTime() - date.getTime()
    const hours = Math.floor(diff / (1000 * 60 * 60))

    if (hours < 1) return "Just now"
    if (hours < 24) return `${hours}h ago`
    return date.toLocaleDateString()
  }

  return (
    <div className="space-y-6">
      <Toaster />

      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Repository Integration</h2>
          <p className="text-muted-foreground">Connect and sync repositories with your community</p>
        </div>
        <Dialog open={isConnectDialogOpen} onOpenChange={setIsConnectDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Connect Repository
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>Connect Repository</DialogTitle>
              <DialogDescription>Add a repository to sync with your community</DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label htmlFor="provider">Provider</Label>
                <Select
                  value={selectedProvider}
                  onValueChange={(value: Repository["provider"]) => setSelectedProvider(value)}
                >
                  <SelectTrigger id="provider">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="github">
                      <div className="flex items-center">
                        <Github className="h-4 w-4 mr-2" />
                        GitHub
                      </div>
                    </SelectItem>
                    <SelectItem value="gitlab">
                      <div className="flex items-center">
                        <div className="h-4 w-4 bg-orange-500 rounded mr-2" />
                        GitLab
                      </div>
                    </SelectItem>
                    <SelectItem value="bitbucket">
                      <div className="flex items-center">
                        <div className="h-4 w-4 bg-blue-500 rounded mr-2" />
                        Bitbucket
                      </div>
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="repo-url">Repository URL</Label>
                <Input
                  id="repo-url"
                  placeholder="https://github.com/username/repository"
                  value={newRepoUrl}
                  onChange={(e) => setNewRepoUrl(e.target.value)}
                />
              </div>
              <div>
                <Label htmlFor="access-token">Access Token (Optional)</Label>
                <Input
                  id="access-token"
                  type="password"
                  placeholder="For private repositories"
                  value={accessToken}
                  onChange={(e) => setAccessToken(e.target.value)}
                />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsConnectDialogOpen(false)}>
                Cancel
              </Button>
              <Button onClick={handleConnectRepository} disabled={!newRepoUrl || isLoading}>
                {isLoading ? "Connecting..." : "Connect"}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      <Tabs defaultValue="connected" className="space-y-4">
        <TabsList>
          <TabsTrigger value="connected">Connected ({repositories.length})</TabsTrigger>
          <TabsTrigger value="settings">Sync Settings</TabsTrigger>
          <TabsTrigger value="webhooks">Webhooks</TabsTrigger>
        </TabsList>

        <TabsContent value="connected" className="space-y-4">
          <div className="grid gap-4">
            {repositories.map((repo) => (
              <Card key={repo.id}>
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      {getProviderIcon(repo.provider)}
                      <div>
                        <CardTitle className="text-lg">{repo.name}</CardTitle>
                        <CardDescription>{repo.fullName}</CardDescription>
                      </div>
                      {repo.isPrivate && <Badge variant="outline">Private</Badge>}
                    </div>
                    {getConnectionStatus(repo)}
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm text-muted-foreground">{repo.description}</p>

                  <div className="flex items-center space-x-6 text-sm text-muted-foreground">
                    <div className="flex items-center">
                      <Star className="h-4 w-4 mr-1" />
                      {repo.stars}
                    </div>
                    <div className="flex items-center">
                      <GitFork className="h-4 w-4 mr-1" />
                      {repo.forks}
                    </div>
                    <div className="flex items-center">
                      <Eye className="h-4 w-4 mr-1" />
                      {repo.watchers}
                    </div>
                    <div className="flex items-center">
                      <Code className="h-4 w-4 mr-1" />
                      {repo.language}
                    </div>
                    <div className="flex items-center">
                      <Calendar className="h-4 w-4 mr-1" />
                      Updated {formatLastUpdated(repo.lastUpdated)}
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <div className="flex items-center space-x-2">
                        <Switch checked={repo.syncEnabled} onCheckedChange={() => handleToggleSync(repo.id)} />
                        <Label className="text-sm">Auto-sync</Label>
                      </div>
                    </div>

                    <div className="flex items-center space-x-2">
                      <Button variant="outline" size="sm" onClick={() => handleRefreshRepository(repo.id)}>
                        <RefreshCw className="h-4 w-4 mr-2" />
                        Refresh
                      </Button>
                      <Button variant="outline" size="sm" asChild>
                        <a href={repo.url} target="_blank" rel="noopener noreferrer">
                          <ExternalLink className="h-4 w-4 mr-2" />
                          View
                        </a>
                      </Button>
                      <Button variant="outline" size="sm" onClick={() => handleDisconnectRepository(repo.id)}>
                        <Trash2 className="h-4 w-4 mr-2" />
                        Disconnect
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="settings" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Sync Settings</CardTitle>
              <CardDescription>Configure how repositories sync with your community</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <Label>Auto-sync on push</Label>
                  <p className="text-sm text-muted-foreground">Automatically sync when code is pushed</p>
                </div>
                <Switch defaultChecked />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <Label>Sync issues and PRs</Label>
                  <p className="text-sm text-muted-foreground">Import issues and pull requests</p>
                </div>
                <Switch defaultChecked />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <Label>Sync releases</Label>
                  <p className="text-sm text-muted-foreground">Import release notes and tags</p>
                </div>
                <Switch />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <Label>Sync discussions</Label>
                  <p className="text-sm text-muted-foreground">Import repository discussions</p>
                </div>
                <Switch />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="webhooks" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Webhook Configuration</CardTitle>
              <CardDescription>Manage webhooks for real-time repository updates</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {repositories.map((repo) => (
                <div key={repo.id} className="border rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-medium">{repo.name}</h3>
                    <Badge variant={repo.webhookUrl ? "default" : "outline"}>
                      {repo.webhookUrl ? "Active" : "Inactive"}
                    </Badge>
                  </div>
                  {repo.webhookUrl && (
                    <div className="space-y-2">
                      <Label>Webhook URL</Label>
                      <div className="flex items-center space-x-2">
                        <Input value={repo.webhookUrl} readOnly className="font-mono text-xs" />
                        <Button variant="outline" size="sm">
                          Copy
                        </Button>
                      </div>
                    </div>
                  )}
                  <div className="flex items-center justify-between mt-4">
                    <div className="text-sm text-muted-foreground">Events: push, pull_request, issues, releases</div>
                    <Button variant="outline" size="sm">
                      <Settings className="h-4 w-4 mr-2" />
                      Configure
                    </Button>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
