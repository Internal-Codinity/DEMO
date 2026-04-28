"use client"

import { useState } from "react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Calendar, MessageSquare, Eye, BarChart, ArrowUpRight } from "lucide-react"

export function SponsorshipRecap() {
  const [period, setPeriod] = useState("30")

  const sponsoredContent = [
    {
      id: 1,
      type: "Event",
      title: "React Developer Meetup",
      date: "May 15, 2025",
      impressions: 12500,
      engagement: 3450,
      ctr: 27.6,
      sentiment: "Positive",
    },
    {
      id: 2,
      type: "Blog Post",
      title: "Building Scalable APIs with Our Platform",
      date: "May 10, 2025",
      impressions: 8700,
      engagement: 2340,
      ctr: 26.9,
      sentiment: "Positive",
    },
    {
      id: 3,
      type: "Hackathon",
      title: "AI Innovation Challenge",
      date: "May 5-7, 2025",
      impressions: 15600,
      engagement: 4250,
      ctr: 27.2,
      sentiment: "Very Positive",
    },
    {
      id: 4,
      type: "Webinar",
      title: "DevOps Best Practices",
      date: "April 28, 2025",
      impressions: 7200,
      engagement: 1850,
      ctr: 25.7,
      sentiment: "Neutral",
    },
  ]

  return (
    <div className="space-y-4">
      <Tabs defaultValue="all">
        <TabsList className="mb-4">
          <TabsTrigger value="all">All Content</TabsTrigger>
          <TabsTrigger value="events">Events</TabsTrigger>
          <TabsTrigger value="content">Blog Posts</TabsTrigger>
          <TabsTrigger value="hackathons">Hackathons</TabsTrigger>
        </TabsList>
        <TabsContent value="all">
          <div className="space-y-4">
            {sponsoredContent.map((content) => (
              <div key={content.id} className="rounded-lg border overflow-hidden">
                <div className="flex flex-col md:flex-row md:items-center justify-between p-4 gap-4">
                  <div className="flex items-start gap-4">
                    <div className="rounded-full bg-primary/10 p-3 text-primary">
                      {content.type === "Event" ? (
                        <Calendar className="h-5 w-5" />
                      ) : content.type === "Blog Post" ? (
                        <MessageSquare className="h-5 w-5" />
                      ) : content.type === "Hackathon" ? (
                        <BarChart className="h-5 w-5" />
                      ) : (
                        <Eye className="h-5 w-5" />
                      )}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <Badge variant="outline" className="bg-primary/10 text-primary border-primary/20">
                          {content.type}
                        </Badge>
                        <Badge variant="outline">{content.date}</Badge>
                      </div>
                      <h3 className="font-medium mt-1">{content.title}</h3>
                      <div className="flex items-center gap-2 mt-1">
                        <Badge
                          variant="outline"
                          className={
                            content.sentiment === "Very Positive"
                              ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                              : content.sentiment === "Positive"
                                ? "bg-green-50 text-green-700 border-green-200"
                                : content.sentiment === "Neutral"
                                  ? "bg-blue-50 text-blue-700 border-blue-200"
                                  : "bg-amber-50 text-amber-700 border-amber-200"
                          }
                        >
                          {content.sentiment} Sentiment
                        </Badge>
                      </div>
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-4 md:w-auto w-full">
                    <div className="text-center">
                      <p className="text-xs text-muted-foreground">Impressions</p>
                      <p className="font-medium">{content.impressions.toLocaleString()}</p>
                    </div>
                    <div className="text-center">
                      <p className="text-xs text-muted-foreground">Engagement</p>
                      <p className="font-medium">{content.engagement.toLocaleString()}</p>
                    </div>
                    <div className="text-center">
                      <p className="text-xs text-muted-foreground">CTR</p>
                      <p className="font-medium">{content.ctr}%</p>
                    </div>
                  </div>
                </div>
                <div className="bg-muted/50 p-4 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <ArrowUpRight className="h-4 w-4 text-emerald-600" />
                    <span className="text-sm text-emerald-600 font-medium">
                      {content.type === "Event"
                        ? "245 registrations"
                        : content.type === "Blog Post"
                          ? "12 min avg. read time"
                          : content.type === "Hackathon"
                            ? "187 participants"
                            : "32 questions answered"}
                    </span>
                  </div>
                  <Button size="sm">View Details</Button>
                </div>
              </div>
            ))}
          </div>
        </TabsContent>
        <TabsContent value="events">
          <div className="space-y-4">
            {sponsoredContent
              .filter((content) => content.type === "Event" || content.type === "Webinar")
              .map((content) => (
                <div key={content.id} className="rounded-lg border overflow-hidden">
                  <div className="flex flex-col md:flex-row md:items-center justify-between p-4 gap-4">
                    <div className="flex items-start gap-4">
                      <div className="rounded-full bg-primary/10 p-3 text-primary">
                        <Calendar className="h-5 w-5" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <Badge variant="outline" className="bg-primary/10 text-primary border-primary/20">
                            {content.type}
                          </Badge>
                          <Badge variant="outline">{content.date}</Badge>
                        </div>
                        <h3 className="font-medium mt-1">{content.title}</h3>
                        <div className="flex items-center gap-2 mt-1">
                          <Badge
                            variant="outline"
                            className={
                              content.sentiment === "Very Positive"
                                ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                                : content.sentiment === "Positive"
                                  ? "bg-green-50 text-green-700 border-green-200"
                                  : content.sentiment === "Neutral"
                                    ? "bg-blue-50 text-blue-700 border-blue-200"
                                    : "bg-amber-50 text-amber-700 border-amber-200"
                            }
                          >
                            {content.sentiment} Sentiment
                          </Badge>
                        </div>
                      </div>
                    </div>
                    <div className="grid grid-cols-3 gap-4 md:w-auto w-full">
                      <div className="text-center">
                        <p className="text-xs text-muted-foreground">Impressions</p>
                        <p className="font-medium">{content.impressions.toLocaleString()}</p>
                      </div>
                      <div className="text-center">
                        <p className="text-xs text-muted-foreground">Engagement</p>
                        <p className="font-medium">{content.engagement.toLocaleString()}</p>
                      </div>
                      <div className="text-center">
                        <p className="text-xs text-muted-foreground">CTR</p>
                        <p className="font-medium">{content.ctr}%</p>
                      </div>
                    </div>
                  </div>
                  <div className="bg-muted/50 p-4 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <ArrowUpRight className="h-4 w-4 text-emerald-600" />
                      <span className="text-sm text-emerald-600 font-medium">
                        {content.type === "Event" ? "245 registrations" : "32 questions answered"}
                      </span>
                    </div>
                    <Button size="sm">View Details</Button>
                  </div>
                </div>
              ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
