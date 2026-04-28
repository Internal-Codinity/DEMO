"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { getUserActivity } from "@/lib/data-utils"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { formatDistanceToNow } from "date-fns"

export function ProfileActivity() {
  const activity = getUserActivity()

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-xl">Recent Activity</CardTitle>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="all">
          <TabsList className="grid grid-cols-4 mb-6">
            <TabsTrigger value="all">All</TabsTrigger>
            <TabsTrigger value="code">Code</TabsTrigger>
            <TabsTrigger value="social">Social</TabsTrigger>
            <TabsTrigger value="learning">Learning</TabsTrigger>
          </TabsList>

          <TabsContent value="all" className="space-y-4">
            {activity.map((item, index) => (
              <div key={index} className="flex gap-4 pb-4 border-b border-border last:border-0 last:pb-0">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center shrink-0"
                  style={{ backgroundColor: `${item.color}20` }}
                >
                  {item.icon}
                </div>

                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="font-medium">{item.platform}</span>
                    <span className="text-xs text-muted">
                      {formatDistanceToNow(new Date(item.date), { addSuffix: true })}
                    </span>
                  </div>
                  <p className="text-sm">{item.description}</p>

                  {item.type === "contribution" && (
                    <a
                      href={item.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-accent-blue hover:underline mt-1 inline-block"
                    >
                      View contribution
                    </a>
                  )}

                  {item.type === "social" && item.comments && (
                    <div className="mt-2 pl-4 border-l-2 border-border">
                      {item.comments.map((comment, idx) => (
                        <div key={idx} className="flex items-start gap-2 mt-2">
                          <Avatar className="w-6 h-6">
                            <AvatarImage src={comment.avatarUrl || "/placeholder.svg"} alt={comment.author} />
                            <AvatarFallback>{comment.author[0]}</AvatarFallback>
                          </Avatar>
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="text-xs font-medium">{comment.author}</span>
                              <span className="text-xs text-muted">
                                {formatDistanceToNow(new Date(comment.date), { addSuffix: true })}
                              </span>
                            </div>
                            <p className="text-xs">{comment.text}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </TabsContent>

          <TabsContent value="code">
            <div className="text-center py-6 text-muted">Filtered activity will appear here</div>
          </TabsContent>

          <TabsContent value="social">
            <div className="text-center py-6 text-muted">Filtered activity will appear here</div>
          </TabsContent>

          <TabsContent value="learning">
            <div className="text-center py-6 text-muted">Filtered activity will appear here</div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  )
}
