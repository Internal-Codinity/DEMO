import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Copy, Download, ExternalLink, Github } from "lucide-react"

export default function SDKsPage() {
  const sdks = [
    {
      name: "JavaScript",
      version: "v3.2.0",
      description: "Official JavaScript SDK for Node.js and browser",
      installCommand: "npm install @company/sdk",
      githubUrl: "#",
      docsUrl: "#",
      languages: ["TypeScript", "JavaScript"],
      features: ["Promise-based API", "TypeScript types", "Browser support", "Node.js support"],
      platforms: ["Node.js", "Browser", "React Native"],
    },
    {
      name: "Python",
      version: "v2.1.0",
      description: "Official Python SDK",
      installCommand: "pip install company-sdk",
      githubUrl: "#",
      docsUrl: "#",
      languages: ["Python"],
      features: ["Async support", "Type hints", "Comprehensive error handling"],
      platforms: ["Python 3.7+"],
    },
    {
      name: "Go",
      version: "v1.4.0",
      description: "Official Go SDK",
      installCommand: "go get github.com/company/sdk-go",
      githubUrl: "#",
      docsUrl: "#",
      languages: ["Go"],
      features: ["Context support", "Structured error handling", "Concurrency-safe"],
      platforms: ["Go 1.16+"],
    },
    {
      name: "Ruby",
      version: "v1.2.0",
      description: "Official Ruby SDK",
      installCommand: "gem install company-sdk",
      githubUrl: "#",
      docsUrl: "#",
      languages: ["Ruby"],
      features: ["Rails integration", "ActiveRecord-like interface", "Comprehensive error handling"],
      platforms: ["Ruby 2.6+", "Rails 6+"],
    },
    {
      name: "PHP",
      version: "v1.0.0",
      description: "Official PHP SDK",
      installCommand: "composer require company/sdk",
      githubUrl: "#",
      docsUrl: "#",
      languages: ["PHP"],
      features: ["PSR-18 HTTP client", "Laravel integration", "Symfony integration"],
      platforms: ["PHP 7.4+", "Laravel 8+", "Symfony 5+"],
    },
    {
      name: "Java",
      version: "v1.1.0",
      description: "Official Java SDK",
      installCommand: "implementation 'com.company:sdk:1.1.0'",
      githubUrl: "#",
      docsUrl: "#",
      languages: ["Java"],
      features: ["Spring Boot integration", "Reactive support", "Comprehensive error handling"],
      platforms: ["Java 11+", "Spring Boot 2.5+"],
    },
  ]

  const communitySDKs = [
    {
      name: "C#/.NET",
      author: "community-member",
      version: "v0.9.0",
      description: "Community-maintained .NET SDK",
      githubUrl: "#",
    },
    {
      name: "Rust",
      author: "rust-enthusiast",
      version: "v0.5.0",
      description: "Community-maintained Rust SDK",
      githubUrl: "#",
    },
    {
      name: "Swift",
      author: "ios-developer",
      version: "v0.7.0",
      description: "Community-maintained Swift SDK for iOS and macOS",
      githubUrl: "#",
    },
  ]

  return (
    <div className="container mx-auto py-8 px-4">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-4">SDKs & Libraries</h1>
        <p className="text-xl text-muted-foreground">Official and community-maintained SDKs for our platform</p>
      </div>

      <div className="space-y-12">
        <div>
          <h2 className="text-2xl font-bold mb-6">Official SDKs</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {sdks.map((sdk) => (
              <Card key={sdk.name} className="flex flex-col">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle>{sdk.name}</CardTitle>
                    <Badge variant="outline">{sdk.version}</Badge>
                  </div>
                  <CardDescription>{sdk.description}</CardDescription>
                </CardHeader>
                <CardContent className="flex-grow">
                  <div className="bg-muted p-3 rounded-md mb-4 relative text-sm">
                    <Button variant="ghost" size="icon" className="absolute top-1.5 right-1.5" title="Copy code">
                      <Copy className="h-4 w-4" />
                    </Button>
                    <code>{sdk.installCommand}</code>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <h4 className="text-sm font-medium mb-1">Supported Languages</h4>
                      <div className="flex flex-wrap gap-1">
                        {sdk.languages.map((lang) => (
                          <Badge key={lang} variant="secondary" className="text-xs">
                            {lang}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h4 className="text-sm font-medium mb-1">Key Features</h4>
                      <ul className="text-sm space-y-1 list-disc list-inside">
                        {sdk.features.map((feature) => (
                          <li key={feature}>{feature}</li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h4 className="text-sm font-medium mb-1">Platforms</h4>
                      <div className="flex flex-wrap gap-1">
                        {sdk.platforms.map((platform) => (
                          <Badge key={platform} variant="outline" className="text-xs">
                            {platform}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
                <CardFooter className="flex gap-2 border-t pt-4">
                  <Button variant="outline" size="sm" className="flex-1" asChild>
                    <a href={sdk.githubUrl} target="_blank" rel="noopener noreferrer">
                      <Github className="mr-1 h-4 w-4" />
                      GitHub
                    </a>
                  </Button>
                  <Button size="sm" className="flex-1" asChild>
                    <a href={sdk.docsUrl} target="_blank" rel="noopener noreferrer">
                      Documentation
                    </a>
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>

        <div>
          <h2 className="text-2xl font-bold mb-6">Community SDKs</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {communitySDKs.map((sdk) => (
              <Card key={sdk.name}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle>{sdk.name}</CardTitle>
                    <Badge variant="secondary">{sdk.version}</Badge>
                  </div>
                  <CardDescription>
                    {sdk.description}
                    <div className="mt-1 text-xs">
                      Maintained by <span className="font-medium">@{sdk.author}</span>
                    </div>
                  </CardDescription>
                </CardHeader>
                <CardFooter className="flex gap-2 pt-0">
                  <Button variant="outline" size="sm" className="w-full" asChild>
                    <a href={sdk.githubUrl} target="_blank" rel="noopener noreferrer">
                      <Github className="mr-1 h-4 w-4" />
                      View on GitHub
                    </a>
                  </Button>
                </CardFooter>
              </Card>
            ))}

            <Card className="border-dashed">
              <CardHeader>
                <CardTitle>Build Your Own SDK</CardTitle>
                <CardDescription>
                  Contribute to our ecosystem by building an SDK for your favorite language
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm mb-4">
                  We welcome community contributions! Check out our SDK development guidelines to get started with
                  building your own SDK for our platform.
                </p>
              </CardContent>
              <CardFooter>
                <Button variant="outline" className="w-full" asChild>
                  <a href="#" target="_blank" rel="noopener noreferrer">
                    <ExternalLink className="mr-1 h-4 w-4" />
                    SDK Development Guidelines
                  </a>
                </Button>
              </CardFooter>
            </Card>
          </div>
        </div>

        <div>
          <h2 className="text-2xl font-bold mb-6">SDK Resources</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>SDK Changelog</CardTitle>
                <CardDescription>Stay up to date with SDK updates and changes</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <div className="flex items-center justify-between">
                      <h4 className="font-medium">JavaScript SDK v3.2.0</h4>
                      <span className="text-xs text-muted-foreground">2 weeks ago</span>
                    </div>
                    <ul className="text-sm mt-1 space-y-1 list-disc list-inside">
                      <li>Added support for new API endpoints</li>
                      <li>Improved error handling</li>
                      <li>Fixed TypeScript definitions</li>
                    </ul>
                  </div>

                  <div>
                    <div className="flex items-center justify-between">
                      <h4 className="font-medium">Python SDK v2.1.0</h4>
                      <span className="text-xs text-muted-foreground">1 month ago</span>
                    </div>
                    <ul className="text-sm mt-1 space-y-1 list-disc list-inside">
                      <li>Added async support</li>
                      <li>Improved type hints</li>
                      <li>Performance optimizations</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
              <CardFooter>
                <Button variant="outline" className="w-full" asChild>
                  <a href="#">View Full Changelog</a>
                </Button>
              </CardFooter>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>SDK Examples</CardTitle>
                <CardDescription>Sample code for common use cases</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm mb-4">
                  Browse our collection of example projects and code snippets to help you get started with our SDKs.
                </p>
                <ul className="text-sm space-y-2">
                  <li>
                    <a href="#" className="text-primary hover:underline flex items-center">
                      <ExternalLink className="mr-1 h-3 w-3" />
                      Authentication examples
                    </a>
                  </li>
                  <li>
                    <a href="#" className="text-primary hover:underline flex items-center">
                      <ExternalLink className="mr-1 h-3 w-3" />
                      Webhook handling
                    </a>
                  </li>
                  <li>
                    <a href="#" className="text-primary hover:underline flex items-center">
                      <ExternalLink className="mr-1 h-3 w-3" />
                      Pagination and filtering
                    </a>
                  </li>
                  <li>
                    <a href="#" className="text-primary hover:underline flex items-center">
                      <ExternalLink className="mr-1 h-3 w-3" />
                      Error handling patterns
                    </a>
                  </li>
                </ul>
              </CardContent>
              <CardFooter>
                <Button variant="outline" className="w-full" asChild>
                  <a href="#">Browse All Examples</a>
                </Button>
              </CardFooter>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>SDK Starter Templates</CardTitle>
                <CardDescription>Jump-start your integration with our templates</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm mb-4">
                  Download our starter templates to quickly integrate our platform into your application.
                </p>
                <div className="space-y-3">
                  <Button variant="outline" size="sm" className="w-full justify-start" asChild>
                    <a href="#">
                      <Download className="mr-1 h-4 w-4" />
                      Next.js Starter
                    </a>
                  </Button>
                  <Button variant="outline" size="sm" className="w-full justify-start" asChild>
                    <a href="#">
                      <Download className="mr-1 h-4 w-4" />
                      Express.js Starter
                    </a>
                  </Button>
                  <Button variant="outline" size="sm" className="w-full justify-start" asChild>
                    <a href="#">
                      <Download className="mr-1 h-4 w-4" />
                      Django Starter
                    </a>
                  </Button>
                  <Button variant="outline" size="sm" className="w-full justify-start" asChild>
                    <a href="#">
                      <Download className="mr-1 h-4 w-4" />
                      Laravel Starter
                    </a>
                  </Button>
                </div>
              </CardContent>
              <CardFooter>
                <Button className="w-full" asChild>
                  <a href="#">View All Templates</a>
                </Button>
              </CardFooter>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
