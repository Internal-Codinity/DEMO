import Link from "next/link"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { CheckCircle2, Copy, ExternalLink, Terminal } from "lucide-react"

export default function QuickstartPage() {
  return (
    <div className="container mx-auto py-8 px-4">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-4">Quickstart Guide</h1>
        <p className="text-xl text-muted-foreground">Get up and running with our platform in minutes</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <Tabs defaultValue="javascript" className="w-full">
            <TabsList className="grid w-full grid-cols-4 mb-8">
              <TabsTrigger value="javascript">JavaScript</TabsTrigger>
              <TabsTrigger value="python">Python</TabsTrigger>
              <TabsTrigger value="go">Go</TabsTrigger>
              <TabsTrigger value="ruby">Ruby</TabsTrigger>
            </TabsList>

            <TabsContent value="javascript" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <span>1. Installation</span>
                    <Badge variant="outline">npm or yarn</Badge>
                  </CardTitle>
                  <CardDescription>Install our SDK using npm or yarn</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="bg-muted p-4 rounded-md relative">
                    <Button variant="ghost" size="icon" className="absolute top-2 right-2" title="Copy code">
                      <Copy className="h-4 w-4" />
                    </Button>
                    <code className="text-sm">npm install @company/sdk</code>
                  </div>
                  <p className="text-sm mt-2 text-muted-foreground">Or if you prefer yarn:</p>
                  <div className="bg-muted p-4 rounded-md mt-2 relative">
                    <Button variant="ghost" size="icon" className="absolute top-2 right-2" title="Copy code">
                      <Copy className="h-4 w-4" />
                    </Button>
                    <code className="text-sm">yarn add @company/sdk</code>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>2. Initialize the SDK</CardTitle>
                  <CardDescription>Create a client instance with your API key</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="bg-muted p-4 rounded-md relative">
                    <Button variant="ghost" size="icon" className="absolute top-2 right-2" title="Copy code">
                      <Copy className="h-4 w-4" />
                    </Button>
                    <code className="text-sm">
                      {`import { Client } from '@company/sdk';

// Initialize the client
const client = new Client({
  apiKey: 'your_api_key', // Get this from your dashboard
  environment: 'production' // or 'sandbox' for testing
});`}
                    </code>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>3. Make Your First API Call</CardTitle>
                  <CardDescription>Fetch data from our API</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="bg-muted p-4 rounded-md relative">
                    <Button variant="ghost" size="icon" className="absolute top-2 right-2" title="Copy code">
                      <Copy className="h-4 w-4" />
                    </Button>
                    <code className="text-sm">
                      {`// Fetch users
async function getUsers() {
  try {
    const users = await client.users.list({
      limit: 10,
      page: 1
    });
    console.log(users);
    return users;
  } catch (error) {
    console.error('Error fetching users:', error);
    throw error;
  }
}

// Call the function
getUsers().then(users => {
  console.log('Successfully fetched users:', users);
});`}
                    </code>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>4. Handle Webhooks (Optional)</CardTitle>
                  <CardDescription>Set up webhook handling for real-time updates</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="bg-muted p-4 rounded-md relative">
                    <Button variant="ghost" size="icon" className="absolute top-2 right-2" title="Copy code">
                      <Copy className="h-4 w-4" />
                    </Button>
                    <code className="text-sm">
                      {`import express from 'express';
import { verifyWebhook } from '@company/sdk';

const app = express();
app.use(express.json());

// Webhook endpoint
app.post('/webhooks', (req, res) => {
  const signature = req.headers['x-webhook-signature'];
  
  // Verify the webhook signature
  if (!verifyWebhook(req.body, signature, 'your_webhook_secret')) {
    return res.status(401).send('Invalid signature');
  }
  
  const event = req.body;
  
  // Handle different event types
  switch (event.type) {
    case 'user.created':
      console.log('New user created:', event.data);
      break;
    case 'user.updated':
      console.log('User updated:', event.data);
      break;
    default:
      console.log('Unhandled event type:', event.type);
  }
  
  res.status(200).send('Webhook received');
});

app.listen(3000, () => {
  console.log('Webhook server running on port 3000');
});`}
                    </code>
                  </div>
                </CardContent>
              </Card>

              <div className="flex items-center justify-between">
                <Button asChild>
                  <Link href="/api-docs">Next: Explore API Documentation</Link>
                </Button>
                <Button variant="outline" asChild>
                  <a href="#" target="_blank" rel="noopener noreferrer">
                    View Full JavaScript Guide
                    <ExternalLink className="ml-2 h-4 w-4" />
                  </a>
                </Button>
              </div>
            </TabsContent>

            <TabsContent value="python" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>1. Installation</CardTitle>
                  <CardDescription>Install our Python SDK using pip</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="bg-muted p-4 rounded-md relative">
                    <Button variant="ghost" size="icon" className="absolute top-2 right-2" title="Copy code">
                      <Copy className="h-4 w-4" />
                    </Button>
                    <code className="text-sm">pip install company-sdk</code>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>2. Initialize the SDK</CardTitle>
                  <CardDescription>Create a client instance with your API key</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="bg-muted p-4 rounded-md relative">
                    <Button variant="ghost" size="icon" className="absolute top-2 right-2" title="Copy code">
                      <Copy className="h-4 w-4" />
                    </Button>
                    <code className="text-sm">
                      {`from company import Client

# Initialize the client
client = Client(
    api_key="your_api_key",  # Get this from your dashboard
    environment="production"  # or 'sandbox' for testing
)`}
                    </code>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>3. Make Your First API Call</CardTitle>
                  <CardDescription>Fetch data from our API</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="bg-muted p-4 rounded-md relative">
                    <Button variant="ghost" size="icon" className="absolute top-2 right-2" title="Copy code">
                      <Copy className="h-4 w-4" />
                    </Button>
                    <code className="text-sm">
                      {`# Fetch users
def get_users():
    try:
        users = client.users.list(
            limit=10,
            page=1
        )
        print(users)
        return users
    except Exception as e:
        print(f"Error fetching users: {e}")
        raise

# Call the function
users = get_users()
print(f"Successfully fetched {len(users)} users")`}
                    </code>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="go" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>1. Installation</CardTitle>
                  <CardDescription>Install our Go SDK</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="bg-muted p-4 rounded-md relative">
                    <Button variant="ghost" size="icon" className="absolute top-2 right-2" title="Copy code">
                      <Copy className="h-4 w-4" />
                    </Button>
                    <code className="text-sm">go get github.com/company/sdk-go</code>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>2. Initialize the SDK</CardTitle>
                  <CardDescription>Create a client instance with your API key</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="bg-muted p-4 rounded-md relative">
                    <Button variant="ghost" size="icon" className="absolute top-2 right-2" title="Copy code">
                      <Copy className="h-4 w-4" />
                    </Button>
                    <code className="text-sm">
                      {`package main

import (
	"github.com/company/sdk-go"
)

func main() {
	// Initialize the client
	client := sdk.NewClient(sdk.ClientOptions{
		APIKey:      "your_api_key", // Get this from your dashboard
		Environment: "production",   // or "sandbox" for testing
	})
}`}
                    </code>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>3. Make Your First API Call</CardTitle>
                  <CardDescription>Fetch data from our API</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="bg-muted p-4 rounded-md relative">
                    <Button variant="ghost" size="icon" className="absolute top-2 right-2" title="Copy code">
                      <Copy className="h-4 w-4" />
                    </Button>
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

	fmt.Printf("Successfully fetched %d users\\n", len(users))
	for _, user := range users {
		fmt.Printf("User: %s (%s)\\n", user.Name, user.Email)
	}
}`}
                    </code>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="ruby" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>1. Installation</CardTitle>
                  <CardDescription>Install our Ruby SDK using gem</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="bg-muted p-4 rounded-md relative">
                    <Button variant="ghost" size="icon" className="absolute top-2 right-2" title="Copy code">
                      <Copy className="h-4 w-4" />
                    </Button>
                    <code className="text-sm">gem install company-sdk</code>
                  </div>
                  <p className="text-sm mt-2 text-muted-foreground">Or add to your Gemfile:</p>
                  <div className="bg-muted p-4 rounded-md mt-2 relative">
                    <Button variant="ghost" size="icon" className="absolute top-2 right-2" title="Copy code">
                      <Copy className="h-4 w-4" />
                    </Button>
                    <code className="text-sm">gem 'company-sdk', '~&gt; 1.0'</code>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>2. Initialize the SDK</CardTitle>
                  <CardDescription>Create a client instance with your API key</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="bg-muted p-4 rounded-md relative">
                    <Button variant="ghost" size="icon" className="absolute top-2 right-2" title="Copy code">
                      <Copy className="h-4 w-4" />
                    </Button>
                    <code className="text-sm">
                      {`require 'company'

# Initialize the client
client = Company::Client.new(
  api_key: 'your_api_key', # Get this from your dashboard
  environment: 'production' # or 'sandbox' for testing
)`}
                    </code>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>3. Make Your First API Call</CardTitle>
                  <CardDescription>Fetch data from our API</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="bg-muted p-4 rounded-md relative">
                    <Button variant="ghost" size="icon" className="absolute top-2 right-2" title="Copy code">
                      <Copy className="h-4 w-4" />
                    </Button>
                    <code className="text-sm">
                      {`# Fetch users
def get_users
  begin
    users = client.users.list(
      limit: 10,
      page: 1
    )
    puts users
    users
  rescue Company::Error => e
    puts "Error fetching users: #{e.message}"
    raise
  end
end

# Call the function
users = get_users
puts "Successfully fetched #{users.length} users"`}
                    </code>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Getting Started Checklist</CardTitle>
              <CardDescription>Complete these steps to get started</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <div className="flex items-start gap-2">
                  <CheckCircle2 className="h-5 w-5 text-green-500 mt-0.5" />
                  <div>
                    <p className="font-medium">Create an account</p>
                    <p className="text-sm text-muted-foreground">Sign up for a developer account</p>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle2 className="h-5 w-5 text-green-500 mt-0.5" />
                  <div>
                    <p className="font-medium">Generate API keys</p>
                    <p className="text-sm text-muted-foreground">Create API keys in your dashboard</p>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <div className="h-5 w-5 rounded-full border-2 border-muted-foreground mt-0.5" />
                  <div>
                    <p className="font-medium">Install the SDK</p>
                    <p className="text-sm text-muted-foreground">Install our SDK for your language</p>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <div className="h-5 w-5 rounded-full border-2 border-muted-foreground mt-0.5" />
                  <div>
                    <p className="font-medium">Make your first API call</p>
                    <p className="text-sm text-muted-foreground">Test the API with a simple request</p>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <div className="h-5 w-5 rounded-full border-2 border-muted-foreground mt-0.5" />
                  <div>
                    <p className="font-medium">Set up webhooks</p>
                    <p className="text-sm text-muted-foreground">Configure webhooks for real-time updates</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>One-Click Setup</CardTitle>
              <CardDescription>Get started with our sandbox environment</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm mb-4">
                Try our platform instantly with a pre-configured sandbox environment. No setup required.
              </p>
              <Button className="w-full">Launch Sandbox</Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>CLI Quick Setup</CardTitle>
              <CardDescription>Use our CLI tool for faster setup</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="bg-muted p-4 rounded-md mb-4 relative">
                <Button variant="ghost" size="icon" className="absolute top-2 right-2" title="Copy code">
                  <Copy className="h-4 w-4" />
                </Button>
                <code className="text-sm">npx @company/cli init</code>
              </div>
              <Button variant="outline" className="w-full" asChild>
                <a href="#" className="flex items-center justify-center">
                  <Terminal className="mr-2 h-4 w-4" />
                  CLI Documentation
                </a>
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Need Help?</CardTitle>
              <CardDescription>Resources for troubleshooting</CardDescription>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button variant="link" className="h-auto p-0 text-left justify-start" asChild>
                <a href="#">Read the FAQ</a>
              </Button>
              <Button variant="link" className="h-auto p-0 text-left justify-start" asChild>
                <a href="#">Join our Discord community</a>
              </Button>
              <Button variant="link" className="h-auto p-0 text-left justify-start" asChild>
                <a href="#">Contact support</a>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
