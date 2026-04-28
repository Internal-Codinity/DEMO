import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Download, ExternalLink, Terminal, Code, Webhook, Zap, Laptop, Puzzle } from "lucide-react"

export default function ToolsPage() {
  const cliCommands = [
    {
      command: "company init",
      description: "Initialize a new project with our SDK",
    },
    {
      command: "company login",
      description: "Log in to your account",
    },
    {
      command: "company deploy",
      description: "Deploy your application",
    },
    {
      command: "company logs",
      description: "View logs from your application",
    },
    {
      command: "company webhooks:list",
      description: "List all webhooks",
    },
    {
      command: "company webhooks:create",
      description: "Create a new webhook",
    },
  ]

  return (
    <div className="container mx-auto py-8 px-4">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-4">Developer Tools</h1>
        <p className="text-xl text-muted-foreground">Tools and utilities to enhance your development workflow</p>
      </div>

      <div className="space-y-12">
        <div>
          <h2 className="text-2xl font-bold mb-6">Command Line Interface</h2>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="flex items-center">
                      <Terminal className="mr-2 h-5 w-5" />
                      Company CLI
                    </CardTitle>
                    <Badge variant="outline">v2.1.0</Badge>
                  </div>
                  <CardDescription>A powerful command-line interface for interacting with our platform</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <h3 className="text-sm font-medium mb-2">Installation</h3>
                      <div className="bg-muted p-3 rounded-md">
                        <code className="text-sm">npm install -g @company/cli</code>
                      </div>
                    </div>

                    <div>
                      <h3 className="text-sm font-medium mb-2">Common Commands</h3>
                      <div className="space-y-2">
                        {cliCommands.map((cmd) => (
                          <div key={cmd.command} className="flex items-start">
                            <code className="bg-muted px-2 py-1 rounded text-sm min-w-[180px]">{cmd.command}</code>
                            <span className="text-sm ml-3 text-muted-foreground">{cmd.description}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
                <CardFooter>
                  <div className="flex gap-2 w-full">
                    <Button className="flex-1" asChild>
                      <a href="#">
                        <Download className="mr-2 h-4 w-4" />
                        Download CLI
                      </a>
                    </Button>
                    <Button variant="outline" className="flex-1" asChild>
                      <a href="#">CLI Documentation</a>
                    </Button>
                  </div>
                </CardFooter>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>CLI Features</CardTitle>
                <CardDescription>Key capabilities of our CLI tool</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <Zap className="h-5 w-5 mr-2 text-amber-500 shrink-0" />
                    <div>
                      <span className="font-medium">Project Scaffolding</span>
                      <p className="text-sm text-muted-foreground">
                        Generate new projects with best practices built-in
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start">
                    <Terminal className="h-5 w-5 mr-2 text-green-500 shrink-0" />
                    <div>
                      <span className="font-medium">API Interaction</span>
                      <p className="text-sm text-muted-foreground">Make API calls directly from your terminal</p>
                    </div>
                  </li>
                  <li className="flex items-start">
                    <Webhook className="h-5 w-5 mr-2 text-purple-500 shrink-0" />
                    <div>
                      <span className="font-medium">Webhook Management</span>
                      <p className="text-sm text-muted-foreground">Create, list, and test webhooks easily</p>
                    </div>
                  </li>
                  <li className="flex items-start">
                    <Code className="h-5 w-5 mr-2 text-blue-500 shrink-0" />
                    <div>
                      <span className="font-medium">Code Generation</span>
                      <p className="text-sm text-muted-foreground">Generate code snippets for common tasks</p>
                    </div>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>

        <div>
          <h2 className="text-2xl font-bold mb-6">IDE Extensions & Plugins</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>VS Code Extension</CardTitle>
                  <Badge variant="outline">v1.3.0</Badge>
                </div>
                <CardDescription>Enhance your development experience in Visual Studio Code</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-start">
                    <Code className="h-5 w-5 mr-2 text-blue-500 shrink-0" />
                    <div>
                      <span className="font-medium">Code Snippets</span>
                      <p className="text-sm text-muted-foreground">Quick access to common code patterns</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <Terminal className="h-5 w-5 mr-2 text-green-500 shrink-0" />
                    <div>
                      <span className="font-medium">Integrated Terminal</span>
                      <p className="text-sm text-muted-foreground">Run CLI commands without leaving VS Code</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <Zap className="h-5 w-5 mr-2 text-amber-500 shrink-0" />
                    <div>
                      <span className="font-medium">API Explorer</span>
                      <p className="text-sm text-muted-foreground">Browse and test API endpoints</p>
                    </div>
                  </div>
                </div>
              </CardContent>
              <CardFooter>
                <Button className="w-full" asChild>
                  <a href="#" target="_blank" rel="noopener noreferrer">
                    Install Extension
                  </a>
                </Button>
              </CardFooter>
            </Card>

            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>IntelliJ Plugin</CardTitle>
                  <Badge variant="outline">v1.1.0</Badge>
                </div>
                <CardDescription>Enhance your development experience in IntelliJ IDEA</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-start">
                    <Code className="h-5 w-5 mr-2 text-blue-500 shrink-0" />
                    <div>
                      <span className="font-medium">Code Completion</span>
                      <p className="text-sm text-muted-foreground">Intelligent suggestions for our SDK</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <Laptop className="h-5 w-5 mr-2 text-purple-500 shrink-0" />
                    <div>
                      <span className="font-medium">Project Templates</span>
                      <p className="text-sm text-muted-foreground">Create new projects with our SDK pre-configured</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <Webhook className="h-5 w-5 mr-2 text-green-500 shrink-0" />
                    <div>
                      <span className="font-medium">Webhook Testing</span>
                      <p className="text-sm text-muted-foreground">Test webhooks directly from your IDE</p>
                    </div>
                  </div>
                </div>
              </CardContent>
              <CardFooter>
                <Button className="w-full" asChild>
                  <a href="#" target="_blank" rel="noopener noreferrer">
                    Install Plugin
                  </a>
                </Button>
              </CardFooter>
            </Card>

            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>Browser Extensions</CardTitle>
                  <div className="flex gap-1">
                    <Badge variant="outline">Chrome</Badge>
                    <Badge variant="outline">Firefox</Badge>
                  </div>
                </div>
                <CardDescription>Enhance your browser experience with our extensions</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-start">
                    <Zap className="h-5 w-5 mr-2 text-amber-500 shrink-0" />
                    <div>
                      <span className="font-medium">API Debugger</span>
                      <p className="text-sm text-muted-foreground">Inspect API requests and responses</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <Puzzle className="h-5 w-5 mr-2 text-blue-500 shrink-0" />
                    <div>
                      <span className="font-medium">Quick Access</span>
                      <p className="text-sm text-muted-foreground">Access your dashboard and tools with one click</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <Webhook className="h-5 w-5 mr-2 text-purple-500 shrink-0" />
                    <div>
                      <span className="font-medium">Webhook Simulator</span>
                      <p className="text-sm text-muted-foreground">Simulate webhook events in your browser</p>
                    </div>
                  </div>
                </div>
              </CardContent>
              <CardFooter className="flex gap-2">
                <Button variant="outline" className="flex-1" asChild>
                  <a href="#" target="_blank" rel="noopener noreferrer">
                    Chrome
                  </a>
                </Button>
                <Button variant="outline" className="flex-1" asChild>
                  <a href="#" target="_blank" rel="noopener noreferrer">
                    Firefox
                  </a>
                </Button>
              </CardFooter>
            </Card>
          </div>
        </div>

        <div>
          <h2 className="text-2xl font-bold mb-6">Developer Utilities</h2>
          <Tabs defaultValue="api-explorer">
            <TabsList className="grid w-full grid-cols-3 mb-6">
              <TabsTrigger value="api-explorer">API Explorer</TabsTrigger>
              <TabsTrigger value="webhook-tester">Webhook Tester</TabsTrigger>
              <TabsTrigger value="code-generator">Code Generator</TabsTrigger>
            </TabsList>

            <TabsContent value="api-explorer">
              <Card>
                <CardHeader>
                  <CardTitle>API Explorer</CardTitle>
                  <CardDescription>Interactive tool to explore and test our API endpoints</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="aspect-video bg-muted rounded-md flex items-center justify-center">
                    <div className="text-center">
                      <Code className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                      <p className="text-muted-foreground">API Explorer Preview</p>
                    </div>
                  </div>

                  <div className="mt-6 space-y-4">
                    <h3 className="text-lg font-medium">Features</h3>
                    <ul className="space-y-2">
                      <li className="flex items-start">
                        <div className="h-5 w-5 rounded-full bg-green-500/20 text-green-500 flex items-center justify-center mr-2 shrink-0">
                          <span className="text-xs">✓</span>
                        </div>
                        <span>Interactive API documentation with live examples</span>
                      </li>
                      <li className="flex items-start">
                        <div className="h-5 w-5 rounded-full bg-green-500/20 text-green-500 flex items-center justify-center mr-2 shrink-0">
                          <span className="text-xs">✓</span>
                        </div>
                        <span>Test API endpoints with your own API key</span>
                      </li>
                      <li className="flex items-start">
                        <div className="h-5 w-5 rounded-full bg-green-500/20 text-green-500 flex items-center justify-center mr-2 shrink-0">
                          <span className="text-xs">✓</span>
                        </div>
                        <span>Generate code snippets in multiple languages</span>
                      </li>
                      <li className="flex items-start">
                        <div className="h-5 w-5 rounded-full bg-green-500/20 text-green-500 flex items-center justify-center mr-2 shrink-0">
                          <span className="text-xs">✓</span>
                        </div>
                        <span>Save and share API requests with your team</span>
                      </li>
                    </ul>
                  </div>
                </CardContent>
                <CardFooter>
                  <Button className="w-full" asChild>
                    <a href="#" target="_blank" rel="noopener noreferrer">
                      Launch API Explorer
                      <ExternalLink className="ml-2 h-4 w-4" />
                    </a>
                  </Button>
                </CardFooter>
              </Card>
            </TabsContent>

            <TabsContent value="webhook-tester">
              <Card>
                <CardHeader>
                  <CardTitle>Webhook Tester</CardTitle>
                  <CardDescription>Test and debug webhooks in real-time</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="aspect-video bg-muted rounded-md flex items-center justify-center">
                    <div className="text-center">
                      <Webhook className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                      <p className="text-muted-foreground">Webhook Tester Preview</p>
                    </div>
                  </div>

                  <div className="mt-6 space-y-4">
                    <h3 className="text-lg font-medium">Features</h3>
                    <ul className="space-y-2">
                      <li className="flex items-start">
                        <div className="h-5 w-5 rounded-full bg-green-500/20 text-green-500 flex items-center justify-center mr-2 shrink-0">
                          <span className="text-xs">✓</span>
                        </div>
                        <span>Generate temporary webhook URLs for testing</span>
                      </li>
                      <li className="flex items-start">
                        <div className="h-5 w-5 rounded-full bg-green-500/20 text-green-500 flex items-center justify-center mr-2 shrink-0">
                          <span className="text-xs">✓</span>
                        </div>
                        <span>Inspect webhook payloads in real-time</span>
                      </li>
                      <li className="flex items-start">
                        <div className="h-5 w-5 rounded-full bg-green-500/20 text-green-500 flex items-center justify-center mr-2 shrink-0">
                          <span className="text-xs">✓</span>
                        </div>
                        <span>Simulate webhook events for testing</span>
                      </li>
                      <li className="flex items-start">
                        <div className="h-5 w-5 rounded-full bg-green-500/20 text-green-500 flex items-center justify-center mr-2 shrink-0">
                          <span className="text-xs">✓</span>
                        </div>
                        <span>Debug webhook delivery issues</span>
                      </li>
                    </ul>
                  </div>
                </CardContent>
                <CardFooter>
                  <Button className="w-full" asChild>
                    <a href="#" target="_blank" rel="noopener noreferrer">
                      Launch Webhook Tester
                      <ExternalLink className="ml-2 h-4 w-4" />
                    </a>
                  </Button>
                </CardFooter>
              </Card>
            </TabsContent>

            <TabsContent value="code-generator">
              <Card>
                <CardHeader>
                  <CardTitle>Code Generator</CardTitle>
                  <CardDescription>Generate code snippets for common tasks</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="aspect-video bg-muted rounded-md flex items-center justify-center">
                    <div className="text-center">
                      <Code className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                      <p className="text-muted-foreground">Code Generator Preview</p>
                    </div>
                  </div>

                  <div className="mt-6 space-y-4">
                    <h3 className="text-lg font-medium">Features</h3>
                    <ul className="space-y-2">
                      <li className="flex items-start">
                        <div className="h-5 w-5 rounded-full bg-green-500/20 text-green-500 flex items-center justify-center mr-2 shrink-0">
                          <span className="text-xs">✓</span>
                        </div>
                        <span>Generate code in multiple languages</span>
                      </li>
                      <li className="flex items-start">
                        <div className="h-5 w-5 rounded-full bg-green-500/20 text-green-500 flex items-center justify-center mr-2 shrink-0">
                          <span className="text-xs">✓</span>
                        </div>
                        <span>Create API clients with a few clicks</span>
                      </li>
                      <li className="flex items-start">
                        <div className="h-5 w-5 rounded-full bg-green-500/20 text-green-500 flex items-center justify-center mr-2 shrink-0">
                          <span className="text-xs">✓</span>
                        </div>
                        <span>Generate webhook handlers</span>
                      </li>
                      <li className="flex items-start">
                        <div className="h-5 w-5 rounded-full bg-green-500/20 text-green-500 flex items-center justify-center mr-2 shrink-0">
                          <span className="text-xs">✓</span>
                        </div>
                        <span>Customize code templates to match your style</span>
                      </li>
                    </ul>
                  </div>
                </CardContent>
                <CardFooter>
                  <Button className="w-full" asChild>
                    <a href="#" target="_blank" rel="noopener noreferrer">
                      Launch Code Generator
                      <ExternalLink className="ml-2 h-4 w-4" />
                    </a>
                  </Button>
                </CardFooter>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  )
}
