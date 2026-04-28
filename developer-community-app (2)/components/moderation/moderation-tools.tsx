"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Textarea } from "@/components/ui/textarea"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Switch } from "@/components/ui/switch"
import { AlertTriangle, Ban, CheckCircle, Eye, Flag, Shield, Trash2, XCircle } from "lucide-react"
import type { ModerationAction, ModerationReport, AutoModerationRule } from "@/lib/moderation"

interface ModerationToolsProps {
  communityId: string
}

export function ModerationTools({ communityId }: ModerationToolsProps) {
  const [reports, setReports] = useState<ModerationReport[]>([
    {
      id: "1",
      type: "post",
      contentId: "post-1",
      reporterId: "user-1",
      reason: "spam",
      description: "This post contains spam content",
      status: "pending",
      createdAt: new Date(),
      content: {
        title: "Check out this amazing deal!",
        excerpt: "Click here to get 90% off on everything...",
        author: "spammer123",
      },
    },
    {
      id: "2",
      type: "comment",
      contentId: "comment-1",
      reporterId: "user-2",
      reason: "harassment",
      description: "Inappropriate language and personal attacks",
      status: "pending",
      createdAt: new Date(),
      content: {
        text: "You are completely wrong and stupid...",
        author: "angry_user",
      },
    },
  ])

  const [autoRules, setAutoRules] = useState<AutoModerationRule[]>([
    {
      id: "1",
      name: "Spam Detection",
      description: "Automatically flag posts with excessive links",
      enabled: true,
      trigger: "keyword",
      conditions: ["http", "www", "click here"],
      action: "flag",
      severity: "medium",
    },
    {
      id: "2",
      name: "Profanity Filter",
      description: "Block posts containing profanity",
      enabled: true,
      trigger: "keyword",
      conditions: ["badword1", "badword2"],
      action: "block",
      severity: "high",
    },
  ])

  const [selectedReport, setSelectedReport] = useState<ModerationReport | null>(null)
  const [isActionDialogOpen, setIsActionDialogOpen] = useState(false)
  const [actionReason, setActionReason] = useState("")

  const handleModerationAction = (reportId: string, action: ModerationAction) => {
    setReports(
      reports.map((report) =>
        report.id === reportId
          ? { ...report, status: action === "approve" ? "approved" : "rejected", resolvedAt: new Date() }
          : report,
      ),
    )
    setIsActionDialogOpen(false)
    setSelectedReport(null)
    setActionReason("")
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "pending":
        return "bg-yellow-500"
      case "approved":
        return "bg-green-500"
      case "rejected":
        return "bg-red-500"
      default:
        return "bg-gray-500"
    }
  }

  const getReasonIcon = (reason: string) => {
    switch (reason) {
      case "spam":
        return <Flag className="h-4 w-4" />
      case "harassment":
        return <AlertTriangle className="h-4 w-4" />
      case "inappropriate":
        return <XCircle className="h-4 w-4" />
      default:
        return <Flag className="h-4 w-4" />
    }
  }

  return (
    <div className="space-y-6">
      <Tabs defaultValue="reports" className="space-y-4">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="reports">Reports</TabsTrigger>
          <TabsTrigger value="auto-mod">Auto Moderation</TabsTrigger>
          <TabsTrigger value="banned-users">Banned Users</TabsTrigger>
          <TabsTrigger value="settings">Settings</TabsTrigger>
        </TabsList>

        <TabsContent value="reports" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Pending Reports</CardTitle>
                <AlertTriangle className="h-4 w-4 text-yellow-500" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{reports.filter((r) => r.status === "pending").length}</div>
                <p className="text-xs text-muted-foreground">Awaiting review</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Resolved Today</CardTitle>
                <CheckCircle className="h-4 w-4 text-green-500" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">12</div>
                <p className="text-xs text-muted-foreground">+2 from yesterday</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Auto Actions</CardTitle>
                <Shield className="h-4 w-4 text-blue-500" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">8</div>
                <p className="text-xs text-muted-foreground">Automated today</p>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Recent Reports</CardTitle>
              <CardDescription>Review and take action on reported content</CardDescription>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-[500px]">
                <div className="space-y-4">
                  {reports.map((report) => (
                    <div key={report.id} className="border rounded-lg p-4 space-y-3">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                          {getReasonIcon(report.reason)}
                          <Badge variant="outline">{report.type}</Badge>
                          <Badge className={getStatusColor(report.status)}>{report.status}</Badge>
                        </div>
                        <div className="text-sm text-muted-foreground">{report.createdAt.toLocaleDateString()}</div>
                      </div>

                      <div>
                        <p className="font-medium">Reason: {report.reason}</p>
                        <p className="text-sm text-muted-foreground">{report.description}</p>
                      </div>

                      <div className="bg-muted p-3 rounded">
                        {report.type === "post" && report.content.title && (
                          <div>
                            <p className="font-medium">{report.content.title}</p>
                            <p className="text-sm text-muted-foreground">{report.content.excerpt}</p>
                            <p className="text-xs text-muted-foreground">by {report.content.author}</p>
                          </div>
                        )}
                        {report.type === "comment" && report.content.text && (
                          <div>
                            <p className="text-sm">{report.content.text}</p>
                            <p className="text-xs text-muted-foreground">by {report.content.author}</p>
                          </div>
                        )}
                      </div>

                      {report.status === "pending" && (
                        <div className="flex space-x-2">
                          <Dialog open={isActionDialogOpen} onOpenChange={setIsActionDialogOpen}>
                            <DialogTrigger asChild>
                              <Button variant="outline" size="sm" onClick={() => setSelectedReport(report)}>
                                <Eye className="h-4 w-4 mr-2" />
                                Review
                              </Button>
                            </DialogTrigger>
                            <DialogContent>
                              <DialogHeader>
                                <DialogTitle>Review Report</DialogTitle>
                                <DialogDescription>Take action on this reported content</DialogDescription>
                              </DialogHeader>
                              {selectedReport && (
                                <div className="space-y-4">
                                  <div>
                                    <Label>Content Preview</Label>
                                    <div className="bg-muted p-3 rounded mt-2">
                                      {selectedReport.type === "post" && selectedReport.content.title && (
                                        <div>
                                          <p className="font-medium">{selectedReport.content.title}</p>
                                          <p className="text-sm text-muted-foreground">
                                            {selectedReport.content.excerpt}
                                          </p>
                                        </div>
                                      )}
                                      {selectedReport.type === "comment" && selectedReport.content.text && (
                                        <p className="text-sm">{selectedReport.content.text}</p>
                                      )}
                                    </div>
                                  </div>
                                  <div>
                                    <Label htmlFor="action-reason">Action Reason (Optional)</Label>
                                    <Textarea
                                      id="action-reason"
                                      value={actionReason}
                                      onChange={(e) => setActionReason(e.target.value)}
                                      placeholder="Explain your decision..."
                                    />
                                  </div>
                                </div>
                              )}
                              <DialogFooter>
                                <Button
                                  variant="outline"
                                  onClick={() => selectedReport && handleModerationAction(selectedReport.id, "approve")}
                                >
                                  <CheckCircle className="h-4 w-4 mr-2" />
                                  Approve
                                </Button>
                                <Button
                                  variant="destructive"
                                  onClick={() => selectedReport && handleModerationAction(selectedReport.id, "reject")}
                                >
                                  <XCircle className="h-4 w-4 mr-2" />
                                  Reject
                                </Button>
                              </DialogFooter>
                            </DialogContent>
                          </Dialog>
                          <Button
                            variant="destructive"
                            size="sm"
                            onClick={() => handleModerationAction(report.id, "reject")}
                          >
                            <Trash2 className="h-4 w-4 mr-2" />
                            Remove
                          </Button>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </ScrollArea>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="auto-mod" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Auto Moderation Rules</CardTitle>
              <CardDescription>Configure automatic content moderation</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {autoRules.map((rule) => (
                  <div key={rule.id} className="border rounded-lg p-4">
                    <div className="flex items-center justify-between">
                      <div className="space-y-1">
                        <div className="flex items-center space-x-2">
                          <h3 className="font-medium">{rule.name}</h3>
                          <Badge
                            variant={
                              rule.severity === "high"
                                ? "destructive"
                                : rule.severity === "medium"
                                  ? "default"
                                  : "secondary"
                            }
                          >
                            {rule.severity}
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground">{rule.description}</p>
                        <div className="flex items-center space-x-2 text-xs text-muted-foreground">
                          <span>Action: {rule.action}</span>
                          <span>•</span>
                          <span>Trigger: {rule.trigger}</span>
                        </div>
                      </div>
                      <Switch
                        checked={rule.enabled}
                        onCheckedChange={(enabled) => {
                          setAutoRules(autoRules.map((r) => (r.id === rule.id ? { ...r, enabled } : r)))
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="banned-users" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Banned Users</CardTitle>
              <CardDescription>Manage banned community members</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-center py-8">
                <Ban className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground">No banned users</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="settings" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Moderation Settings</CardTitle>
              <CardDescription>Configure community moderation preferences</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <Label>Auto-approve trusted users</Label>
                  <p className="text-sm text-muted-foreground">Skip moderation for users with high reputation</p>
                </div>
                <Switch />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <Label>Require approval for new posts</Label>
                  <p className="text-sm text-muted-foreground">All new posts must be approved by moderators</p>
                </div>
                <Switch />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <Label>Enable community reporting</Label>
                  <p className="text-sm text-muted-foreground">Allow users to report inappropriate content</p>
                </div>
                <Switch defaultChecked />
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
