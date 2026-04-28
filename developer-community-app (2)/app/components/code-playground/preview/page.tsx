"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Play, Copy } from "lucide-react"
import { toast } from "@/components/ui/use-toast"
import { Toaster } from "@/components/ui/toaster"

const languages = [
  { value: "javascript", label: "JavaScript" },
  { value: "python", label: "Python" },
  { value: "java", label: "Java" },
]

const sampleCode = `function greet() {
  console.log("Hello, world!");
}

greet();`

export default function CodePlaygroundPreview() {
  const [language, setLanguage] = useState<string>("javascript")

  const handleRun = () => {
    toast({
      title: "Code executed",
      description: "Output: Hello, world!",
    })
  }

  const handleCopy = () => {
    navigator.clipboard.writeText(sampleCode)
    toast({
      title: "Code copied",
      description: "Code has been copied to clipboard",
    })
  }

  return (
    <div className="flex flex-col gap-4 p-4 max-w-3xl mx-auto">
      <Toaster />
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold">Code Playground</h3>
        <div className="flex items-center gap-2">
          <Select value={language} onValueChange={setLanguage}>
            <SelectTrigger className="w-[150px]">
              <SelectValue placeholder="Language" />
            </SelectTrigger>
            <SelectContent>
              {languages.map((lang) => (
                <SelectItem key={lang.value} value={lang.value}>
                  {lang.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Button size="sm" onClick={handleRun}>
            <Play className="mr-2 h-4 w-4" />
            Run
          </Button>
        </div>
      </div>

      <div className="border rounded-md p-3">
        <div className="bg-muted rounded-md p-3 font-mono text-sm relative">
          <Button variant="ghost" size="icon" className="absolute top-2 right-2 h-6 w-6" onClick={handleCopy}>
            <Copy className="h-3 w-3" />
          </Button>
          <pre>{sampleCode}</pre>
        </div>
      </div>

      <div className="border rounded-md p-3">
        <h4 className="text-sm font-medium mb-2">Output</h4>
        <div className="bg-muted rounded-md p-3 font-mono text-sm">
          <pre>Hello, world!</pre>
        </div>
      </div>
    </div>
  )
}
