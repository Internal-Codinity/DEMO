"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInput,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarProvider,
} from "@/components/ui/sidebar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  ChevronDown,
  ChevronRight,
  Search,
  Book,
  FileText,
  ExternalLink,
  Copy,
  Check,
  Bookmark,
  ChevronLeft,
} from "lucide-react"

export default function DocumentationPreview() {
  const [copied, setCopied] = useState(false)
  const [bookmarked, setBookmarked] = useState(false)

  const handleCopy = () => {
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const handleBookmark = () => {
    setBookmarked(!bookmarked)
  }

  return (
    <div className="flex min-h-screen bg-background">
      <SidebarProvider defaultOpen={true}>
        <Sidebar className="border-r" variant="sidebar" collapsible="icon">
          <SidebarHeader className="border-b px-4 py-2">
            <h2 className="text-lg font-semibold">API Documentation</h2>
            <div className="relative mt-2">
              <SidebarInput placeholder="Search docs..." />
              <Search className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            </div>
          </SidebarHeader>
          <SidebarContent>
            <SidebarGroup>
              <SidebarGroupLabel>Getting Started</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  <SidebarMenuItem>
                    <SidebarMenuButton>
                      <FileText className="h-4 w-4 mr-2" />
                      <span>Introduction</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                  <SidebarMenuItem>
                    <SidebarMenuButton>
                      <FileText className="h-4 w-4 mr-2" />
                      <span>Installation</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                  <SidebarMenuItem>
                    <SidebarMenuButton>
                      <FileText className="h-4 w-4 mr-2" />
                      <span>Quick Start</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>

            <SidebarGroup>
              <SidebarGroupLabel>API Reference</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  <SidebarMenuItem>
                    <SidebarMenuButton isActive>
                      <Book className="h-4 w-4 mr-2" />
                      <span>Authentication</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>

                  <SidebarMenuItem>
                    <SidebarMenuButton>
                      <ChevronDown className="h-4 w-4 mr-2" />
                      <span>Users</span>
                    </SidebarMenuButton>
                    <SidebarMenuSub>
                      <SidebarMenuSubItem>
                        <SidebarMenuSubButton>
                          <span>List Users</span>
                        </SidebarMenuSubButton>
                      </SidebarMenuSubItem>
                      <SidebarMenuSubItem>
                        <SidebarMenuSubButton>
                          <span>Get User</span>
                        </SidebarMenuSubButton>
                      </SidebarMenuSubItem>
                      <SidebarMenuSubItem>
                        <SidebarMenuSubButton>
                          <span>Create User</span>
                        </SidebarMenuSubButton>
                      </SidebarMenuSubItem>
                      <SidebarMenuSubItem>
                        <SidebarMenuSubButton>
                          <span>Update User</span>
                        </SidebarMenuSubButton>
                      </SidebarMenuSubItem>
                      <SidebarMenuSubItem>
                        <SidebarMenuSubButton>
                          <span>Delete User</span>
                        </SidebarMenuSubButton>
                      </SidebarMenuSubItem>
                    </SidebarMenuSub>
                  </SidebarMenuItem>

                  <SidebarMenuItem>
                    <SidebarMenuButton>
                      <ChevronRight className="h-4 w-4 mr-2" />
                      <span>Projects</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>

                  <SidebarMenuItem>
                    <SidebarMenuButton>
                      <ChevronRight className="h-4 w-4 mr-2" />
                      <span>Tasks</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>

                  <SidebarMenuItem>
                    <SidebarMenuButton>
                      <ChevronRight className="h-4 w-4 mr-2" />
                      <span>Comments</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>

            <SidebarGroup>
              <SidebarGroupLabel>Guides</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  <SidebarMenuItem>
                    <SidebarMenuButton>
                      <FileText className="h-4 w-4 mr-2" />
                      <span>Pagination</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                  <SidebarMenuItem>
                    <SidebarMenuButton>
                      <FileText className="h-4 w-4 mr-2" />
                      <span>Error Handling</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                  <SidebarMenuItem>
                    <SidebarMenuButton>
                      <FileText className="h-4 w-4 mr-2" />
                      <span>Rate Limiting</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          </SidebarContent>
        </Sidebar>

        <div className="flex-1 overflow-auto">
          <div className="container mx-auto py-10 px-4 md:px-8 max-w-4xl">
            <div className="flex items-center justify-between mb-6">
              <div className="space-y-1">
                <h1 className="text-3xl font-bold">Authentication</h1>
                <p className="text-muted-foreground">Learn how to authenticate with our API</p>
              </div>
              <div className="flex items-center gap-2">
                <Button variant="outline" size="icon" onClick={handleBookmark}>
                  <Bookmark className={`h-4 w-4 ${bookmarked ? "fill-current" : ""}`} />
                  <span className="sr-only">Bookmark</span>
                </Button>
                <Button variant="outline" size="sm">
                  <ExternalLink className="h-4 w-4 mr-2" />
                  <span>Open in Playground</span>
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="md:col-span-1 hidden md:block">
                <div className="sticky top-10 space-y-4">
                  <div className="font-medium">On this page</div>
                  <ul className="space-y-2 text-sm">
                    <li>
                      <a href="#overview" className="text-muted-foreground hover:text-foreground">
                        Overview
                      </a>
                    </li>
                    <li>
                      <a href="#api-keys" className="text-primary hover:text-primary/80">
                        API Keys
                      </a>
                    </li>
                    <li>
                      <a href="#oauth" className="text-muted-foreground hover:text-foreground">
                        OAuth 2.0
                      </a>
                    </li>
                    <li>
                      <a href="#jwt" className="text-muted-foreground hover:text-foreground">
                        JWT Authentication
                      </a>
                    </li>
                    <li>
                      <a href="#examples" className="text-muted-foreground hover:text-foreground">
                        Code Examples
                      </a>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="md:col-span-3 space-y-8">
                <section id="overview" className="space-y-4">
                  <h2 className="text-2xl font-bold">Overview</h2>
                  <p>
                    Our API uses API keys to authenticate requests. You can view and manage your API keys in the
                    Dashboard. Your API keys carry many privileges, so be sure to keep them secure! Do not share your
                    secret API keys in publicly accessible areas such as GitHub, client-side code, and so forth.
                  </p>
                  <p>
                    Authentication to the API is performed via HTTP Bearer Authentication. Provide your API key as the
                    bearer token value.
                  </p>
                </section>

                <section id="api-keys" className="space-y-4">
                  <h2 className="text-2xl font-bold">API Keys</h2>
                  <p>All API requests must include your API key in the Authorization header:</p>

                  <div className="relative rounded-md bg-muted p-4">
                    <div className="absolute right-4 top-4 flex items-center gap-1">
                      <Button variant="ghost" size="icon" onClick={handleCopy}>
                        {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                        <span className="sr-only">Copy code</span>
                      </Button>
                    </div>
                    <pre className="text-sm overflow-x-auto">
                      <code>{`Authorization: Bearer YOUR_API_KEY`}</code>
                    </pre>
                  </div>

                  <div className="bg-amber-50 border-l-4 border-amber-500 p-4 dark:bg-amber-950/30">
                    <div className="flex">
                      <div className="flex-shrink-0">
                        <svg className="h-5 w-5 text-amber-500" viewBox="0 0 20 20" fill="currentColor">
                          <path
                            fillRule="evenodd"
                            d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z"
                            clipRule="evenodd"
                          />
                        </svg>
                      </div>
                      <div className="ml-3">
                        <p className="text-sm text-amber-700 dark:text-amber-200">
                          Never share your API keys in public repositories or client-side code.
                        </p>
                      </div>
                    </div>
                  </div>
                </section>

                <section id="examples" className="space-y-4">
                  <h2 className="text-2xl font-bold">Code Examples</h2>
                  <p>Here are examples of how to authenticate with our API in different programming languages:</p>

                  <Tabs defaultValue="curl">
                    <TabsList>
                      <TabsTrigger value="curl">cURL</TabsTrigger>
                      <TabsTrigger value="javascript">JavaScript</TabsTrigger>
                      <TabsTrigger value="python">Python</TabsTrigger>
                      <TabsTrigger value="go">Go</TabsTrigger>
                    </TabsList>

                    <TabsContent value="curl" className="mt-4">
                      <div className="relative rounded-md bg-muted p-4">
                        <div className="absolute right-4 top-4 flex items-center gap-1">
                          <Button variant="ghost" size="icon" onClick={handleCopy}>
                            {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                            <span className="sr-only">Copy code</span>
                          </Button>
                        </div>
                        <pre className="text-sm overflow-x-auto">
                          <code>{`curl https://api.example.com/v1/users \\
  -H "Authorization: Bearer YOUR_API_KEY"`}</code>
                        </pre>
                      </div>
                    </TabsContent>

                    <TabsContent value="javascript" className="mt-4">
                      <div className="relative rounded-md bg-muted p-4">
                        <div className="absolute right-4 top-4 flex items-center gap-1">
                          <Button variant="ghost" size="icon" onClick={handleCopy}>
                            {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                            <span className="sr-only">Copy code</span>
                          </Button>
                        </div>
                        <pre className="text-sm overflow-x-auto">
                          <code>{`const response = await fetch('https://api.example.com/v1/users', {
  headers: {
    'Authorization': 'Bearer YOUR_API_KEY'
  }
});

const data = await response.json();`}</code>
                        </pre>
                      </div>
                    </TabsContent>

                    <TabsContent value="python" className="mt-4">
                      <div className="relative rounded-md bg-muted p-4">
                        <div className="absolute right-4 top-4 flex items-center gap-1">
                          <Button variant="ghost" size="icon" onClick={handleCopy}>
                            {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                            <span className="sr-only">Copy code</span>
                          </Button>
                        </div>
                        <pre className="text-sm overflow-x-auto">
                          <code>{`import requests

headers = {
    'Authorization': 'Bearer YOUR_API_KEY'
}

response = requests.get('https://api.example.com/v1/users', headers=headers)
data = response.json()`}</code>
                        </pre>
                      </div>
                    </TabsContent>

                    <TabsContent value="go" className="mt-4">
                      <div className="relative rounded-md bg-muted p-4">
                        <div className="absolute right-4 top-4 flex items-center gap-1">
                          <Button variant="ghost" size="icon" onClick={handleCopy}>
                            {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                            <span className="sr-only">Copy code</span>
                          </Button>
                        </div>
                        <pre className="text-sm overflow-x-auto">
                          <code>{`package main

import (
    "fmt"
    "net/http"
    "io/ioutil"
)

func main() {
    req, _ := http.NewRequest("GET", "https://api.example.com/v1/users", nil)
    req.Header.Add("Authorization", "Bearer YOUR_API_KEY")
    
    client := &http.Client{}
    resp, err := client.Do(req)
    if err != nil {
        panic(err)
    }
    defer resp.Body.Close()
    
    body, _ := ioutil.ReadAll(resp.Body)
    fmt.Println(string(body))
}`}</code>
                        </pre>
                      </div>
                    </TabsContent>
                  </Tabs>
                </section>

                <div className="border-t pt-6 flex items-center justify-between text-sm">
                  <Button variant="link" className="gap-1">
                    <ChevronLeft className="h-4 w-4" />
                    <span>Quick Start</span>
                  </Button>
                  <Button variant="link" className="gap-1">
                    <span>OAuth 2.0</span>
                    <ChevronRight className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </SidebarProvider>
    </div>
  )
}
