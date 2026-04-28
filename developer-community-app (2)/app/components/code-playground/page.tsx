"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Play, Download, Share2, Copy, Save } from "lucide-react"
import { toast } from "@/components/ui/use-toast"
import { Toaster } from "@/components/ui/toaster"

const languageOptions = [
  { value: "javascript", label: "JavaScript" },
  { value: "typescript", label: "TypeScript" },
  { value: "python", label: "Python" },
  { value: "java", label: "Java" },
  { value: "csharp", label: "C#" },
  { value: "cpp", label: "C++" },
  { value: "go", label: "Go" },
  { value: "rust", label: "Rust" },
  { value: "html", label: "HTML" },
  { value: "css", label: "CSS" },
]

// Sample code snippets for different languages
const codeSnippets: Record<string, string> = {
  javascript: `// JavaScript Example
function fibonacci(n) {
  if (n <= 1) return n;
  return fibonacci(n - 1) + fibonacci(n - 2);
}

// Calculate and print the first 10 Fibonacci numbers
for (let i = 0; i < 10; i++) {
  console.log(fibonacci(i));
}`,
  typescript: `// TypeScript Example
function fibonacci(n: number): number {
  if (n <= 1) return n;
  return fibonacci(n - 1) + fibonacci(n - 2);
}

// Calculate and print the first 10 Fibonacci numbers
for (let i = 0; i < 10; i++) {
  console.log(fibonacci(i));
}`,
  python: `# Python Example
def fibonacci(n):
    if n <= 1:
        return n
    return fibonacci(n - 1) + fibonacci(n - 2)

# Calculate and print the first 10 Fibonacci numbers
for i in range(10):
    print(fibonacci(i))`,
  java: `// Java Example
public class Fibonacci {
    public static int fibonacci(int n) {
        if (n <= 1) return n;
        return fibonacci(n - 1) + fibonacci(n - 2);
    }
    
    public static void main(String[] args) {
        // Calculate and print the first 10 Fibonacci numbers
        for (int i = 0; i < 10; i++) {
            System.out.println(fibonacci(i));
        }
    }
}`,
  csharp: `// C# Example
using System;

class Program {
    static int Fibonacci(int n) {
        if (n <= 1) return n;
        return Fibonacci(n - 1) + Fibonacci(n - 2);
    }
    
    static void Main() {
        // Calculate and print the first 10 Fibonacci numbers
        for (int i = 0; i < 10; i++) {
            Console.WriteLine(Fibonacci(i));
        }
    }
}`,
  cpp: `// C++ Example
#include <iostream>

int fibonacci(int n) {
    if (n <= 1) return n;
    return fibonacci(n - 1) + fibonacci(n - 2);
}

int main() {
    // Calculate and print the first 10 Fibonacci numbers
    for (int i = 0; i < 10; i++) {
        std::cout << fibonacci(i) << std::endl;
    }
    return 0;
}`,
  go: `// Go Example
package main

import "fmt"

func fibonacci(n int) int {
    if n <= 1 {
        return n
    }
    return fibonacci(n-1) + fibonacci(n-2)
}

func main() {
    // Calculate and print the first 10 Fibonacci numbers
    for i := 0; i < 10; i++ {
        fmt.Println(fibonacci(i))
    }
}`,
  rust: `// Rust Example
fn fibonacci(n: u32) -> u32 {
    if (n <= 1) {
        return n;
    }
    fibonacci(n - 1) + fibonacci(n - 2)
}

fn main() {
    // Calculate and print the first 10 Fibonacci numbers
    for i in 0..10 {
        println!("{}", fibonacci(i));
    }
}`,
  html: `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Fibonacci Calculator</title>
</head>
<body>
    <h1>Fibonacci Calculator</h1>
    <input type="number" id="input" placeholder="Enter a number">
    <button onclick="calculate()">Calculate</button>
    <p id="result"></p>

    <script>
        function fibonacci(n) {
            if (n <= 1) return n;
            return fibonacci(n - 1) + fibonacci(n - 2);
        }

        function calculate() {
            const input = document.getElementById("input");
            const result = fibonacci(parseInt(input.value));
            document.getElementById("result").textContent = 
                \`Fibonacci(\${input.value}) = \${result}\`;
        }
    </script>
</body>
</html>`,
  css: `/* CSS Example */
body {
    font-family: Arial, sans-serif;
    max-width: 800px;
    margin: 0 auto;
    padding: 20px;
}

h1 {
    color: #333;
    text-align: center;
}

input, button {
    padding: 8px 12px;
    margin: 8px 0;
}

button {
    background-color: #4CAF50;
    color: white;
    border: none;
    cursor: pointer;
    transition: background-color 0.3s;
}

button:hover {
    background-color: #45a049;
}

#result {
    margin-top: 20px;
    padding: 10px;
    border: 1px solid #ddd;
    border-radius: 4px;
}`,
}

// Sample output for different languages
const sampleOutput: Record<string, string> = {
  javascript: `0
1
1
2
3
5
8
13
21
34`,
  typescript: `0
1
1
2
3
5
8
13
21
34`,
  python: `0
1
1
2
3
5
8
13
21
34`,
  java: `0
1
1
2
3
5
8
13
21
34`,
  csharp: `0
1
1
2
3
5
8
13
21
34`,
  cpp: `0
1
1
2
3
5
8
13
21
34`,
  go: `0
1
1
2
3
5
8
13
21
34`,
  rust: `0
1
1
2
3
5
8
13
21
34`,
  html: `Fibonacci calculation will be displayed here after clicking the Calculate button.`,
  css: `CSS doesn't produce output directly, but styles HTML elements.`,
}

