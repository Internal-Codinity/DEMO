"use client"

import { useState, useEffect } from "react"
import { Play, Copy, Download, Code, Maximize2, Minimize2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

interface InteractiveCodeEditorProps {
  initialCode: string
  language: string
  title?: string
  readOnly?: boolean
  showPreview?: boolean
  height?: string
  onCodeChange?: (code: string) => void
}

export default function InteractiveCodeEditor({
  initialCode,
  language,
  title = "Code Editor",
  readOnly = false,
  showPreview = true,
  height = "400px",
  onCodeChange,
}: InteractiveCodeEditorProps) {
  const [code, setCode] = useState(initialCode)
  const [output, setOutput] = useState("")
  const [isFullscreen, setIsFullscreen] = useState(false)
  const [theme, setTheme] = useState("vs-dark")
  const [fontSize, setFontSize] = useState("14")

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
    } catch (error) {
      setOutput(`Error: ${error}`)
    }
  }

  const handleCopy = () => {
    navigator.clipboard.writeText(code)
  }

  const handleDownload = () => {
    const element = document.createElement("a")
    const file = new Blob([code], { type: "text/plain" })
    element.href = URL.createObjectURL(file)
    element.download = `code.${language === "javascript" ? "js" : language}`
    document.body.appendChild(element)
    element.click()
    document.body.removeChild(element)
  }

  const toggleFullscreen = () => {
    setIsFullscreen(!isFullscreen)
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
          <Button variant="outline" size="sm" onClick={handleCopy} className="flex items-center gap-1">
            <Copy className="h-4 w-4" />
            Copy
          </Button>
          <Button variant="outline" size="sm" onClick={handleDownload} className="flex items-center gap-1">
            <Download className="h-4 w-4" />
            Download
          </Button>
          {!readOnly && (
            <Button size="sm" onClick={handleRun} className="flex items-center gap-1">
              <Play className="h-4 w-4" />
              Run
            </Button>
          )}
        </div>
      </CardFooter>
    </Card>
  )
}
