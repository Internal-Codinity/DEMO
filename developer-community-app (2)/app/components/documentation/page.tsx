import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import Link from "next/link"

export default function DocumentationPage() {
  return (
    <div className="container mx-auto py-10">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold">Documentation Component</h1>
          <p className="text-muted-foreground">Create comprehensive documentation for your community projects</p>
        </div>
        <Button asChild>
          <Link href="/components/documentation/preview">Preview Component</Link>
        </Button>
      </div>

      <Tabs defaultValue="overview">
        <TabsList className="mb-4">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="features">Features</TabsTrigger>
          <TabsTrigger value="usage">Usage</TabsTrigger>
          <TabsTrigger value="examples">Examples</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Documentation Component</CardTitle>
              <CardDescription>Build structured, searchable documentation for your community projects</CardDescription>
            </CardHeader>
            <CardContent>
              <p>
                The Documentation component provides a complete system for creating, organizing, and sharing technical
                documentation within your developer community. It supports Markdown, code snippets with syntax
                highlighting, versioning, and a powerful search functionality to help users find the information they
                need quickly.
              </p>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="features" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Key Features</CardTitle>
              <CardDescription>What makes the Documentation component powerful</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h3 className="font-semibold text-lg">Markdown Support</h3>
                <p className="text-muted-foreground">
                  Write documentation using Markdown with extended syntax for technical content
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-lg">Code Snippets</h3>
                <p className="text-muted-foreground">
                  Include code examples with syntax highlighting for multiple programming languages
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-lg">Versioning</h3>
                <p className="text-muted-foreground">
                  Maintain multiple versions of documentation as your project evolves
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-lg">Search Functionality</h3>
                <p className="text-muted-foreground">Powerful search to help users find relevant information quickly</p>
              </div>
              <div>
                <h3 className="font-semibold text-lg">Navigation Structure</h3>
                <p className="text-muted-foreground">
                  Organize content with nested categories and automatic table of contents
                </p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="usage" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>How to Use</CardTitle>
              <CardDescription>Implementing the Documentation component in your community</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h3 className="font-semibold text-lg">1. Create Documentation Structure</h3>
                <p className="text-muted-foreground">
                  Define the organization of your documentation with categories and pages
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-lg">2. Write Content</h3>
                <p className="text-muted-foreground">
                  Create documentation pages using Markdown with support for rich formatting
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-lg">3. Add Code Examples</h3>
                <p className="text-muted-foreground">Include code snippets with proper syntax highlighting</p>
              </div>
              <div>
                <h3 className="font-semibold text-lg">4. Configure Navigation</h3>
                <p className="text-muted-foreground">Set up the sidebar navigation and page linking</p>
              </div>
              <div>
                <h3 className="font-semibold text-lg">5. Publish and Share</h3>
                <p className="text-muted-foreground">Make your documentation available to community members</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="examples" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Example Use Cases</CardTitle>
              <CardDescription>Ways to utilize the Documentation component in your community</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h3 className="font-semibold text-lg">API Documentation</h3>
                <p className="text-muted-foreground">Document APIs with endpoints, parameters, and response examples</p>
              </div>
              <div>
                <h3 className="font-semibold text-lg">Project Guides</h3>
                <p className="text-muted-foreground">Create comprehensive guides for community projects</p>
              </div>
              <div>
                <h3 className="font-semibold text-lg">Tutorials and How-tos</h3>
                <p className="text-muted-foreground">Step-by-step instructions for common tasks and workflows</p>
              </div>
              <div>
                <h3 className="font-semibold text-lg">Knowledge Base</h3>
                <p className="text-muted-foreground">Build a searchable repository of community knowledge</p>
              </div>
            </CardContent>
            <CardFooter>
              <Button asChild>
                <Link href="/components/documentation/preview">See Documentation in Action</Link>
              </Button>
            </CardFooter>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
