"use client"

import { useState } from "react"
import { CheckCircle, Clock, XCircle } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export function DeploymentHistory({ deployments = [] }: { deployments?: any[] }) {
  const [filter, setFilter] = useState("all")
  const [search, setSearch] = useState("")

  // Add null check for deployments
  const filteredDeployments = deployments
    ? deployments.filter((deployment) => {
        const matchesFilter = filter === "all" || deployment.status.toLowerCase() === filter.toLowerCase()
        const matchesSearch =
          search === "" ||
          deployment.project.toLowerCase().includes(search.toLowerCase()) ||
          deployment.environment.toLowerCase().includes(search.toLowerCase())

        return matchesFilter && matchesSearch
      })
    : []

  const getStatusIcon = (status: string) => {
    switch (status.toLowerCase()) {
      case "success":
        return <CheckCircle className="h-4 w-4 text-green-500" />
      case "failed":
        return <XCircle className="h-4 w-4 text-red-500" />
      case "in progress":
        return <Clock className="h-4 w-4 text-blue-500" />
      default:
        return null
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Deployment History</CardTitle>
        <CardDescription>Recent deployments across all projects</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="flex items-center gap-4">
            <Input
              placeholder="Search deployments..."
              className="max-w-sm"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <Select defaultValue="all" onValueChange={setFilter}>
              <SelectTrigger className="w-[150px]">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="success">Success</SelectItem>
                <SelectItem value="failed">Failed</SelectItem>
                <SelectItem value="in progress">In Progress</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="rounded-md border">
            <div className="grid grid-cols-12 gap-4 p-4 font-medium border-b">
              <div className="col-span-3">Project</div>
              <div className="col-span-2">Environment</div>
              <div className="col-span-2">Version</div>
              <div className="col-span-2">Date</div>
              <div className="col-span-1">Status</div>
              <div className="col-span-2">Actions</div>
            </div>
            <div className="divide-y">
              {filteredDeployments.length > 0 ? (
                filteredDeployments.map((deployment, index) => (
                  <div key={index} className="grid grid-cols-12 gap-4 p-4 items-center">
                    <div className="col-span-3 font-medium">{deployment.project}</div>
                    <div className="col-span-2 text-sm">{deployment.environment}</div>
                    <div className="col-span-2 text-sm">{deployment.version}</div>
                    <div className="col-span-2 text-sm">{deployment.date}</div>
                    <div className="col-span-1">
                      <div className="flex items-center">
                        {getStatusIcon(deployment.status)}
                        <span className="ml-2 text-sm">{deployment.status}</span>
                      </div>
                    </div>
                    <div className="col-span-2 flex gap-2">
                      <Button variant="outline" size="sm">
                        Logs
                      </Button>
                      <Button variant="ghost" size="sm">
                        Details
                      </Button>
                    </div>
                  </div>
                ))
              ) : (
                <div className="p-4 text-center text-muted-foreground">No deployments found</div>
              )}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
