"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { getIntegrations } from "@/lib/data-utils"
import { CheckCircle, PlusCircle } from "lucide-react"

export function ProfileIntegrations() {
  const integrations = getIntegrations()

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="text-xl">Connected Platforms</CardTitle>
            <CardDescription>Connect your developer accounts to build a comprehensive profile</CardDescription>
          </div>
          <Button variant="outline" size="sm">
            <PlusCircle className="h-4 w-4 mr-2" />
            Add Platform
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="connected">
          <TabsList className="grid grid-cols-2 mb-6">
            <TabsTrigger value="connected">Connected ({integrations.connected.length})</TabsTrigger>
            <TabsTrigger value="available">Available ({integrations.available.length})</TabsTrigger>
          </TabsList>

          <TabsContent value="connected">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {integrations.connected.map((integration) => (
                <Card key={integration.id} className="overflow-hidden">
                  <div className="h-1" style={{ backgroundColor: integration.color }} />
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-3">
                        <div
                          className="w-10 h-10 rounded-full flex items-center justify-center"
                          style={{ backgroundColor: `${integration.color}20` }}
                        >
                          {integration.icon}
                        </div>
                        <div>
                          <h3 className="font-medium">{integration.name}</h3>
                          <p className="text-xs text-muted">{integration.username}</p>
                        </div>
                      </div>
                      <CheckCircle className="h-5 w-5 text-green-500" />
                    </div>

                    <div className="mt-4 grid grid-cols-2 gap-2 text-sm">
                      {integration.stats.map((stat, index) => (
                        <div key={index} className="space-y-1">
                          <p className="text-xs text-muted">{stat.label}</p>
                          <p className="font-medium">{stat.value}</p>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="available">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {integrations.available.map((integration) => (
                <Card key={integration.id} className="overflow-hidden">
                  <div className="h-1" style={{ backgroundColor: integration.color }} />
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-3">
                        <div
                          className="w-10 h-10 rounded-full flex items-center justify-center"
                          style={{ backgroundColor: `${integration.color}20` }}
                        >
                          {integration.icon}
                        </div>
                        <div>
                          <h3 className="font-medium">{integration.name}</h3>
                          <p className="text-xs text-muted">{integration.description}</p>
                        </div>
                      </div>
                    </div>

                    <Button className="w-full mt-4" size="sm">
                      Connect
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  )
}
