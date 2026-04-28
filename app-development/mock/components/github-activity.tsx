"use client"

import { useState } from "react"
import { Calendar, Code, GitBranch, GitCommit, GitPullRequest, Star } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"

interface GithubEvent {
  id: string
  type: "push" | "pull_request" | "issue" | "star" | "fork" | "release"
  repo: {
    name: string
    url: string
  }
  actor: {
    login: string
    avatar: string
  }
  payload: {
    action?: string
    ref?: string
    commits?: {
      message: string
      url: string
    }[]
    issue?: {
      number: number
      title: string
    }
    pull_request?: {
      number: number
      title: string
      state: string
    }
  }
  created_at: string
}

interface GithubActivityProps {
  username: string
  events: GithubEvent[]
  repos?: {
    name: string
    description: string
    stars: number
    forks: number
    language: string
  }[]
  compact?: boolean
}

export default function GithubActivity({ username, events, repos, compact = false }: GithubActivityProps) {
  const [activeTab, setActiveTab] = useState("activity")

  // Format date
  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    })
  }

  // Get event icon
  const getEventIcon = (type: string) => {
    switch (type) {
      case "push":
        return <GitCommit className="h-4 w-4" />
      case "pull_request":
        return <GitPullRequest className="h-4 w-4" />
      case "issue":
        return <Code className="h-4 w-4" />
      case "star":
        return <Star className="h-4 w-4" />
      case "fork":
        return <GitBranch className="h-4 w-4" />
      default:
        return <Calendar className="h-4 w-4" />
    }
  }

  // Get event color
  const getEventColor = (type: string) => {
    switch (type) {
      case "push":
        return "bg-green-500"
      case "pull_request":
        return "bg-purple-500"
      case "issue":
        return "bg-blue-500"
      case "star":
        return "bg-yellow-500"
      case "fork":
        return "bg-orange-500"
      default:
        return "bg-gray-500"
    }
  }

  // Get event description
  const getEventDescription = (event: GithubEvent) => {
    switch (event.type) {
      case "push":
        return (
          <>
            pushed to <span className="font-medium">{event.payload.ref?.replace("refs/heads/", "")}</span> at{" "}
            <span className="font-medium">{event.repo.name}</span>
          </>
        )
      case "pull_request":
        return (
          <>
            {event.payload.action} pull request{" "}
            <span className="font-medium">#{event.payload.pull_request?.number}</span> at{" "}
            <span className="font-medium">{event.repo.name}</span>
          </>
        )
      case "issue":
        return (
          <>
            {event.payload.action} issue <span className="font-medium">#{event.payload.issue?.number}</span> at{" "}
            <span className="font-medium">{event.repo.name}</span>
          </>
        )
      case "star":
        return (
          <>
            starred <span className="font-medium">{event.repo.name}</span>
          </>
        )
      case "fork":
        return (
          <>
            forked <span className="font-medium">{event.repo.name}</span>
          </>
        )
      default:
        return (
          <>
            activity on <span className="font-medium">{event.repo.name}</span>
          </>
        )
    }
  }

  if (compact) {
    return (
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-lg flex items-center">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="mr-2"
            >
              <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
              <path d="M9 18c-4.51 2-5-2-7-2" />
            </svg>
            GitHub Activity
          </CardTitle>
        </CardHeader>
        <CardContent className="pt-0">
          <div className="space-y-3">
            {events.slice(0, 3).map((event) => (
              <div key={event.id} className="flex items-start">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center mr-3 ${getEventColor(event.type)}`}
                >
                  {getEventIcon(event.type)}
                </div>
                <div className="flex-1">
                  <div className="flex items-center text-sm">
                    <span className="font-medium mr-1">{event.actor.login}</span>
                    <span className="text-muted">{getEventDescription(event)}</span>
                  </div>
                  <div className="text-xs text-muted mt-1">{formatDate(event.created_at)}</div>
                </div>
              </div>
            ))}
          </div>
          <Button variant="ghost" size="sm" className="w-full mt-3 text-xs">
            View all activity
          </Button>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg flex items-center">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="mr-2"
            >
              <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
              <path d="M9 18c-4.51 2-5-2-7-2" />
            </svg>
            GitHub Profile: {username}
          </CardTitle>
          <Button variant="outline" size="sm">
            Connect
          </Button>
        </div>
        <Tabs defaultValue="activity" className="w-full mt-2" onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="activity">Activity</TabsTrigger>
            <TabsTrigger value="repos">Repositories</TabsTrigger>
          </TabsList>
        </Tabs>
      </CardHeader>
      <CardContent className="pt-2">
        {activeTab === "activity" ? (
          <div className="space-y-4">
            {events.map((event) => (
              <div key={event.id} className="flex items-start">
                <Avatar className="h-10 w-10 mr-3">
                  <AvatarImage src={event.actor.avatar || "/placeholder.svg"} alt={event.actor.login} />
                  <AvatarFallback>{event.actor.login.charAt(0).toUpperCase()}</AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <div className="flex items-center">
                    <span className="font-medium mr-1">{event.actor.login}</span>
                    <span className="text-muted text-sm">{getEventDescription(event)}</span>
                  </div>
                  {event.type === "push" && event.payload.commits && event.payload.commits.length > 0 && (
                    <div className="mt-2 bg-muted/30 rounded-lg p-2 text-sm">
                      <div className="font-medium mb-1">Commit message:</div>
                      <div className="text-muted">{event.payload.commits[0].message}</div>
                    </div>
                  )}
                  {event.type === "pull_request" && event.payload.pull_request && (
                    <div className="mt-2 bg-muted/30 rounded-lg p-2 text-sm">
                      <div className="font-medium mb-1">PR #{event.payload.pull_request.number}:</div>
                      <div className="text-muted">{event.payload.pull_request.title}</div>
                    </div>
                  )}
                  <div className="text-xs text-muted mt-2">{formatDate(event.created_at)}</div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="space-y-4">
            {repos?.map((repo, index) => (
              <div key={index} className="border border-border rounded-lg p-4">
                <h3 className="font-medium mb-1">{repo.name}</h3>
                <p className="text-sm text-muted mb-3">{repo.description}</p>
                <div className="flex items-center space-x-4 text-xs">
                  {repo.language && (
                    <div className="flex items-center">
                      <div className="w-2 h-2 rounded-full bg-accent-purple mr-1"></div>
                      {repo.language}
                    </div>
                  )}
                  <div className="flex items-center">
                    <Star className="h-3 w-3 mr-1" />
                    {repo.stars}
                  </div>
                  <div className="flex items-center">
                    <GitBranch className="h-3 w-3 mr-1" />
                    {repo.forks}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
