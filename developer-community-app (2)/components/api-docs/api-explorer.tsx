"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { Copy, Play, Save } from "lucide-react"
import { toast } from "@/components/ui/use-toast"

interface ApiEndpoint {
  id: string
  method: string
  path: string
  description: string
  parameters: {
    type: "path" | "query" | "body"
    name: string
    dataType: string
    required: boolean
    description: string
    defaultValue?: string
  }[]
}

const API_ENDPOINTS: ApiEndpoint[] = [
  {
    id: "list-communities",
    method: "GET",
    path: "/v1/communities",
    description: "List all communities",
    parameters: [
      {
        type: "query",
        name: "page",
        dataType: "integer",
        required: false,
        description: "Page number",
        defaultValue: "1",
      },
      {
        type: "query",
        name: "limit",
        dataType: "integer",
        required: false,
        description: "Results per page",
        defaultValue: "20",
      },
      {
        type: "query",
        name: "sort",
        dataType: "string",
        required: false,
        description: "Sort field",
        defaultValue: "created_at",
      },
    ],
  },
  {
    id: "get-community",
    method: "GET",
    path: "/v1/communities/{community_id}",
    description: "Get a specific community",
    parameters: [
      {
        type: "path",
        name: "community_id",
        dataType: "string",
        required: true,
        description: "Community ID",
      },
    ],
  },
  {
    id: "create-community",
    method: "POST",
    path: "/v1/communities",
    description: "Create a new community",
    parameters: [
      {
        type: "body",
        name: "name",
        dataType: "string",
        required: true,
        description: "Community name",
      },
      {
        type: "body",
        name: "description",
        dataType: "string",
        required: false,
        description: "Community description",
      },
      {
        type: "body",
        name: "privacy",
        dataType: "string",
        required: false,
        description: "Privacy setting (public or private)",
        defaultValue: "public",
      },
    ],
  },
  {
    id: "update-community",
    method: "PUT",
    path: "/v1/communities/{community_id}",
    description: "Update a community",
    parameters: [
      {
        type: "path",
        name: "community_id",
        dataType: "string",
        required: true,
        description: "Community ID",
      },
      {
        type: "body",
        name: "name",
        dataType: "string",
        required: false,
        description: "Community name",
      },
      {
        type: "body",
        name: "description",
        dataType: "string",
        required: false,
        description: "Community description",
      },
      {
        type: "body",
        name: "privacy",
        dataType: "string",
        required: false,
        description: "Privacy setting (public or private)",
      },
    ],
  },
  {
    id: "delete-community",
    method: "DELETE",
    path: "/v1/communities/{community_id}",
    description: "Delete a community",
    parameters: [
      {
        type: "path",
        name: "community_id",
        dataType: "string",
        required: true,
        description: "Community ID",
      },
    ],
  },
]

