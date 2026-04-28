import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { Clock, FileCode, Github, Search, Star, User } from "lucide-react"

export default function TutorialsPage() {
  const tutorials = [
    {
      title: "Getting Started with Our API",
      description: "Learn the basics of our API and how to make your first request",
      category: "Beginner",
      duration: "15 min",
      author: "Company Team",
      date: "2023-05-10",
      tags: ["API", "REST", "Authentication"],
      url: "#",
    },
    {
      title: "Building a Real-time Dashboard",
      description: "Create a real-time dashboard using our API and webhooks",
      category: "Intermediate",
      duration: "45 min",
      author: "Jane Smith",
      date: "2023-06-15",
      tags: ["Dashboard", "Webhooks", "React"],
      url: "#",
    },
    {
      title: "Advanced Authentication Patterns",
      description: "Learn advanced authentication patterns for secure applications",
      category: "Advanced",
      duration: "30 min",
      author: "John Doe",
      date: "2023-07-20",
      tags: ["Authentication", "Security", "OAuth"],
      url: "#",
    },
    {
      title: "Optimizing API Performance",
      description: "Tips and tricks for optimizing your API requests",
      category: "Advanced",
      duration: "25 min",
      author: "Company Team",
      date: "2023-08-05",
      tags: ["Performance", "Optimization", "Caching"],
      url: "#",
    },
    {
      title: "Webhook Integration Guide",
      description: "A comprehensive guide to integrating webhooks in your application",
      category: "Intermediate",
      duration: "20 min",
      author: "Sarah Johnson",
      date: "2023-09-12",
      tags: ["Webhooks", "Events", "Integration"],
      url: "#",
    },
    {
      title: "Error Handling Best Practices",
      description: "Learn how to handle errors gracefully in your application",
      category: "Intermediate",
      duration: "15 min",
      author: "Company Team",
      date: "2023-10-18",
      tags: ["Error Handling", "Best Practices"],
      url: "#",
    },
  ]

  const sampleProjects = [
    {
      title: "E-commerce Integration",
      description: "A sample e-commerce application integrated with our API",
      language: "JavaScript",
      framework: "Next.js",
      stars: 124,
      forks: 45,
      url: "#",
    },
    {
      title: "Real-time Chat Application",
      description: "A real-time chat application using our API and webhooks",
      language: "Python",
      framework: "Django",
      stars: 98,
      forks: 32,
      url: "#",
    },
    {
      title: "Mobile Authentication App",
      description: "A mobile authentication app using our API",
      language: "TypeScript",
      framework: "React Native",
      stars: 76,
      forks: 21,
      url: "#",
    },
  ]

  return (
    <div className="container mx-auto py-8 px-4">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-4">Tutorials & Sample Projects</h1>
        <p className="text-xl text-muted-foreground">
          Learn how to use our platform with step-by-step tutorials and sample projects
        </p>
      </div>

      <div className="flex flex-col md:flex-row gap-4 mb-8">
        <div className="relative flex-grow">
          <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Search tutorials and projects" className="pl-9" />
        </div>
        <Tabs defaultValue="all" className="w-full md:w-auto">
          <TabsList>
            <TabsTrigger value="all">All</TabsTrigger>
            <TabsTrigger value="beginner">Beginner</TabsTrigger>
            <TabsTrigger value="intermediate">Intermediate</TabsTrigger>
            <TabsTrigger value="advanced">Advanced</TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      <div className="space-y-12">
        <div>
          <h2 className="text-2xl font-bold mb-6">Featured Tutorials</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {tutorials.map((tutorial) => (
              <Card key={tutorial.title} className="flex flex-col">
                <CardHeader className="pb-3">
                  <div className="flex justify-between items-start">
                    <Badge
                      variant={
                        tutorial.category === "Beginner"
                          ? "default"
                          : tutorial.category === "Intermediate"
                            ? "secondary"
                            : "outline"
                      }
                    >
                      {tutorial.category}
                    </Badge>
                    <div className="flex items-center text-muted-foreground">
                      <Clock className="h-4 w-4 mr-1" />
                      <span className="text-xs">{tutorial.duration}</span>
                    </div>
                  </div>
                  <CardTitle className="mt-2">{tutorial.title}</CardTitle>
                  <CardDescription>{tutorial.description}</CardDescription>
                </CardHeader>
                <CardContent className="pb-3 flex-grow">
                  <div className="flex flex-wrap gap-1 mb-4">
                    {tutorial.tags.map((tag) => (
                      <Badge key={tag} variant="outline" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                  <div className="flex items-center text-sm text-muted-foreground">
                    <User className="h-4 w-4 mr-1" />
                    <span>{tutorial.author}</span>
                  </div>
                </CardContent>
                <CardFooter>
                  <Button className="w-full" asChild>
                    <a href={tutorial.url}>View Tutorial</a>
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
          <div className="mt-6 text-center">
            <Button variant="outline" asChild>
              <a href="#">View All Tutorials</a>
            </Button>
          </div>
        </div>

        <div>
          <h2 className="text-2xl font-bold mb-6">Sample Projects</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {sampleProjects.map((project) => (
              <Card key={project.title}>
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <CardTitle>{project.title}</CardTitle>
                    <div className="flex items-center text-muted-foreground">
                      <Star className="h-4 w-4 mr-1" />
                      <span className="text-xs">{project.stars}</span>
                    </div>
                  </div>
                  <CardDescription>{project.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2 mb-4">
                    <Badge variant="secondary" className="text-xs">
                      {project.language}
                    </Badge>
                    <Badge variant="outline" className="text-xs">
                      {project.framework}
                    </Badge>
                  </div>
                </CardContent>
                <CardFooter className="flex gap-2">
                  <Button variant="outline" className="flex-1" asChild>
                    <a href={project.url} target="_blank" rel="noopener noreferrer">
                      <Github className="mr-2 h-4 w-4" />
                      GitHub
                    </a>
                  </Button>
                  <Button className="flex-1" asChild>
                    <a href={`${project.url}/demo`} target="_blank" rel="noopener noreferrer">
                      Live Demo
                    </a>
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
          <div className="mt-6 text-center">
            <Button variant="outline" asChild>
              <a href="#">View All Projects</a>
            </Button>
          </div>
        </div>

        <div>
          <h2 className="text-2xl font-bold mb-6">Learning Paths</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>API Integration Path</CardTitle>
                <CardDescription>Learn how to integrate our API into your applications</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-start">
                    <div className="h-6 w-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center mr-3 shrink-0">
                      1
                    </div>
                    <div>
                      <h3 className="font-medium">API Basics</h3>
                      <p className="text-sm text-muted-foreground">Learn the fundamentals of our API</p>
                      <Button variant="link" className="p-0 h-auto" asChild>
                        <a href="#">Start Learning</a>
                      </Button>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <div className="h-6 w-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center mr-3 shrink-0">
                      2
                    </div>
                    <div>
                      <h3 className="font-medium">Authentication</h3>
                      <p className="text-sm text-muted-foreground">Implement secure authentication</p>
                      <Button variant="link" className="p-0 h-auto" asChild>
                        <a href="#">Start Learning</a>
                      </Button>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <div className="h-6 w-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center mr-3 shrink-0">
                      3
                    </div>
                    <div>
                      <h3 className="font-medium">Data Management</h3>
                      <p className="text-sm text-muted-foreground">Learn how to manage data with our API</p>
                      <Button variant="link" className="p-0 h-auto" asChild>
                        <a href="#">Start Learning</a>
                      </Button>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <div className="h-6 w-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center mr-3 shrink-0">
                      4
                    </div>
                    <div>
                      <h3 className="font-medium">Advanced Integration</h3>
                      <p className="text-sm text-muted-foreground">Master advanced integration techniques</p>
                      <Button variant="link" className="p-0 h-auto" asChild>
                        <a href="#">Start Learning</a>
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
              <CardFooter>
                <Button className="w-full" asChild>
                  <a href="#">Start Learning Path</a>
                </Button>
              </CardFooter>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Webhook Integration Path</CardTitle>
                <CardDescription>Learn how to use webhooks for real-time updates</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-start">
                    <div className="h-6 w-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center mr-3 shrink-0">
                      1
                    </div>
                    <div>
                      <h3 className="font-medium">Webhook Basics</h3>
                      <p className="text-sm text-muted-foreground">Learn the fundamentals of webhooks</p>
                      <Button variant="link" className="p-0 h-auto" asChild>
                        <a href="#">Start Learning</a>
                      </Button>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <div className="h-6 w-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center mr-3 shrink-0">
                      2
                    </div>
                    <div>
                      <h3 className="font-medium">Setting Up Endpoints</h3>
                      <p className="text-sm text-muted-foreground">Create secure webhook endpoints</p>
                      <Button variant="link" className="p-0 h-auto" asChild>
                        <a href="#">Start Learning</a>
                      </Button>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <div className="h-6 w-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center mr-3 shrink-0">
                      3
                    </div>
                    <div>
                      <h3 className="font-medium">Event Handling</h3>
                      <p className="text-sm text-muted-foreground">Process webhook events effectively</p>
                      <Button variant="link" className="p-0 h-auto" asChild>
                        <a href="#">Start Learning</a>
                      </Button>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <div className="h-6 w-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center mr-3 shrink-0">
                      4
                    </div>
                    <div>
                      <h3 className="font-medium">Real-time Applications</h3>
                      <p className="text-sm text-muted-foreground">Build real-time applications with webhooks</p>
                      <Button variant="link" className="p-0 h-auto" asChild>
                        <a href="#">Start Learning</a>
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
              <CardFooter>
                <Button className="w-full" asChild>
                  <a href="#">Start Learning Path</a>
                </Button>
              </CardFooter>
            </Card>
          </div>
        </div>

        <div>
          <h2 className="text-2xl font-bold mb-6">Code Snippets</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Authentication</CardTitle>
                <CardDescription>Authenticate with our API</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="bg-muted p-4 rounded-md">
                  <code className="text-sm">
                    {`import { Client } from '@company/sdk';

// Initialize the client
const client = new Client({
  apiKey: 'your_api_key',
  environment: 'production'
});

// Verify authentication
async function verifyAuth() {
  try {
    const result = await client.auth.verify();
    console.log('Authentication successful:', result);
  } catch (error) {
    console.error('Authentication failed:', error);
  }
}`}
                  </code>
                </div>
              </CardContent>
              <CardFooter>
                <Button variant="outline" className="w-full" asChild>
                  <a href="#">
                    <FileCode className="mr-2 h-4 w-4" />
                    View More Auth Snippets
                  </a>
                </Button>
              </CardFooter>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Webhook Handler</CardTitle>
                <CardDescription>Handle webhook events</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="bg-muted p-4 rounded-md">
                  <code className="text-sm">
                    {`import express from 'express';
import { verifyWebhook } from '@company/sdk';

const app = express();
app.use(express.json());

// Webhook endpoint
app.post('/webhooks', (req, res) => {
  const signature = req.headers['x-webhook-signature'];
  
  // Verify the webhook signature
  if (!verifyWebhook(req.body, signature, 'webhook_secret')) {
    return res.status(401).send('Invalid signature');
  }
  
  const event = req.body;
  
  // Handle the event
  console.log('Received event:', event.type);
  
  res.status(200).send('Webhook received');
});`}
                  </code>
                </div>
              </CardContent>
              <CardFooter>
                <Button variant="outline" className="w-full" asChild>
                  <a href="#">
                    <FileCode className="mr-2 h-4 w-4" />
                    View More Webhook Snippets
                  </a>
                </Button>
              </CardFooter>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Data Fetching</CardTitle>
                <CardDescription>Fetch data from our API</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="bg-muted p-4 rounded-md">
                  <code className="text-sm">
                    {`import { Client } from '@company/sdk';

const client = new Client({
  apiKey: 'your_api_key',
  environment: 'production'
});

// Fetch data with pagination
async function fetchData() {
  try {
    const data = await client.data.list({
      limit: 10,
      page: 1,
      sort: 'created_at',
      order: 'desc'
    });
    
    console.log('Fetched data:', data);
    return data;
  } catch (error) {
    console.error('Error fetching data:', error);
    throw error;
  }
}`}
                  </code>
                </div>
              </CardContent>
              <CardFooter>
                <Button variant="outline" className="w-full" asChild>
                  <a href="#">
                    <FileCode className="mr-2 h-4 w-4" />
                    View More Data Snippets
                  </a>
                </Button>
              </CardFooter>
            </Card>
          </div>
          <div className="mt-6 text-center">
            <Button variant="outline" asChild>
              <a href="#">View All Code Snippets</a>
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
