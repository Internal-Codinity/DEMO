import type { Metadata } from "next"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ApiExplorer } from "@/components/api-docs/api-explorer"

export const metadata: Metadata = {
  title: "API Documentation",
  description: "Developer documentation for the platform API",
}

export default function ApiDocsPage() {
  return (
    <div className="container max-w-7xl py-10">
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">API Documentation</h1>
          <p className="text-muted-foreground">
            Comprehensive documentation for developers to integrate with our platform.
          </p>
        </div>

        <Tabs defaultValue="overview">
          <TabsList className="grid w-full grid-cols-4 mb-8">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="reference">API Reference</TabsTrigger>
            <TabsTrigger value="explorer">API Explorer</TabsTrigger>
            <TabsTrigger value="examples">Code Examples</TabsTrigger>
          </TabsList>

          <TabsContent value="overview">
            <Card>
              <CardHeader>
                <CardTitle>API Overview</CardTitle>
                <CardDescription>Learn about our API capabilities and how to get started.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <section className="space-y-4">
                  <h2 className="text-xl font-semibold">Introduction</h2>
                  <p>
                    Our RESTful API allows developers to integrate with our platform and access its features
                    programmatically. You can create and manage communities, interact with content, and build custom
                    integrations.
                  </p>
                </section>

                <section className="space-y-4">
                  <h2 className="text-xl font-semibold">Authentication</h2>
                  <p>
                    All API requests require authentication using API keys or OAuth 2.0. To get started, generate an API
                    key in your developer settings.
                  </p>
                  <div className="bg-muted p-4 rounded-md">
                    <pre className="text-sm">
                      <code>
                        {`// Example API request with authentication
fetch('https://api.example.com/v1/communities', {
  headers: {
    'Authorization': 'Bearer YOUR_API_KEY',
    'Content-Type': 'application/json'
  }
})`}
                      </code>
                    </pre>
                  </div>
                </section>

                <section className="space-y-4">
                  <h2 className="text-xl font-semibold">Rate Limits</h2>
                  <p>
                    API requests are subject to rate limiting to ensure fair usage. The default rate limit is 100
                    requests per minute per API key.
                  </p>
                  <p>Rate limit headers are included in all API responses:</p>
                  <ul className="list-disc pl-6 space-y-2">
                    <li>
                      <code>X-RateLimit-Limit</code>: Maximum number of requests allowed in a period
                    </li>
                    <li>
                      <code>X-RateLimit-Remaining</code>: Number of requests remaining in the current period
                    </li>
                    <li>
                      <code>X-RateLimit-Reset</code>: Time when the rate limit will reset (Unix timestamp)
                    </li>
                  </ul>
                </section>

                <section className="space-y-4">
                  <h2 className="text-xl font-semibold">Webhooks</h2>
                  <p>
                    Webhooks allow you to receive real-time notifications when specific events occur in your
                    communities. Configure webhooks in your developer settings.
                  </p>
                  <p>Available webhook events include:</p>
                  <ul className="list-disc pl-6 space-y-2">
                    <li>community.created</li>
                    <li>community.updated</li>
                    <li>member.joined</li>
                    <li>post.created</li>
                    <li>comment.created</li>
                    <li>And many more...</li>
                  </ul>
                </section>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="reference">
            <Card>
              <CardHeader>
                <CardTitle>API Reference</CardTitle>
                <CardDescription>Detailed documentation for all API endpoints.</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-8">
                  <section className="space-y-4">
                    <h2 className="text-xl font-semibold">Communities</h2>

                    <div className="border rounded-md">
                      <div className="p-4 border-b bg-muted/50">
                        <div className="flex items-center">
                          <span className="px-2 py-1 text-xs font-medium rounded bg-green-100 text-green-800 mr-2">
                            GET
                          </span>
                          <code className="text-sm">/v1/communities</code>
                        </div>
                        <p className="mt-2 text-sm">List all communities</p>
                      </div>
                      <div className="p-4">
                        <h3 className="text-sm font-medium mb-2">Query Parameters</h3>
                        <div className="space-y-2">
                          <div className="grid grid-cols-3 text-sm">
                            <div className="font-medium">page</div>
                            <div>integer</div>
                            <div className="text-muted-foreground">Page number (default: 1)</div>
                          </div>
                          <div className="grid grid-cols-3 text-sm">
                            <div className="font-medium">limit</div>
                            <div>integer</div>
                            <div className="text-muted-foreground">Results per page (default: 20, max: 100)</div>
                          </div>
                          <div className="grid grid-cols-3 text-sm">
                            <div className="font-medium">sort</div>
                            <div>string</div>
                            <div className="text-muted-foreground">Sort field (created_at, name, member_count)</div>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="border rounded-md">
                      <div className="p-4 border-b bg-muted/50">
                        <div className="flex items-center">
                          <span className="px-2 py-1 text-xs font-medium rounded bg-blue-100 text-blue-800 mr-2">
                            POST
                          </span>
                          <code className="text-sm">/v1/communities</code>
                        </div>
                        <p className="mt-2 text-sm">Create a new community</p>
                      </div>
                      <div className="p-4">
                        <h3 className="text-sm font-medium mb-2">Request Body</h3>
                        <div className="space-y-2">
                          <div className="grid grid-cols-3 text-sm">
                            <div className="font-medium">name</div>
                            <div>string</div>
                            <div className="text-muted-foreground">Community name (required)</div>
                          </div>
                          <div className="grid grid-cols-3 text-sm">
                            <div className="font-medium">description</div>
                            <div>string</div>
                            <div className="text-muted-foreground">Community description</div>
                          </div>
                          <div className="grid grid-cols-3 text-sm">
                            <div className="font-medium">privacy</div>
                            <div>string</div>
                            <div className="text-muted-foreground">public or private (default: public)</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </section>

                  <section className="space-y-4">
                    <h2 className="text-xl font-semibold">Members</h2>

                    <div className="border rounded-md">
                      <div className="p-4 border-b bg-muted/50">
                        <div className="flex items-center">
                          <span className="px-2 py-1 text-xs font-medium rounded bg-green-100 text-green-800 mr-2">
                            GET
                          </span>
                          <code className="text-sm">/v1/communities/{"{community_id}"}/members</code>
                        </div>
                        <p className="mt-2 text-sm">List all members in a community</p>
                      </div>
                    </div>

                    <div className="border rounded-md">
                      <div className="p-4 border-b bg-muted/50">
                        <div className="flex items-center">
                          <span className="px-2 py-1 text-xs font-medium rounded bg-blue-100 text-blue-800 mr-2">
                            POST
                          </span>
                          <code className="text-sm">/v1/communities/{"{community_id}"}/members</code>
                        </div>
                        <p className="mt-2 text-sm">Add a member to a community</p>
                      </div>
                    </div>
                  </section>

                  <section className="space-y-4">
                    <h2 className="text-xl font-semibold">Posts</h2>

                    <div className="border rounded-md">
                      <div className="p-4 border-b bg-muted/50">
                        <div className="flex items-center">
                          <span className="px-2 py-1 text-xs font-medium rounded bg-green-100 text-green-800 mr-2">
                            GET
                          </span>
                          <code className="text-sm">/v1/communities/{"{community_id}"}/posts</code>
                        </div>
                        <p className="mt-2 text-sm">List all posts in a community</p>
                      </div>
                    </div>

                    <div className="border rounded-md">
                      <div className="p-4 border-b bg-muted/50">
                        <div className="flex items-center">
                          <span className="px-2 py-1 text-xs font-medium rounded bg-blue-100 text-blue-800 mr-2">
                            POST
                          </span>
                          <code className="text-sm">/v1/communities/{"{community_id}"}/posts</code>
                        </div>
                        <p className="mt-2 text-sm">Create a new post in a community</p>
                      </div>
                    </div>
                  </section>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="explorer">
            <ApiExplorer />
          </TabsContent>

          <TabsContent value="examples">
            <Card>
              <CardHeader>
                <CardTitle>Code Examples</CardTitle>
                <CardDescription>Sample code snippets for common API operations in various languages.</CardDescription>
              </CardHeader>
              <CardContent>
                <Tabs defaultValue="javascript">
                  <TabsList className="mb-4">
                    <TabsTrigger value="javascript">JavaScript</TabsTrigger>
                    <TabsTrigger value="python">Python</TabsTrigger>
                    <TabsTrigger value="ruby">Ruby</TabsTrigger>
                    <TabsTrigger value="php">PHP</TabsTrigger>
                  </TabsList>

                  <TabsContent value="javascript">
                    <div className="bg-muted p-4 rounded-md">
                      <pre className="text-sm">
                        <code>
                          {`// List all communities
async function listCommunities() {
  const response = await fetch('https://api.example.com/v1/communities', {
    headers: {
      'Authorization': 'Bearer YOUR_API_KEY',
      'Content-Type': 'application/json'
    }
  });
  
  const data = await response.json();
  return data.communities;
}

// Create a new community
async function createCommunity(name, description, privacy = 'public') {
  const response = await fetch('https://api.example.com/v1/communities', {
    method: 'POST',
    headers: {
      'Authorization': 'Bearer YOUR_API_KEY',
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      name,
      description,
      privacy
    })
  });
  
  const data = await response.json();
  return data.community;
}

// Add a member to a community
async function addMember(communityId, userId, role = 'member') {
  const response = await fetch(\`https://api.example.com/v1/communities/\${communityId}/members\`, {
    method: 'POST',
    headers: {
      'Authorization': 'Bearer YOUR_API_KEY',
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      user_id: userId,
      role
    })
  });
  
  return response.status === 201;
}`}
                        </code>
                      </pre>
                    </div>
                  </TabsContent>

                  <TabsContent value="python">
                    <div className="bg-muted p-4 rounded-md">
                      <pre className="text-sm">
                        <code>
                          {`import requests

API_KEY = "YOUR_API_KEY"
BASE_URL = "https://api.example.com/v1"

headers = {
    "Authorization": f"Bearer {API_KEY}",
    "Content-Type": "application/json"
}

# List all communities
def list_communities(page=1, limit=20):
    response = requests.get(
        f"{BASE_URL}/communities",
        headers=headers,
        params={"page": page, "limit": limit}
    )
    
    response.raise_for_status()
    return response.json()["communities"]

# Create a new community
def create_community(name, description, privacy="public"):
    response = requests.post(
        f"{BASE_URL}/communities",
        headers=headers,
        json={
            "name": name,
            "description": description,
            "privacy": privacy
        }
    )
    
    response.raise_for_status()
    return response.json()["community"]

# Add a member to a community
def add_member(community_id, user_id, role="member"):
    response = requests.post(
        f"{BASE_URL}/communities/{community_id}/members",
        headers=headers,
        json={
            "user_id": user_id,
            "role": role
        }
    )
    
    return response.status_code == 201`}
                        </code>
                      </pre>
                    </div>
                  </TabsContent>

                  <TabsContent value="ruby">
                    <div className="bg-muted p-4 rounded-md">
                      <pre className="text-sm">
                        <code>
                          {`require 'net/http'
require 'uri'
require 'json'

API_KEY = 'YOUR_API_KEY'
BASE_URL = 'https://api.example.com/v1'

# List all communities
def list_communities(page: 1, limit: 20)
  uri = URI("#{BASE_URL}/communities")
  uri.query = URI.encode_www_form({
    page: page,
    limit: limit
  })
  
  request = Net::HTTP::Get.new(uri)
  request['Authorization'] = "Bearer #{API_KEY}"
  request['Content-Type'] = 'application/json'
  
  response = Net::HTTP.start(uri.hostname, uri.port, use_ssl: true) do |http|
    http.request(request)
  end
  
  JSON.parse(response.body)['communities']
end

# Create a new community
def create_community(name, description, privacy: 'public')
  uri = URI("#{BASE_URL}/communities")
  
  request = Net::HTTP::Post.new(uri)
  request['Authorization'] = "Bearer #{API_KEY}"
  request['Content-Type'] = 'application/json'
  request.body = {
    name: name,
    description: description,
    privacy: privacy
  }.to_json
  
  response = Net::HTTP.start(uri.hostname, uri.port, use_ssl: true) do |http|
    http.request(request)
  end
  
  JSON.parse(response.body)['community']
end`}
                        </code>
                      </pre>
                    </div>
                  </TabsContent>

                  <TabsContent value="php">
                    <div className="bg-muted p-4 rounded-md">
                      <pre className="text-sm">
                        <code>
                          {`<?php
$API_KEY = 'YOUR_API_KEY';
$BASE_URL = 'https://api.example.com/v1';

// List all communities
function listCommunities($page = 1, $limit = 20) {
    global $API_KEY, $BASE_URL;
    
    $url = $BASE_URL . '/communities?page=' . $page . '&limit=' . $limit;
    
    $ch = curl_init($url);
    curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
    curl_setopt($ch, CURLOPT_HTTPHEADER, [
        'Authorization: Bearer ' . $API_KEY,
        'Content-Type: application/json'
    ]);
    
    $response = curl_exec($ch);
    curl_close($ch);
    
    $data = json_decode($response, true);
    return $data['communities'];
}

// Create a new community
function createCommunity($name, $description, $privacy = 'public') {
    global $API_KEY, $BASE_URL;
    
    $url = $BASE_URL . '/communities';
    
    $data = [
        'name' => $name,
        'description' => $description,
        'privacy' => $privacy
    ];
    
    $ch = curl_init($url);
    curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
    curl_setopt($ch, CURLOPT_POST, true);
    curl_setopt($ch, CURLOPT_POSTFIELDS, json_encode($data));
    curl_setopt($ch, CURLOPT_HTTPHEADER, [
        'Authorization: Bearer ' . $API_KEY,
        'Content-Type: application/json'
    ]);
    
    $response = curl_exec($ch);
    curl_close($ch);
    
    $data = json_decode($response, true);
    return $data['community'];
}
?>`}
                        </code>
                      </pre>
                    </div>
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
