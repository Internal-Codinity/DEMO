"use client"

import { useState } from "react"
import {
  Folder,
  File,
  FileCode,
  FileText,
  GitBranch,
  Play,
  Terminal,
  Eye,
  Settings,
  Download,
  ChevronRight,
  ChevronDown,
  MoreHorizontal,
  Plus,
  Search,
  RefreshCw,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ScrollArea } from "@/components/ui/scroll-area"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

// Sample file structure
const fileStructure = [
  {
    name: "src",
    type: "folder",
    children: [
      {
        name: "components",
        type: "folder",
        children: [
          { name: "Button.tsx", type: "file", icon: <FileCode className="h-4 w-4" /> },
          { name: "Card.tsx", type: "file", icon: <FileCode className="h-4 w-4" /> },
          { name: "Input.tsx", type: "file", icon: <FileCode className="h-4 w-4" /> },
        ],
      },
      {
        name: "pages",
        type: "folder",
        children: [
          { name: "index.tsx", type: "file", icon: <FileCode className="h-4 w-4" /> },
          { name: "about.tsx", type: "file", icon: <FileCode className="h-4 w-4" /> },
          { name: "dashboard.tsx", type: "file", icon: <FileCode className="h-4 w-4" /> },
        ],
      },
      { name: "App.tsx", type: "file", icon: <FileCode className="h-4 w-4" /> },
      { name: "index.tsx", type: "file", icon: <FileCode className="h-4 w-4" /> },
    ],
  },
  {
    name: "public",
    type: "folder",
    children: [
      { name: "favicon.ico", type: "file", icon: <File className="h-4 w-4" /> },
      { name: "logo.svg", type: "file", icon: <File className="h-4 w-4" /> },
    ],
  },
  { name: "package.json", type: "file", icon: <FileText className="h-4 w-4" /> },
  { name: "tsconfig.json", type: "file", icon: <FileText className="h-4 w-4" /> },
  { name: "README.md", type: "file", icon: <FileText className="h-4 w-4" /> },
]

// Sample code content
const sampleCode = `import React from 'react';
import { Button } from './components/Button';

function App() {
  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">
        Hello, DevOS!
      </h1>
      <p className="mb-4">
        This is a sample React application.
      </p>
      <Button>Click Me</Button>
    </div>
  );
}

export default App;
`

export function ProjectView() {
  const [expandedFolders, setExpandedFolders] = useState<Record<string, boolean>>({
    src: true,
    "src/components": true,
  })
  const [selectedFile, setSelectedFile] = useState<string | null>("src/App.tsx")
  const [activeTab, setActiveTab] = useState<"editor" | "preview">("editor")

  const toggleFolder = (path: string) => {
    setExpandedFolders((prev) => ({
      ...prev,
      [path]: !prev[path],
    }))
  }

  const renderFileTree = (items: any[], basePath = "") => {
    return items.map((item) => {
      const path = basePath ? `${basePath}/${item.name}` : item.name

      if (item.type === "folder") {
        const isExpanded = expandedFolders[path] || false

        return (
          <div key={path}>
            <button
              className="flex w-full items-center gap-1 rounded-md px-2 py-1 text-left hover:bg-secondary"
              onClick={() => toggleFolder(path)}
            >
              {isExpanded ? (
                <ChevronDown className="h-3.5 w-3.5 text-muted-foreground" />
              ) : (
                <ChevronRight className="h-3.5 w-3.5 text-muted-foreground" />
              )}
              <Folder className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm">{item.name}</span>
            </button>

            {isExpanded && item.children && <div className="ml-4">{renderFileTree(item.children, path)}</div>}
          </div>
        )
      } else {
        return (
          <button
            key={path}
            className={`flex w-full items-center gap-1 rounded-md px-2 py-1 text-left hover:bg-secondary ${
              selectedFile === path ? "bg-secondary" : ""
            }`}
            onClick={() => setSelectedFile(path)}
          >
            <div className="w-3.5" />
            {item.icon}
            <span className="text-sm">{item.name}</span>
          </button>
        )
      }
    })
  }

  return (
    <div className="flex h-full">
      {/* File Explorer */}
      <div className="w-64 border-r border-border">
        <div className="flex h-10 items-center justify-between border-b border-border px-3">
          <h3 className="text-sm font-medium">Explorer</h3>
          <div className="flex gap-1">
            <Button variant="ghost" size="icon" className="h-6 w-6">
              <Plus className="h-3.5 w-3.5" />
            </Button>
            <Button variant="ghost" size="icon" className="h-6 w-6">
              <RefreshCw className="h-3.5 w-3.5" />
            </Button>
            <Button variant="ghost" size="icon" className="h-6 w-6">
              <Search className="h-3.5 w-3.5" />
            </Button>
          </div>
        </div>

        <ScrollArea className="h-[calc(100%-2.5rem)]">
          <div className="p-2">{renderFileTree(fileStructure)}</div>
        </ScrollArea>
      </div>

      {/* Editor Area */}
      <div className="flex flex-1 flex-col">
        <div className="flex h-10 items-center border-b border-border px-3">
          <Tabs value={activeTab} onValueChange={(value) => setActiveTab(value as any)} className="w-full">
            <div className="flex items-center justify-between">
              <TabsList className="h-7 bg-transparent">
                <TabsTrigger value="editor" className="h-6 data-[state=active]:bg-secondary">
                  <FileCode className="mr-2 h-3.5 w-3.5" />
                  Editor
                </TabsTrigger>
                <TabsTrigger value="preview" className="h-6 data-[state=active]:bg-secondary">
                  <Eye className="mr-2 h-3.5 w-3.5" />
                  Preview
                </TabsTrigger>
              </TabsList>

              <div className="flex gap-1">
                <Button variant="ghost" size="icon" className="h-7 w-7">
                  <Play className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="icon" className="h-7 w-7">
                  <Terminal className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="icon" className="h-7 w-7">
                  <GitBranch className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="icon" className="h-7 w-7">
                  <Settings className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="icon" className="h-7 w-7">
                  <Download className="h-4 w-4" />
                </Button>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon" className="h-7 w-7">
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem>New File</DropdownMenuItem>
                    <DropdownMenuItem>Save</DropdownMenuItem>
                    <DropdownMenuItem>Format Code</DropdownMenuItem>
                    <DropdownMenuItem>Share</DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </div>
          </Tabs>
        </div>

        <div className="flex h-10 items-center border-b border-border bg-muted/30 px-3">
          <div className="flex items-center gap-1 text-sm text-muted-foreground">
            <span>src</span>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="font-medium text-foreground">App.tsx</span>
          </div>
        </div>

        <TabsContent value="editor" className="flex-1 m-0 p-0">
          <div className="h-full">
            <pre className="code-area h-full overflow-auto p-4 text-sm">
              <code>{sampleCode}</code>
            </pre>
          </div>
        </TabsContent>

        <TabsContent value="preview" className="flex-1 m-0 p-0">
          <div className="flex h-full items-center justify-center bg-white">
            <Card className="w-[500px] bg-white text-black">
              <CardContent className="p-6">
                <h1 className="text-2xl font-bold mb-4">Hello, DevOS!</h1>
                <p className="mb-4">This is a sample React application.</p>
                <button className="bg-blue-500 text-white px-4 py-2 rounded">Click Me</button>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </div>
    </div>
  )
}