export function ApiExplorer() {
  const [selectedEndpoint, setSelectedEndpoint] = useState<ApiEndpoint>(API_ENDPOINTS[0])
  const [apiKey, setApiKey] = useState("")
  const [paramValues, setParamValues] = useState<Record<string, string>>({})
  const [requestBody, setRequestBody] = useState("{}")
  const [response, setResponse] = useState<{
    status?: number
    headers?: Record<string, string>
    body?: any
  }>({})
  const [isLoading, setIsLoading] = useState(false)
  const [savedRequests, setSavedRequests] = useState<
    { name: string; endpoint: ApiEndpoint; params: Record<string, string> }[]
  >([])

  const handleEndpointChange = (endpointId: string) => {
    const endpoint = API_ENDPOINTS.find((e) => e.id === endpointId)
    if (endpoint) {
      setSelectedEndpoint(endpoint)

      // Reset parameter values
      const initialParams: Record<string, string> = {}
      endpoint.parameters.forEach((param) => {
        if (param.defaultValue) {
          initialParams[param.name] = param.defaultValue
        } else {
          initialParams[param.name] = ""
        }
      })
      setParamValues(initialParams)

      // Reset request body if it's a POST or PUT
      if (endpoint.method === "POST" || endpoint.method === "PUT") {
        const bodyParams = endpoint.parameters.filter((p) => p.type === "body")
        const bodyObj: Record<string, string> = {}
        bodyParams.forEach((param) => {
          if (param.defaultValue) {
            bodyObj[param.name] = param.defaultValue
          } else {
            bodyObj[param.name] = ""
          }
        })
        setRequestBody(JSON.stringify(bodyObj, null, 2))
      } else {
        setRequestBody("{}")
      }

      // Reset response
      setResponse({})
    }
  }

  const handleParamChange = (name: string, value: string) => {
    setParamValues((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const buildUrl = () => {
    let url = `https://api.example.com${selectedEndpoint.path}`

    // Replace path parameters
    const pathParams = selectedEndpoint.parameters.filter((p) => p.type === "path")
    pathParams.forEach((param) => {
      url = url.replace(`{${param.name}}`, paramValues[param.name] || `:${param.name}`)
    })

    // Add query parameters
    const queryParams = selectedEndpoint.parameters.filter((p) => p.type === "query")
    if (queryParams.length > 0) {
      url += "?"
      url += queryParams
        .filter((param) => paramValues[param.name])
        .map((param) => `${param.name}=${encodeURIComponent(paramValues[param.name])}`)
        .join("&")
    }

    return url
  }

  const handleSendRequest = () => {
    setIsLoading(true)

    // In a real app, this would make an actual API request
    // For this demo, we'll simulate a response
    setTimeout(() => {
      const mockResponse = {
        status: 200,
        headers: {
          "Content-Type": "application/json",
          "X-RateLimit-Limit": "100",
          "X-RateLimit-Remaining": "99",
          "X-RateLimit-Reset": "1620000000",
        },
        body: {
          success: true,
          data: {},
        },
      }

      // Customize mock response based on endpoint
      if (selectedEndpoint.id === "list-communities") {
        mockResponse.body.data = {
          communities: [
            { id: "comm-1", name: "Developer Community", member_count: 120 },
            { id: "comm-2", name: "Design Community", member_count: 85 },
            { id: "comm-3", name: "Marketing Community", member_count: 64 },
          ],
          pagination: {
            total: 3,
            page: Number.parseInt(paramValues.page || "1"),
            limit: Number.parseInt(paramValues.limit || "20"),
            pages: 1,
          },
        }
      } else if (selectedEndpoint.id === "get-community") {
        mockResponse.body.data = {
          community: {
            id: paramValues.community_id || "comm-1",
            name: "Developer Community",
            description: "A community for developers to share knowledge and collaborate",
            privacy: "public",
            member_count: 120,
            created_at: "2023-01-15T12:00:00Z",
            updated_at: "2023-05-20T08:30:00Z",
          },
        }
      } else if (selectedEndpoint.id === "create-community") {
        try {
          const body = JSON.parse(requestBody)
          mockResponse.status = 201
          mockResponse.body.data = {
            community: {
              id: "comm-new",
              name: body.name || "New Community",
              description: body.description || "",
              privacy: body.privacy || "public",
              member_count: 1,
              created_at: new Date().toISOString(),
              updated_at: new Date().toISOString(),
            },
          }
        } catch (error) {
          mockResponse.status = 400
          mockResponse.body = {
            success: false,
            error: "Invalid JSON in request body",
          }
        }
      } else if (selectedEndpoint.id === "update-community") {
        try {
          const body = JSON.parse(requestBody)
          mockResponse.body.data = {
            community: {
              id: paramValues.community_id || "comm-1",
              name: body.name || "Updated Community",
              description: body.description || "Updated description",
              privacy: body.privacy || "public",
              member_count: 120,
              created_at: "2023-01-15T12:00:00Z",
              updated_at: new Date().toISOString(),
            },
          }
        } catch (error) {
          mockResponse.status = 400
          mockResponse.body = {
            success: false,
            error: "Invalid JSON in request body",
          }
        }
      } else if (selectedEndpoint.id === "delete-community") {
        mockResponse.status = 204
        mockResponse.body = null
      }

      setResponse(mockResponse)
      setIsLoading(false)
    }, 1000)
  }

  const handleSaveRequest = () => {
    const name = prompt("Enter a name for this request:")
    if (name) {
      setSavedRequests((prev) => [
        ...prev,
        {
          name,
          endpoint: selectedEndpoint,
          params: { ...paramValues },
        },
      ])

      toast({
        title: "Request saved",
        description: `"${name}" has been added to your saved requests.`,
      })
    }
  }

  const handleLoadRequest = (index: number) => {
    const saved = savedRequests[index]
    setSelectedEndpoint(saved.endpoint)
    setParamValues(saved.params)

    // Update request body if needed
    if (saved.endpoint.method === "POST" || saved.endpoint.method === "PUT") {
      const bodyParams = saved.endpoint.parameters.filter((p) => p.type === "body")
      const bodyObj: Record<string, string> = {}
      bodyParams.forEach((param) => {
        bodyObj[param.name] = saved.params[param.name] || ""
      })
      setRequestBody(JSON.stringify(bodyObj, null, 2))
    }
  }

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
    toast({
      title: "Copied to clipboard",
      description: "The content has been copied to your clipboard.",
    })
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <Card>
        <CardHeader>
          <CardTitle>Request</CardTitle>
          <CardDescription>Configure and send API requests.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="api-key">API Key</Label>
              <Input
                id="api-key"
                type="password"
                placeholder="Enter your API key"
                value={apiKey}
                onChange={(e) => setApiKey(e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="endpoint">Endpoint</Label>
              <Select value={selectedEndpoint.id} onValueChange={handleEndpointChange}>
                <SelectTrigger id="endpoint">
                  <SelectValue placeholder="Select an endpoint" />
                </SelectTrigger>
                <SelectContent>
                  {API_ENDPOINTS.map((endpoint) => (
                    <SelectItem key={endpoint.id} value={endpoint.id}>
                      <span className="font-mono">
                        <span
                          className={
                            endpoint.method === "GET"
                              ? "text-green-600"
                              : endpoint.method === "POST"
                                ? "text-blue-600"
                                : endpoint.method === "PUT"
                                  ? "text-amber-600"
                                  : "text-red-600"
                          }
                        >
                          {endpoint.method}
                        </span>{" "}
                        {endpoint.path}
                      </span>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <p className="text-sm text-muted-foreground mt-1">{selectedEndpoint.description}</p>
            </div>

            {selectedEndpoint.parameters.filter((p) => p.type === "path" || p.type === "query").length > 0 && (
              <div className="space-y-2">
                <Label>Parameters</Label>
                <div className="space-y-4">
                  {selectedEndpoint.parameters
                    .filter((p) => p.type === "path" || p.type === "query")
                    .map((param) => (
                      <div key={param.name} className="grid grid-cols-3 gap-2 items-center">
                        <Label htmlFor={param.name} className="text-sm">
                          {param.name}
                          {param.required && <span className="text-red-500 ml-1">*</span>}
                        </Label>
                        <Input
                          id={param.name}
                          placeholder={param.description}
                          value={paramValues[param.name] || ""}
                          onChange={(e) => handleParamChange(param.name, e.target.value)}
                          className="col-span-2"
                        />
                      </div>
                    ))}
                </div>
              </div>
            )}

            {(selectedEndpoint.method === "POST" || selectedEndpoint.method === "PUT") && (
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <Label htmlFor="request-body">Request Body</Label>
                  <Button variant="ghost" size="sm" onClick={() => copyToClipboard(requestBody)}>
                    <Copy className="h-4 w-4" />
                  </Button>
                </div>
                <Textarea
                  id="request-body"
                  value={requestBody}
                  onChange={(e) => setRequestBody(e.target.value)}
                  className="font-mono h-40"
                />
              </div>
            )}

            <div className="pt-2">
              <Label>Request URL</Label>
              <div className="flex items-center mt-1 p-2 bg-muted rounded-md">
                <code className="text-sm flex-1 overflow-x-auto">{buildUrl()}</code>
                <Button variant="ghost" size="sm" onClick={() => copyToClipboard(buildUrl())}>
                  <Copy className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        </CardContent>
        <CardFooter className="flex justify-between">
          <Button variant="outline" onClick={handleSaveRequest}>
            <Save className="mr-2 h-4 w-4" />
            Save
          </Button>
          <Button onClick={handleSendRequest} disabled={isLoading}>
            <Play className="mr-2 h-4 w-4" />
            {isLoading ? "Sending..." : "Send Request"}
          </Button>
        </CardFooter>
      </Card>

      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Response</CardTitle>
            <CardDescription>View the API response.</CardDescription>
          </CardHeader>
          <CardContent>
            {Object.keys(response).length === 0 ? (
              <div className="text-center py-8 text-muted-foreground">Send a request to see the response</div>
            ) : (
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label>Status</Label>
                  <div className="p-2 bg-muted rounded-md">
                    <code
                      className={
                        response.status && response.status >= 200 && response.status < 300
                          ? "text-green-600"
                          : "text-red-600"
                      }
                    >
                      {response.status}
                    </code>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>Headers</Label>
                  <div className="p-2 bg-muted rounded-md">
                    <pre className="text-sm">
                      {response.headers &&
                        Object.entries(response.headers).map(([key, value]) => (
                          <div key={key}>
                            <span className="font-semibold">{key}</span>: {value}
                          </div>
                        ))}
                    </pre>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <Label>Body</Label>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => copyToClipboard(JSON.stringify(response.body, null, 2))}
                    >
                      <Copy className="h-4 w-4" />
                    </Button>
                  </div>
                  <div className="p-2 bg-muted rounded-md max-h-80 overflow-auto">
                    <pre className="text-sm">{response.body ? JSON.stringify(response.body, null, 2) : "No body"}</pre>
                  </div>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {savedRequests.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle>Saved Requests</CardTitle>
              <CardDescription>Your saved API requests.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {savedRequests.map((request, index) => (
                  <Button
                    key={index}
                    variant="outline"
                    className="w-full justify-start"
                    onClick={() => handleLoadRequest(index)}
                  >
                    <span
                      className={
                        request.endpoint.method === "GET"
                          ? "text-green-600"
                          : request.endpoint.method === "POST"
                            ? "text-blue-600"
                            : request.endpoint.method === "PUT"
                              ? "text-amber-600"
                              : "text-red-600"
                      }
                    >
                      {request.endpoint.method}
                    </span>
                    <span className="ml-2 truncate">{request.name}</span>
                  </Button>
                ))}
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
