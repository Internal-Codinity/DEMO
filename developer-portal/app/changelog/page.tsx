import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { AlertCircle, ArrowRight, Calendar, Check, Clock, Search } from "lucide-react"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"

export default function ChangelogPage() {
  const releases = [
    {
      version: "v2.0.0",
      date: "May 15, 2023",
      title: "Major Release: API v2",
      description: "A complete overhaul of our API with new endpoints and improved performance",
      type: "major",
      changes: [
        {
          type: "added",
          description: "New endpoints for user management",
        },
        {
          type: "added",
          description: "GraphQL API support",
        },
        {
          type: "changed",
          description: "Improved authentication flow",
        },
        {
          type: "changed",
          description: "Enhanced rate limiting with better error messages",
        },
        {
          type: "removed",
          description: "Deprecated v1 endpoints (will be removed in 6 months)",
        },
      ],
      breaking: true,
      migrationGuide: "/migration-v2",
    },
    {
      version: "v1.5.0",
      date: "March 10, 2023",
      title: "Feature Release: Webhooks Enhancements",
      description: "New webhook features and improvements",
      type: "minor",
      changes: [
        {
          type: "added",
          description: "Webhook signature verification",
        },
        {
          type: "added",
          description: "Webhook retry configuration",
        },
        {
          type: "fixed",
          description: "Fixed webhook delivery issues",
        },
      ],
      breaking: false,
    },
    {
      version: "v1.4.2",
      date: "February 5, 2023",
      title: "Bug Fix Release",
      description: "Various bug fixes and performance improvements",
      type: "patch",
      changes: [
        {
          type: "fixed",
          description: "Fixed pagination issues in list endpoints",
        },
        {
          type: "fixed",
          description: "Resolved authentication token expiration bug",
        },
        {
          type: "changed",
          description: "Improved error handling for rate limiting",
        },
      ],
      breaking: false,
    },
    {
      version: "v1.4.1",
      date: "January 20, 2023",
      title: "Security Update",
      description: "Important security updates",
      type: "patch",
      changes: [
        {
          type: "security",
          description: "Fixed a security vulnerability in the authentication flow",
        },
        {
          type: "fixed",
          description: "Resolved an issue with token validation",
        },
      ],
      breaking: false,
    },
    {
      version: "v1.4.0",
      date: "December 15, 2022",
      title: "Feature Release: Analytics API",
      description: "New analytics API endpoints and improvements",
      type: "minor",
      changes: [
        {
          type: "added",
          description: "New analytics API endpoints",
        },
        {
          type: "added",
          description: "Data export functionality",
        },
        {
          type: "changed",
          description: "Improved performance for large data sets",
        },
      ],
      breaking: false,
    },
  ]

  const sdkReleases = [
    {
      sdk: "JavaScript",
      version: "v3.2.0",
      date: "May 20, 2023",
      changes: ["Added support for API v2", "Improved TypeScript definitions", "Enhanced error handling"],
    },
    {
      sdk: "Python",
      version: "v2.1.0",
      date: "May 18, 2023",
      changes: ["Added support for API v2", "Improved async support", "Added type hints"],
    },
    {
      sdk: "Go",
      version: "v1.4.0",
      date: "May 17, 2023",
      changes: ["Added support for API v2", "Improved error handling", "Enhanced performance"],
    },
  ]

  const upcomingChanges = [
    {
      title: "API v2.1",
      description: "New features and improvements for API v2",
      estimatedRelease: "Q3 2023",
      status: "In Development",
    },
    {
      title: "New SDKs",
      description: "New SDKs for Ruby and PHP",
      estimatedRelease: "Q3 2023",
      status: "In Development",
    },
    {
      title: "Webhook Enhancements",
      description: "New webhook features and improvements",
      estimatedRelease: "Q4 2023",
      status: "Planning",
    },
  ]

  return (
    <div className="container mx-auto py-8 px-4">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-4">Changelog & Versioning</h1>
        <p className="text-xl text-muted-foreground">
          Stay up to date with the latest changes and updates to our platform
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <div className="flex items-center gap-4 mb-6">
            <div className="relative flex-grow">
              <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Search releases" className="pl-9" />
            </div>
            <Tabs defaultValue="all" className="w-auto">
              <TabsList>
                <TabsTrigger value="all">All</TabsTrigger>
                <TabsTrigger value="major">Major</TabsTrigger>
                <TabsTrigger value="minor">Minor</TabsTrigger>
                <TabsTrigger value="patch">Patch</TabsTrigger>
              </TabsList>
            </Tabs>
          </div>

          <div className="space-y-6">
            {releases.map((release) => (
              <Card key={release.version} className="relative overflow-hidden">
                {release.breaking && (
                  <div className="absolute top-0 right-0 w-20 h-20">
                    <div className="absolute transform rotate-45 bg-destructive text-destructive-foreground text-xs font-semibold py-1 right-[-40px] top-[32px] w-[170px] text-center">
                      Breaking Changes
                    </div>
                  </div>
                )}
                <CardHeader>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <Badge
                        variant={
                          release.type === "major" ? "destructive" : release.type === "minor" ? "default" : "secondary"
                        }
                      >
                        {release.version}
                      </Badge>
                      <div className="flex items-center text-muted-foreground text-sm">
                        <Calendar className="h-4 w-4 mr-1" />
                        <span>{release.date}</span>
                      </div>
                    </div>
                  </div>
                  <CardTitle>{release.title}</CardTitle>
                  <CardDescription>{release.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {release.changes.map((change, index) => (
                      <div key={index} className="flex items-start">
                        <Badge
                          variant="outline"
                          className={
                            change.type === "added"
                              ? "bg-green-500/10 text-green-500 hover:bg-green-500/20 border-green-500/20"
                              : change.type === "changed"
                                ? "bg-blue-500/10 text-blue-500 hover:bg-blue-500/20 border-blue-500/20"
                                : change.type === "removed"
                                  ? "bg-red-500/10 text-red-500 hover:bg-red-500/20 border-red-500/20"
                                  : change.type === "security"
                                    ? "bg-amber-500/10 text-amber-500 hover:bg-amber-500/20 border-amber-500/20"
                                    : "bg-purple-500/10 text-purple-500 hover:bg-purple-500/20 border-purple-500/20"
                          }
                          className="uppercase text-xs mr-2 mt-0.5"
                        >
                          {change.type}
                        </Badge>
                        <span>{change.description}</span>
                      </div>
                    ))}
                  </div>

                  {release.breaking && (
                    <Alert className="mt-4 bg-destructive/10 text-destructive border-destructive/20">
                      <AlertCircle className="h-4 w-4" />
                      <AlertTitle>Breaking Changes</AlertTitle>
                      <AlertDescription>
                        This release contains breaking changes. Please review the migration guide before upgrading.
                      </AlertDescription>
                      <Button variant="link" className="p-0 h-auto mt-2" asChild>
                        <a href={release.migrationGuide}>
                          View Migration Guide
                          <ArrowRight className="ml-1 h-3 w-3" />
                        </a>
                      </Button>
                    </Alert>
                  )}
                </CardContent>
                <CardFooter>
                  <Button variant="outline" className="w-full" asChild>
                    <a href={`/releases/${release.version}`}>View Full Release Notes</a>
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>

          <div className="flex justify-center">
            <Button variant="outline">Load More Releases</Button>
          </div>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>SDK Releases</CardTitle>
              <CardDescription>Latest SDK releases and updates</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {sdkReleases.map((sdk) => (
                  <div key={sdk.sdk} className="border rounded-lg p-3">
                    <div className="flex justify-between items-center mb-2">
                      <h3 className="font-medium">{sdk.sdk} SDK</h3>
                      <Badge variant="outline">{sdk.version}</Badge>
                    </div>
                    <div className="text-sm text-muted-foreground mb-2 flex items-center">
                      <Calendar className="h-3 w-3 mr-1" />
                      <span>{sdk.date}</span>
                    </div>
                    <ul className="text-sm space-y-1 list-disc list-inside">
                      {sdk.changes.map((change, index) => (
                        <li key={index}>{change}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </CardContent>
            <CardFooter>
              <Button variant="outline" className="w-full" asChild>
                <a href="/sdks">View All SDK Releases</a>
              </Button>
            </CardFooter>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Upcoming Changes</CardTitle>
              <CardDescription>What's coming next to our platform</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {upcomingChanges.map((change) => (
                  <div key={change.title} className="border rounded-lg p-3">
                    <h3 className="font-medium">{change.title}</h3>
                    <p className="text-sm text-muted-foreground mb-2">{change.description}</p>
                    <div className="flex justify-between items-center text-sm">
                      <div className="flex items-center">
                        <Clock className="h-3 w-3 mr-1" />
                        <span>{change.estimatedRelease}</span>
                      </div>
                      <Badge variant={change.status === "In Development" ? "default" : "secondary"} className="text-xs">
                        {change.status}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Versioning Policy</CardTitle>
              <CardDescription>How we version our API and SDKs</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <h3 className="font-medium flex items-center">
                    <Badge variant="destructive" className="mr-2">
                      MAJOR
                    </Badge>
                    Breaking Changes
                  </h3>
                  <p className="text-sm text-muted-foreground mt-1">
                    Major version increments indicate breaking changes that require code updates.
                  </p>
                </div>

                <div>
                  <h3 className="font-medium flex items-center">
                    <Badge className="mr-2">MINOR</Badge>
                    New Features
                  </h3>
                  <p className="text-sm text-muted-foreground mt-1">
                    Minor version increments add new functionality in a backward-compatible manner.
                  </p>
                </div>

                <div>
                  <h3 className="font-medium flex items-center">
                    <Badge variant="secondary" className="mr-2">
                      PATCH
                    </Badge>
                    Bug Fixes
                  </h3>
                  <p className="text-sm text-muted-foreground mt-1">
                    Patch version increments include backward-compatible bug fixes.
                  </p>
                </div>

                <div className="pt-2">
                  <Button variant="link" className="p-0 h-auto" asChild>
                    <a href="/versioning-policy">
                      Learn more about our versioning policy
                      <ArrowRight className="ml-1 h-3 w-3" />
                    </a>
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>API Deprecation Schedule</CardTitle>
              <CardDescription>Timeline for API version deprecations</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-start">
                  <div className="h-6 w-6 rounded-full bg-amber-500/20 text-amber-500 flex items-center justify-center mr-3 shrink-0">
                    <Clock className="h-4 w-4" />
                  </div>
                  <div>
                    <h3 className="font-medium">API v1</h3>
                    <p className="text-sm text-muted-foreground">
                      Deprecated: May 15, 2023
                      <br />
                      End of Life: November 15, 2023
                    </p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="h-6 w-6 rounded-full bg-green-500/20 text-green-500 flex items-center justify-center mr-3 shrink-0">
                    <Check className="h-4 w-4" />
                  </div>
                  <div>
                    <h3 className="font-medium">API v2</h3>
                    <p className="text-sm text-muted-foreground">
                      Current: Released May 15, 2023
                      <br />
                      Supported for at least 18 months
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
