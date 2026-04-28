"use client"

import { useState, useEffect, useRef } from "react"
import { Play, Copy, Code, Maximize2, Minimize2, Save, Share2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { toast } from "@/components/ui/use-toast"

interface EnhancedInteractiveCodeEditorProps {
  initialCode: string
  language: string
  title?: string
  readOnly?: boolean
  showPreview?: boolean
  height?: string
  onCodeChange?: (code: string) => void
  onSave?: (code: string) => void
}

export default function EnhancedInteractiveCodeEditor({
  initialCode,
  language,
  title = "Code Editor",
  readOnly = false,
  showPreview = true,
  height = "400px",
  onCodeChange,
  onSave,
}: EnhancedInteractiveCodeEditorProps) {
  const [code, setCode] = useState(initialCode)
  const [output, setOutput] = useState("")
  const [isFullscreen, setIsFullscreen] = useState(false)
  const [theme, setTheme] = useState("vs-dark")
  const [fontSize, setFontSize] = useState("14")
  const [isSaveDialogOpen, setIsSaveDialogOpen] = useState(false)
  const [isShareDialogOpen, setIsShareDialogOpen] = useState(false)
  const [saveTitle, setSaveTitle] = useState(title)
  const [saveDescription, setSaveDescription] = useState("")
  const [saveTags, setSaveTags] = useState("")
  const [shareUrl, setShareUrl] = useState('")etShareUrl] = useState("')
  const editorRef = useRef<HTMLTextAreaElement>(null)

  useEffect(() => {
    if (onCodeChange) {
      onCodeChange(code)
    }
  }, [code, onCodeChange])

  const handleCodeChange = (value: string) => {
    setCode(value)
  }

  const handleRun = () => {
    try {
      // This is a mock implementation
      // In a real app, you would use a sandboxed environment or API
      setOutput(`Running ${language} code...
      
// Mock output for demonstration purposes
> Console output would appear here
> Any errors would be shown in red
> Results would be displayed below

✅ Code executed successfully!`)

      toast({
        title: "Code executed",
        description: "Your code ran successfully",
      })
    } catch (error) {
      setOutput(`Error: ${error}`)
      toast({
        title: "Execution failed",
        description: "There was an error running your code",
        variant: "destructive",
      })
    }
  }

  const handleCopy = () => {
    navigator.clipboard.writeText(code)
    toast({
      title: "Copied to clipboard",
      description: "Code has been copied to your clipboard",
    })
  }

  const handleDownload = () => {
    const element = document.createElement("a")
    const file = new Blob([code], { type: "text/plain" })
    element.href = URL.createObjectURL(file)
    element.download = `code.${language === "javascript" ? "js" : language}`
    document.body.appendChild(element)
    element.click()
    document.body.removeChild(element)

    toast({
      title: "Downloaded",
      description: `File saved as code.${language === "javascript" ? "js" : language}`,
    })
  }

  const toggleFullscreen = () => {
    setIsFullscreen(!isFullscreen)
  }

  const handleSaveSubmit = () => {
    // In a real app, this would make an API call to save the snippet
    console.log("Saving code snippet:", {
      title: saveTitle,
      description: saveDescription,
      tags: saveTags.split(",").map((tag) => tag.trim()),
      code,
      language,
    })

    if (onSave) {
      onSave(code)
    }

    setIsSaveDialogOpen(false)
    toast({
      title: "Snippet saved",
      description: "Your code snippet has been saved to your library",
    })
  }

  const handleShare = () => {
    // Generate a mock share URL
    const mockShareUrl = `https://teachinpublic.com/snippets/${Math.random().toString(36).substring(2, 10)}`
    setShareUrl(mockShareUrl)
    setIsShareDialogOpen(true)
  }

  const copyShareUrl = () => {
    navigator.clipboard.writeText(shareUrl)
    toast({
      title: "Link copied",
      description: "Share link has been copied to your clipboard",
    })
  }

  return (
    <Card
      className={`border border-border ${
        isFullscreen ? "fixed inset-0 z-50 m-0 h-screen w-screen rounded-none" : "w-full"
      }`}
    >
      <CardHeader className="flex flex-row items-center justify-between p-4">
        <CardTitle className="text-lg">{title}</CardTitle>
        <div className="flex items-center space-x-2">
          <Select value={theme} onValueChange={setTheme}>
            <SelectTrigger className="w-[120px] h-8">
              <SelectValue placeholder="Theme" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="vs-dark">Dark</SelectItem>
              <SelectItem value="vs-light">Light</SelectItem>
            </SelectContent>
          </Select>
          <Select value={fontSize} onValueChange={setFontSize}>
            <SelectTrigger className="w-[80px] h-8">
              <SelectValue placeholder="Size" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="12">12px</SelectItem>
              <SelectItem value="14">14px</SelectItem>
              <SelectItem value="16">16px</SelectItem>
              <SelectItem value="18">18px</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="ghost" size="icon" onClick={toggleFullscreen}>
            {isFullscreen ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
          </Button>
        </div>
      </CardHeader>
      <CardContent className="p-0">
        <Tabs defaultValue="editor" className="w-full">
          <TabsList className="mx-4 mt-2">
            <TabsTrigger value="editor" className="flex items-center gap-1">
              <Code className="h-4 w-4" />
              Editor
            </TabsTrigger>
            {showPreview && (
              <TabsTrigger value="preview" className="flex items-center gap-1">
                <Play className="h-4 w-4" />
                Output
              </TabsTrigger>
            )}
          </TabsList>
          <TabsContent value="editor" className="m-0">
            <div
              className="border-t border-border p-4"
              style={{ height: isFullscreen ? "calc(100vh - 180px)" : height }}
            >
              {/* In a real implementation, you would use a code editor component like Monaco Editor */}
              <div className="h-full w-full rounded bg-card p-4">
                <pre className="h-full w-full overflow-auto">
                  <code className="text-foreground">
                    <textarea
                      ref={editorRef}
                      value={code}
                      onChange={(e) => handleCodeChange(e.target.value)}
                      className="h-full w-full resize-none bg-transparent font-mono text-sm focus:outline-none"
                      style={{ fontSize: `${fontSize}px` }}
                      readOnly={readOnly}
                    />
                  </code>
                </pre>
              </div>
            </div>
          </TabsContent>
          {showPreview && (
            <TabsContent value="preview" className="m-0">
              <div
                className="border-t border-border p-4"
                style={{ height: isFullscreen ? "calc(100vh - 180px)" : height }}
              >
                <div className="h-full w-full overflow-auto rounded bg-card p-4 font-mono text-sm text-foreground">
                  {output || "Run the code to see output here"}
                </div>
              </div>
            </TabsContent>
          )}
        </Tabs>
      </CardContent>
      <CardFooter className="flex justify-between p-4">
        <div className="flex items-center text-xs text-muted">
          {language.charAt(0).toUpperCase() + language.slice(1)} • {code.split("\n").length} lines
        </div>
        <div className="flex space-x-2">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm" className="flex items-center gap-1">
                <Save className="h-4 w-4" />
                Save
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={() => setIsSaveDialogOpen(true)}>Save to Library</DropdownMenuItem>
              <DropdownMenuItem onClick={handleDownload}>Download as File</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          <Button variant="outline" size="sm" onClick={handleCopy} className="flex items-center gap-1">
            <Copy className="h-4 w-4" />
            Copy
          </Button>

          <Button variant="outline" size="sm" onClick={handleShare} className="flex items-center gap-1">
            <Share2 className="h-4 w-4" />
            Share
          </Button>

          {!readOnly && (
            <Button size="sm" onClick={handleRun} className="flex items-center gap-1">
              <Play className="h-4 w-4" />
              Run
            </Button>
          )}
        </div>
      </CardFooter>

      {/* Save Dialog */}
      <Dialog open={isSaveDialogOpen} onOpenChange={setIsSaveDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Save Code Snippet</DialogTitle>
            <DialogDescription>Save this code snippet to your personal library</DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <label htmlFor="snippet-title" className="text-sm font-medium">
                Title
              </label>
              <Input
                id="snippet-title"
                value={saveTitle}
                onChange={(e) => setSaveTitle(e.target.value)}
                placeholder="e.g., React Hooks Example"
              />
            </div>
            <div className="space-y-2">
              <label htmlFor="snippet-description" className="text-sm font-medium">
                Description
              </label>
              <Textarea
                id="snippet-description"
                value={saveDescription}
                onChange={(e) => setSaveDescription(e.target.value)}
                placeholder="Briefly describe what this code does"
                rows={3}
              />
            </div>
            <div className="space-y-2">
              <label htmlFor="snippet-tags" className="text-sm font-medium">
                Tags
              </label>
              <Input
                id="snippet-tags"
                value={saveTags}
                onChange={(e) => setSaveTags(e.target.value)}
                placeholder="react, hooks, javascript (comma separated)"
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsSaveDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleSaveSubmit}>Save</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Share Dialog */}
      <Dialog open={isShareDialogOpen} onOpenChange={setIsShareDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Share Code Snippet</DialogTitle>
            <DialogDescription>Share this code snippet with others</DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <label htmlFor="share-url" className="text-sm font-medium">
                Share Link
              </label>
              <div className="flex items-center space-x-2">
                <Input id="share-url" value={shareUrl} readOnly className="flex-1" />
                <Button variant="outline" size="sm" onClick={copyShareUrl}>
                  <Copy className="h-4 w-4" />
                </Button>
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Share on Social Media</label>
              <div className="flex space-x-2">
                <Button variant="outline" className="flex-1">
                  Twitter
                </Button>
                <Button variant="outline" className="flex-1">
                  LinkedIn
                </Button>
                <Button variant="outline" className="flex-1">
                  Facebook
                </Button>
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Embed</label>
              <Textarea
                readOnly
                value={`<iframe src="${shareUrl}/embed" width="100%" height="400" frameborder="0"></iframe>`}
                rows={3}
              />
            </div>
          </div>
          <DialogFooter>
            <Button onClick={() => setIsShareDialogOpen(false)}>Close</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </Card>
  )
}
