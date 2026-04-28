"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  GitBranch,
  Star,
  GitFork,
  Eye,
  Plus,
  Search,
  ExternalLink,
  FolderSyncIcon as Sync,
  Settings,
} from "lucide-react"
import { toast } from "@/hooks/use-toast"

interface Repository {
  id: string
  name: string
  description: string
  url: string
  language: string
  stars: number
  forks: number
  watchers: number
  lastUpdated: string
  isPrivate: boolean
  provider: "github" | "gitlab" | "bitbucket"
  branches: string[]
  commits: number
  issues: number
  pullRequests: number
}

const mockRepositories: Repository[] = [
  {
    id: "1",
    name: "awesome-project",
    description: "An awesome open source project for the community",
    url: "https://github.com/user/awesome-project",
    language: "TypeScript",
    stars: 1250,
    forks: 89,
    watchers: 45,
    lastUpdated: "2024-01-15",
    isPrivate: false,
    provider: "github",
    branches: ["main", "develop", "feature/new-ui"],
    commits: 342,
    issues: 12,
    pullRequests: 5,
  },
  {
    id: "2",
    name: "community-tools",
    description: "Utility tools for community management",
    url: "https://gitlab.com/user/community-tools",
    language: "Python",
    stars: 567,
    forks: 34,
    watchers: 23,
    lastUpdated: "2024-01-14",
    isPrivate: true,
    provider: "gitlab",
    branches: ["main", "staging"],
    commits: 156,
    issues: 8,
    pullRequests: 2,
  },
]