export default function CodePlaygroundPage() {
  const [language, setLanguage] = useState<string>("javascript")
  const [code, setCode] = useState<string>(codeSnippets.javascript)
  const [output, setOutput] = useState<string>("")
  const [isRunning, setIsRunning] = useState<boolean>(false)

  useEffect(() => {
    setCode(codeSnippets[language] || "")
  }, [language])

  const handleRun = () => {
    setIsRunning(true)

    // Simulate execution delay
    setTimeout(() => {
      setOutput(sampleOutput[language] || "No output available")
      setIsRunning(false)
    }, 1000)
  }

  const handleCopy = () => {
    navigator.clipboard.writeText(code)
    toast({
      title: "Code Copied",
      description: "Code has been copied to clipboard",
    })
  }

  const handleSave = () => {
    // In a real app, this would save to a database
    toast({
      title: "Code Saved",
      description: "Your code has been saved successfully",
    })
  }

  const handleDownload = () => {
    // Create file extensions based on language
    const extensions: Record<string, string> = {
      javascript: "js",
      typescript: "ts",
      python: "py",
      java: "java",
      csharp: "cs",
      cpp: "cpp",
      go: "go",
      rust: "rs",
      html: "html",
      css: "css",
    }

    const extension = extensions[language] || "txt"
    const filename = `code.${extension}`

    const element = document.createElement("a")
    const file = new Blob([code], { type: "text/plain" })
    element.href = URL.createObjectURL(file)
    element.download = filename
    document.body.appendChild(element)
    element.click()
    document.body.removeChild(element)

    toast({
      title: "Code Downloaded",
      description: `File saved as ${filename}`,
    })
  }

  return (
    <div className="container py-6 space-y-8">
      <Toaster />
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">Code Playground</h1>
          <p className="text-muted-foreground mt-1">Write, run, and share code in multiple programming languages</p>
        </div>
        <div className="flex items-center gap-2">
          <Select value={language} onValueChange={setLanguage}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Select Language" />
            </SelectTrigger>
            <SelectContent>
              {languageOptions.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Button onClick={handleRun} disabled={isRunning}>
            <Play className="mr-2 h-4 w-4" />
            {isRunning ? "Running..." : "Run"}
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="col-span-1">
          <CardHeader className="pb-3">
            <CardTitle>Editor</CardTitle>
            <CardDescription>Write your code here</CardDescription>
          </CardHeader>
          <CardContent>
            <Textarea value={code} onChange={(e) => setCode(e.target.value)} className="font-mono min-h-[400px]" />
          </CardContent>
          <CardFooter className="flex justify-between">
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" onClick={handleCopy}>
                <Copy className="mr-2 h-4 w-4" />
                Copy
              </Button>
              <Button variant="outline" size="sm" onClick={handleSave}>
                <Save className="mr-2 h-4 w-4" />
                Save
              </Button>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" onClick={handleDownload}>
                <Download className="mr-2 h-4 w-4" />
                Download
              </Button>
              <Button variant="outline" size="sm">
                <Share2 className="mr-2 h-4 w-4" />
                Share
              </Button>
            </div>
          </CardFooter>
        </Card>

        <Card className="col-span-1">
          <CardHeader className="pb-3">
            <CardTitle>Output</CardTitle>
            <CardDescription>See the result of your code</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="bg-muted rounded-md p-4 font-mono min-h-[400px] whitespace-pre overflow-auto">
              {isRunning ? "Running..." : output || "Run your code to see the output here"}
            </div>
          </CardContent>
          <CardFooter>
            <Tabs defaultValue="output" className="w-full">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="output">Output</TabsTrigger>
                <TabsTrigger value="console">Console</TabsTrigger>
                <TabsTrigger value="terminal">Terminal</TabsTrigger>
              </TabsList>
            </Tabs>
          </CardFooter>
        </Card>
      </div>

      <div className="space-y-6">
        <h2 className="text-2xl font-bold">Features</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <Card>
            <CardHeader>
              <CardTitle>Multiple Languages</CardTitle>
              <CardDescription>
                Support for JavaScript, TypeScript, Python, Java, C#, C++, Go, Rust, HTML, and CSS
              </CardDescription>
            </CardHeader>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Code Execution</CardTitle>
              <CardDescription>Run your code and see the output in real-time</CardDescription>
            </CardHeader>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Syntax Highlighting</CardTitle>
              <CardDescription>Code editor with syntax highlighting for better readability</CardDescription>
            </CardHeader>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Save & Share</CardTitle>
              <CardDescription>Save your code snippets and share them with others</CardDescription>
            </CardHeader>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Download Code</CardTitle>
              <CardDescription>Download your code as a file with the appropriate extension</CardDescription>
            </CardHeader>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Responsive Design</CardTitle>
              <CardDescription>Works on desktop and mobile devices</CardDescription>
            </CardHeader>
          </Card>
        </div>
      </div>
    </div>
  )
}
