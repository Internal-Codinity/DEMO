import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Copy, ExternalLink, Search } from "lucide-react"

export default function ApiDocsPage() {
  return (
    <div className="container mx-auto py-8 px-4">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-4">API Documentation</h1>
        <p className="text-xl text-muted-foreground">Comprehensive guides and references for our APIs</p>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        <div className="lg:w-3/4">
          <Tabs defaultValue="rest" className="w-full">
            <TabsList className="grid w-full grid-cols-3 mb-8">
              <TabsTrigger value="rest">REST API</TabsTrigger>
              <TabsTrigger value="graphql">GraphQL</TabsTrigger>
              <TabsTrigger value="sdk">SDK References</TabsTrigger>
            </TabsList>

            <TabsContent value="rest" className="space-y-6">
              <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold">REST API Reference</h2>
                <div className="flex items-center gap-2">
                  <Badge variant="outline">v2.0.1</Badge>
                  <Badge variant="secondary">Stable</Badge>
                </div>
              </div>

              <div className="relative">
                <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input placeholder="Search API endpoints" className="pl-8" />
              </div>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Badge className="bg-green-500">GET</Badge>
                    <span>/api/v2/users</span>
                  </CardTitle>
                  <CardDescription>Retrieve a list of users with pagination support</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-medium mb-2">Parameters</h4>
                      <div className="bg-muted p-4 rounded-md">
                        <code className="text-sm">
                          {`{
  "page": 1,          // Page number (default: 1)
  "limit": 10,        // Items per page (default: 10, max: 100)
  "sort": "created",  // Sort field (created, name, email)
  "order": "desc"     // Sort order (asc, desc)
}`}
                        </code>
                      </div>
                    </div>

                    <div>
                      <h4 className="font-medium mb-2">Response</h4>
                      <div className="bg-muted p-4 rounded-md relative">
                        <Button variant="ghost" size="icon" className="absolute top-2 right-2" title="Copy code">
                          <Copy className="h-4 w-4" />
                        </Button>
                        <code className="text-sm">
                          {`{
  "data": [
    {
      "id": "usr_123",
      "name": "John Doe",
      "email": "john@example.com",
      "created_at": "2023-01-15T12:00:00Z"
    },
    // More users...
  ],
  "meta": {
    "total": 42,
    "page": 1,
    "limit": 10,
    "pages": 5
  }
}`}
                        </code>
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <Button>Try it out</Button>
                      <Button variant="outline">View examples</Button>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Badge className="bg-blue-500">POST</Badge>
                    <span>/api/v2/users</span>
                  </CardTitle>
                  <CardDescription>Create a new user</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-medium mb-2">Request Body</h4>
                      <div className="bg-muted p-4 rounded-md">
                        <code className="text-sm">
                          {`{
  "name": "Jane Smith",    // Required
  "email": "jane@example.com",  // Required, must be unique
  "role": "admin",         // Optional (default: "user")
  "metadata": {            // Optional
    "department": "Engineering"
  }
}`}
                        </code>
                      </div>
                    </div>

                    <div>
                      <h4 className="font-medium mb-2">Response</h4>
                      <div className="bg-muted p-4 rounded-md">
                        <code className="text-sm">
                          {`{
  "id": "usr_456",
  "name": "Jane Smith",
  "email": "jane@example.com",
  "role": "admin",
  "metadata": {
    "department": "Engineering"
  },
  "created_at": "2023-06-20T15:30:00Z"
}`}
                        </code>
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <Button>Try it out</Button>
                      <Button variant="outline">View examples</Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="graphql" className="space-y-6">
              <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold">GraphQL API</h2>
                <Badge variant="outline">v1.5.0</Badge>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle>GraphQL Schema Explorer</CardTitle>
                  <CardDescription>Explore our GraphQL schema and build queries</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="bg-muted p-4 rounded-md mb-4">
                    <code className="text-sm">
                      {`query GetUsers {
  users(limit: 10, offset: 0) {
    id
    name
    email
    projects {
      id
      name
    }
  }
}`}
                    </code>
                  </div>
                  <Button>Open GraphQL Playground</Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Common Queries</CardTitle>
                  <CardDescription>Frequently used GraphQL queries</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-medium">Get User with Projects</h4>
                      <div className="bg-muted p-4 rounded-md mt-2">
                        <code className="text-sm">
                          {`query GetUserWithProjects($userId: ID!) {
  user(id: $userId) {
    id
    name
    email
    projects {
      id
      name
      description
      status
    }
  }
}`}
                        </code>
                      </div>
                    </div>

                    <div>
                      <h4 className="font-medium">Create Project Mutation</h4>
                      <div className="bg-muted p-4 rounded-md mt-2">
                        <code className="text-sm">
                          {`mutation CreateProject($input: ProjectInput!) {
  createProject(input: $input) {
    id
    name
    description
    createdAt
  }
}`}
                        </code>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="sdk" className="space-y-6">
              <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold">SDK References</h2>
                <div className="flex gap-2">
                  <Badge variant="outline">JavaScript v3.2.0</Badge>
                  <Badge variant="outline">Python v2.1.0</Badge>
                  <Badge variant="outline">Go v1.4.0</Badge>
                </div>
              </div>

              <Tabs defaultValue="javascript">
                <TabsList>
                  <TabsTrigger value="javascript">JavaScript</TabsTrigger>
                  <TabsTrigger value="python">Python</TabsTrigger>
                  <TabsTrigger value="go">Go</TabsTrigger>
                </TabsList>

                <TabsContent value="javascript" className="mt-4">
                  <Card>
                    <CardHeader>
                      <CardTitle>JavaScript SDK</CardTitle>
                      <CardDescription>Official JavaScript SDK for Node.js and browser</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div>
                          <h4 className="font-medium mb-2">Installation</h4>
                          <div className="bg-muted p-4 rounded-md">
                            <code className="text-sm">npm install @company/sdk</code>
                          </div>
                        </div>

                        <div>
                          <h4 className="font-medium mb-2">Usage Example</h4>
                          <div className="bg-muted p-4 rounded-md">
                            <code className="text-sm">
                              {`import { Client } from '@company/sdk';

// Initialize the client
const client = new Client({
  apiKey: 'your_api_key',
  environment: 'production'
});

// Fetch users
async function getUsers() {
  try {
    const users = await client.users.list({
      limit: 10,
      page: 1
    });
    console.log(users);
  } catch (error) {
    console.error('Error fetching users:', error);
  }
}`}
                            </code>
                          </div>
                        </div>

                        <div className="flex gap-2">
                          <Button asChild>
                            <a href="#" target="_blank" rel="noopener noreferrer">
                              Full Documentation
                              <ExternalLink className="ml-2 h-4 w-4" />
                            </a>
                          </Button>
                          <Button variant="outline" asChild>
                            <a href="#" target="_blank" rel="noopener noreferrer">
                              GitHub Repository
                              <ExternalLink className="ml-2 h-4 w-4" />
                            </a>
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="python" className="mt-4">
                  <Card>
                    <CardHeader>
                      <CardTitle>Python SDK</CardTitle>
                      <CardDescription>Official Python SDK</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div>
                          <h4 className="font-medium mb-2">Installation</h4>
                          <div className="bg-muted p-4 rounded-md">
                            <code className="text-sm">pip install company-sdk</code>
                          </div>
                        </div>

                        <div>
                          <h4 className="font-medium mb-2">Usage Example</h4>
                          <div className="bg-muted p-4 rounded-md">
                            <code className="text-sm">
                              {`from company import Client

# Initialize the client
client = Client(
    api_key="your_api_key",
    environment="production"
)

# Fetch users
def get_users():
    try:
        users = client.users.list(
            limit=10,
            page=1
        )
        print(users)
    except Exception as e:
        print(f"Error fetching users: {e}")`}
                            </code>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="go" className="mt-4">
                  <Card>
                    <CardHeader>
                      <CardTitle>Go SDK</CardTitle>
                      <CardDescription>Official Go SDK</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div>
                          <h4 className="font-medium mb-2">Installation</h4>
                          <div className="bg-muted p-4 rounded-md">
                            <code className="text-sm">go get github.com/company/sdk-go</code>
                          </div>
                        </div>

                        <div>
                          <h4 className="font-medium mb-2">Usage Example</h4>
                          <div className="bg-muted p-4 rounded-md">
                            <code className="text-sm">
                              {`package main

import (
	"fmt"
	"log"

	"github.com/company/sdk-go"
)

func main() {
	// Initialize the client
	client := sdk.NewClient(sdk.ClientOptions{
		APIKey:      "your_api_key",
		Environment: "production",
	})

	// Fetch users
	users, err := client.Users.List(sdk.ListUsersParams{
		Limit: 10,
		Page:  1,
	})
	if err != nil {
		log.Fatalf("Error fetching users: %v", err)
	}

	fmt.Println(users)
}`}
                            </code>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>
              </Tabs>
            </TabsContent>
          </Tabs>
        </div>

        <div className="lg:w-1/4 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Authentication</CardTitle>
              <CardDescription>How to authenticate with our API</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm mb-4">
                Our API uses API keys for authentication. You can generate an API key in your dashboard.
              </p>
              <Button variant="outline" className="w-full" asChild>
                <a href="#">View Authentication Guide</a>
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Rate Limits</CardTitle>
              <CardDescription>API request limits</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2 text-sm">
                <p>
                  <span className="font-medium">Free tier:</span> 100 requests/minute
                </p>
                <p>
                  <span className="font-medium">Pro tier:</span> 1,000 requests/minute
                </p>
                <p>
                  <span className="font-medium">Enterprise tier:</span> Custom limits
                </p>
                <Button variant="link" className="p-0" asChild>
                  <a href="#">Learn more about rate limits</a>
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>API Playground</CardTitle>
              <CardDescription>Test our API interactively</CardDescription>
            </CardHeader>
            <CardContent>
              <Button className="w-full mb-2">Open API Playground</Button>
              <Button variant="outline" className="w-full">
                Download Postman Collection
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
