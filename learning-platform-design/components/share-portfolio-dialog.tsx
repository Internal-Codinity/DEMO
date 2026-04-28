"use client"

import { useState } from "react"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Share2, Copy, Mail, QrCode, Download } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

interface SharePortfolioDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  portfolioUrl: string
  portfolioTitle: string
}

export function SharePortfolioDialog({ open, onOpenChange, portfolioUrl, portfolioTitle }: SharePortfolioDialogProps) {
  const { toast } = useToast()

  const [shareSettings, setShareSettings] = useState({
    includeProjects: true,
    includeSkills: true,
    includeTimeline: true,
    includeContact: true,
    allowComments: false,
    trackViews: true,
  })

  const [customMessage, setCustomMessage] = useState("")
  const [recipientEmail, setRecipientEmail] = useState("")
  const [shareVia, setShareVia] = useState("link")

  const shareUrl = `${portfolioUrl}?shared=true`
  const embedCode = `<iframe src="${shareUrl}" width="100%" height="600" frameborder="0"></iframe>`

  const handleCopyLink = () => {
    navigator.clipboard.writeText(shareUrl)
    toast({
      title: "Link Copied! 📋",
      description: "Portfolio link copied to clipboard",
    })
  }

  const handleCopyEmbed = () => {
    navigator.clipboard.writeText(embedCode)
    toast({
      title: "Embed Code Copied! 📋",
      description: "Embed code copied to clipboard",
    })
  }

  const handleEmailShare = () => {
    if (!recipientEmail.trim()) {
      toast({
        title: "Error",
        description: "Please enter a recipient email",
        variant: "destructive",
      })
      return
    }

    const subject = `Check out my portfolio: ${portfolioTitle}`
    const body = `${customMessage}\n\nView my portfolio: ${shareUrl}`
    const mailtoUrl = `mailto:${recipientEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`

    window.open(mailtoUrl)
    toast({
      title: "Email Opened! 📧",
      description: "Email client opened with portfolio link",
    })
  }

  const handleSocialShare = (platform: string) => {
    const text = `Check out my developer portfolio: ${portfolioTitle}`
    let url = ""

    switch (platform) {
      case "twitter":
        url = `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(shareUrl)}`
        break
      case "linkedin":
        url = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`
        break
      case "facebook":
        url = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`
        break
    }

    if (url) {
      window.open(url, "_blank", "width=600,height=400")
      toast({
        title: "Shared! 🚀",
        description: `Portfolio shared on ${platform}`,
      })
    }
  }

  const handleGenerateQR = () => {
    toast({
      title: "QR Code Generated! 📱",
      description: "QR code for your portfolio has been generated",
    })
  }

  const handleDownloadCard = () => {
    toast({
      title: "Card Downloaded! 💳",
      description: "Portfolio business card downloaded",
    })
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Share2 className="h-5 w-5" />
            Share Portfolio
          </DialogTitle>
          <DialogDescription>Share your portfolio with others and control what they can see</DialogDescription>
        </DialogHeader>

        <Tabs defaultValue="link">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="link">Link</TabsTrigger>
            <TabsTrigger value="email">Email</TabsTrigger>
            <TabsTrigger value="social">Social</TabsTrigger>
            <TabsTrigger value="embed">Embed</TabsTrigger>
          </TabsList>

          <TabsContent value="link" className="space-y-4">
            <div className="space-y-4">
              <div className="space-y-2">
                <Label>Portfolio Link</Label>
                <div className="flex gap-2">
                  <Input value={shareUrl} readOnly className="flex-1" />
                  <Button variant="outline" onClick={handleCopyLink} className="gap-2">
                    <Copy className="h-4 w-4" />
                    Copy
                  </Button>
                </div>
              </div>

              <div className="space-y-3">
                <Label>Share Settings</Label>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="include-projects">Include Projects</Label>
                    <Switch
                      id="include-projects"
                      checked={shareSettings.includeProjects}
                      onCheckedChange={(checked) => setShareSettings((prev) => ({ ...prev, includeProjects: checked }))}
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <Label htmlFor="include-skills">Include Skills</Label>
                    <Switch
                      id="include-skills"
                      checked={shareSettings.includeSkills}
                      onCheckedChange={(checked) => setShareSettings((prev) => ({ ...prev, includeSkills: checked }))}
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <Label htmlFor="include-timeline">Include Timeline</Label>
                    <Switch
                      id="include-timeline"
                      checked={shareSettings.includeTimeline}
                      onCheckedChange={(checked) => setShareSettings((prev) => ({ ...prev, includeTimeline: checked }))}
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <Label htmlFor="include-contact">Include Contact Info</Label>
                    <Switch
                      id="include-contact"
                      checked={shareSettings.includeContact}
                      onCheckedChange={(checked) => setShareSettings((prev) => ({ ...prev, includeContact: checked }))}
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <Label htmlFor="allow-comments">Allow Comments</Label>
                    <Switch
                      id="allow-comments"
                      checked={shareSettings.allowComments}
                      onCheckedChange={(checked) => setShareSettings((prev) => ({ ...prev, allowComments: checked }))}
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <Label htmlFor="track-views">Track Views</Label>
                    <Switch
                      id="track-views"
                      checked={shareSettings.trackViews}
                      onCheckedChange={(checked) => setShareSettings((prev) => ({ ...prev, trackViews: checked }))}
                    />
                  </div>
                </div>
              </div>

              <div className="flex gap-2">
                <Button variant="outline" onClick={handleGenerateQR} className="gap-2">
                  <QrCode className="h-4 w-4" />
                  Generate QR Code
                </Button>
                <Button variant="outline" onClick={handleDownloadCard} className="gap-2">
                  <Download className="h-4 w-4" />
                  Download Card
                </Button>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="email" className="space-y-4">
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="recipient-email">Recipient Email</Label>
                <Input
                  id="recipient-email"
                  type="email"
                  value={recipientEmail}
                  onChange={(e) => setRecipientEmail(e.target.value)}
                  placeholder="Enter email address"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="custom-message">Custom Message (Optional)</Label>
                <Textarea
                  id="custom-message"
                  value={customMessage}
                  onChange={(e) => setCustomMessage(e.target.value)}
                  placeholder="Add a personal message..."
                  className="min-h-[100px]"
                />
              </div>

              <Button onClick={handleEmailShare} className="w-full gap-2">
                <Mail className="h-4 w-4" />
                Send Email
              </Button>
            </div>
          </TabsContent>

          <TabsContent value="social" className="space-y-4">
            <div className="space-y-4">
              <div className="grid gap-3">
                <Button variant="outline" onClick={() => handleSocialShare("twitter")} className="justify-start gap-3">
                  <div className="w-5 h-5 bg-blue-400 rounded"></div>
                  Share on Twitter
                </Button>
                <Button variant="outline" onClick={() => handleSocialShare("linkedin")} className="justify-start gap-3">
                  <div className="w-5 h-5 bg-blue-600 rounded"></div>
                  Share on LinkedIn
                </Button>
                <Button variant="outline" onClick={() => handleSocialShare("facebook")} className="justify-start gap-3">
                  <div className="w-5 h-5 bg-blue-500 rounded"></div>
                  Share on Facebook
                </Button>
              </div>

              <div className="p-4 bg-muted rounded-lg">
                <h4 className="font-medium mb-2">Share Preview</h4>
                <div className="text-sm text-muted-foreground">
                  <p className="font-medium">{portfolioTitle}</p>
                  <p>Check out my developer portfolio showcasing my projects and skills</p>
                  <p className="text-primary">{shareUrl}</p>
                </div>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="embed" className="space-y-4">
            <div className="space-y-4">
              <div className="space-y-2">
                <Label>Embed Code</Label>
                <Textarea value={embedCode} readOnly className="min-h-[100px] font-mono text-sm" />
                <Button variant="outline" onClick={handleCopyEmbed} className="gap-2">
                  <Copy className="h-4 w-4" />
                  Copy Embed Code
                </Button>
              </div>

              <div className="space-y-2">
                <Label>Preview</Label>
                <div className="border rounded-lg p-4 bg-muted">
                  <div className="text-sm text-muted-foreground">Embedded portfolio preview would appear here</div>
                </div>
              </div>

              <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                <h4 className="font-medium text-blue-900 mb-2">Embed Instructions</h4>
                <ul className="text-sm text-blue-700 space-y-1">
                  <li>• Copy the embed code above</li>
                  <li>• Paste it into your website's HTML</li>
                  <li>• Adjust width and height as needed</li>
                  <li>• The portfolio will be responsive within the iframe</li>
                </ul>
              </div>
            </div>
          </TabsContent>
        </Tabs>

        <div className="flex justify-end gap-2 pt-4 border-t">
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Close
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