export default function RepositoriesPage() {
  const [repositories, setRepositories] = useState<Repository[]>(mockRepositories)
  const [searchTerm, setSearchTerm] = useState("")
  const [filterLanguage, setFilterLanguage] = useState("all")
  const [filterProvider, setFilterProvider] = useState("all")
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [newRepoUrl, setNewRepoUrl] = useState("")
  const [selectedProvider, setSelectedProvider] = useState<"github" | "gitlab" | "bitbucket">("github")
  const [isLoading, setIsLoading] = useState(false)

  const filteredRepositories = repositories.filter((repo) => {
    const matchesSearch =
      repo.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      repo.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesLanguage = filterLanguage === "all" || repo.language === filterLanguage
    const matchesProvider = filterProvider === "all" || repo.provider === filterProvider
    return matchesSearch && matchesLanguage && matchesProvider
  })

  const languages = Array.from(new Set(repositories.map((repo) => repo.language)))
  const providers = Array.from(new Set(repositories.map((repo) => repo.provider)))

  const handleAddRepository = async () => {
    if (!newRepoUrl.trim()) return

    setIsLoading(true)
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000))

      const newRepo: Repository = {
        id: Date.now().toString(),
        name: newRepoUrl.split("/").pop() || "new-repo",
        description: "Newly added repository",
        url: newRepoUrl,
        language: "JavaScript",
        stars: 0,
        forks: 0,
        watchers: 0,
        lastUpdated: new Date().toISOString().split("T")[0],
        isPrivate: false,
        provider: selectedProvider,
        branches: ["main"],
        commits: 0,
        issues: 0,
        pullRequests: 0,
      }

      setRepositories((prev) => [...prev, newRepo])
      setNewRepoUrl("")
      setIsAddDialogOpen(false)
      toast({
        title: "Repository Added",
        description: "Repository has been successfully connected to the community.",
      })
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to add repository. Please try again.",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  const handleSyncRepository = async (repoId: string) => {
    setIsLoading(true)
    try {
      await new Promise((resolve) => setTimeout(resolve, 1000))
      toast({
        title: "Repository Synced",
        description: "Repository data has been updated successfully.",
      })
    } catch (error) {
      toast({
        title: "Sync Failed",
        description: "Failed to sync repository. Please try again.",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="container mx-auto p-6 space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Repository Integration</h1>
          <p className="text-muted-foreground">Connect and manage your code repositories</p>
        </div>
        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="w-4 h-4 mr-2" />
              Add Repository
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Add Repository</DialogTitle>
              <DialogDescription>Connect a repository from GitHub, GitLab, or Bitbucket</DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label htmlFor="provider">Provider</Label>
                <Select value={selectedProvider} onValueChange={(value: any) => setSelectedProvider(value)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="github">GitHub</SelectItem>
                    <SelectItem value="gitlab">GitLab</SelectItem>
                    <SelectItem value="bitbucket">Bitbucket</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="url">Repository URL</Label>
                <Input
                  id="url"
                  placeholder="https://github.com/username/repository"
                  value={newRepoUrl}
                  onChange={(e) => setNewRepoUrl(e.target.value)}
                />
              </div>
              <Button onClick={handleAddRepository} disabled={isLoading} className="w-full">
                {isLoading ? "Adding..." : "Add Repository"}
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="flex gap-4 items-center">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
          <Input
            placeholder="Search repositories..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
        <Select value={filterLanguage} onValueChange={setFilterLanguage}>
          <SelectTrigger className="w-40">
            <SelectValue placeholder="Language" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Languages</SelectItem>
            {languages.map((lang) => (
              <SelectItem key={lang} value={lang}>
                {lang}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select value={filterProvider} onValueChange={setFilterProvider}>
          <SelectTrigger className="w-40">
            <SelectValue placeholder="Provider" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Providers</SelectItem>
            {providers.map((provider) => (
              <SelectItem key={provider} value={provider}>
                {provider.charAt(0).toUpperCase() + provider.slice(1)}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filteredRepositories.map((repo) => (
          <Card key={repo.id} className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <CardTitle className="flex items-center gap-2">
                    <GitBranch className="w-4 h-4" />
                    {repo.name}
                    {repo.isPrivate && <Badge variant="secondary">Private</Badge>}
                  </CardTitle>
                  <CardDescription className="mt-2">{repo.description}</CardDescription>
                </div>
                <Badge variant="outline">{repo.provider}</Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                <div className="flex items-center gap-1">
                  <Star className="w-4 h-4" />
                  {repo.stars}
                </div>
                <div className="flex items-center gap-1">
                  <GitFork className="w-4 h-4" />
                  {repo.forks}
                </div>
                <div className="flex items-center gap-1">
                  <Eye className="w-4 h-4" />
                  {repo.watchers}
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Language:</span>
                  <Badge variant="outline">{repo.language}</Badge>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Commits:</span>
                  <span>{repo.commits}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Issues:</span>
                  <span>{repo.issues}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Pull Requests:</span>
                  <span>{repo.pullRequests}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Last Updated:</span>
                  <span>{repo.lastUpdated}</span>
                </div>
              </div>

              <div className="flex gap-2">
                <Button variant="outline" size="sm" asChild className="flex-1">
                  <a href={repo.url} target="_blank" rel="noopener noreferrer">
                    <ExternalLink className="w-4 h-4 mr-2" />
                    View
                  </a>
                </Button>
                <Button variant="outline" size="sm" onClick={() => handleSyncRepository(repo.id)} disabled={isLoading}>
                  <Sync className="w-4 h-4" />
                </Button>
                <Button variant="outline" size="sm">
                  <Settings className="w-4 h-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredRepositories.length === 0 && (
        <div className="text-center py-12">
          <GitBranch className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
          <h3 className="text-lg font-semibold mb-2">No repositories found</h3>
          <p className="text-muted-foreground mb-4">
            {searchTerm || filterLanguage !== "all" || filterProvider !== "all"
              ? "Try adjusting your search or filters"
              : "Connect your first repository to get started"}
          </p>
          <Button onClick={() => setIsAddDialogOpen(true)}>
            <Plus className="w-4 h-4 mr-2" />
            Add Repository
          </Button>
        </div>
      )}
    </div>
  )
}
