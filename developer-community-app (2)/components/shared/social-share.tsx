"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Copy, Facebook, Link, Linkedin, Share2, Twitter } from "lucide-react"
import { toast } from "@/components/ui/use-toast"
import { shareTo } from "@/lib/social-sharing"

interface SocialShareProps {
  url: string
  title: string
  description?: string
  image?: string
  tags?: string[]
  variant?: "icon" | "button" | "icon-button"
  size?: "sm" | "md" | "lg"
  platforms?: ("twitter" | "facebook" | "linkedin" | "copy" | "email")[]
}

export function SocialShare({
  url,
  title,
  description = "",
  image = "",
  tags = [],
  variant = "icon-button",
  size = "md",
  platforms = ["twitter", "facebook", "linkedin", "copy", "email"],
}: SocialShareProps) {
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [customMessage, setCustomMessage] = useState("")

  const handleShare = (platform: string) => {
    shareTo(platform, {
      url,
      title,
      description,
      image,
      tags,
      message: customMessage,
    })

    if (platform === "copy") {
      toast({
        title: "Link copied to clipboard",
        description: "You can now paste the link anywhere.",
      })
    }

    setIsDialogOpen(false)
  }

  const sizeClasses = {
    sm: "h-8 w-8",
    md: "h-10 w-10",
    lg: "h-12 w-12",
  }

  const renderPlatformIcon = (platform: string) => {
    switch (platform) {
      case "twitter":
        return <Twitter className="h-5 w-5" />
      case "facebook":
        return <Facebook className="h-5 w-5" />
      case "linkedin":
        return <Linkedin className="h-5 w-5" />
      case "copy":
        return <Copy className="h-5 w-5" />
      case "email":
        return <Link className="h-5 w-5" />
      default:
        return <Share2 className="h-5 w-5" />
    }
  }

  const getPlatformName = (platform: string) => {
    switch (platform) {
      case "twitter":
        return "Twitter"
      case "facebook":
        return "Facebook"
      case "linkedin":
        return "LinkedIn"
      case "copy":
        return "Copy Link"
      case "email":
        return "Email"
      default:
        return "Share"
    }
  }

  if (variant === "icon") {
    return (
      <TooltipProvider>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button variant="ghost" size="icon" className="rounded-full">
              <Share2 className="h-5 w-5" />
              <span className="sr-only">Share</span>
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Share this content</DialogTitle>
              <DialogDescription>Choose a platform to share this content.</DialogDescription>
            </DialogHeader>

            <Tabs defaultValue="social">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="social">Social Media</TabsTrigger>
                <TabsTrigger value="custom">Custom Message</TabsTrigger>
              </TabsList>

              <TabsContent value="social" className="mt-4">
                <div className="flex flex-wrap gap-2 justify-center">
                  {platforms.map((platform) => (
                    <Tooltip key={platform}>
                      <TooltipTrigger asChild>
                        <Button
                          variant="outline"
                          size="icon"
                          className={`rounded-full ${sizeClasses[size]}`}
                          onClick={() => handleShare(platform)}
                        >
                          {renderPlatformIcon(platform)}
                          <span className="sr-only">{getPlatformName(platform)}</span>
                        </Button>
                      </TooltipTrigger>
                      <TooltipContent>
                        <p>{getPlatformName(platform)}</p>
                      </TooltipContent>
                    </Tooltip>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="custom" className="mt-4 space-y-4">
                <div className="space-y-2">
                  <h3 className="text-sm font-medium">Customize your message</h3>
                  <Input
                    placeholder="Check out this awesome content!"
                    value={customMessage}
                    onChange={(e) => setCustomMessage(e.target.value)}
                  />
                </div>

                <div className="pt-2">
                  <h3 className="text-sm font-medium mb-2">Preview</h3>
                  <div className="p-3 rounded-md bg-muted">
                    <p className="text-sm">{customMessage || "Check out this awesome content!"}</p>
                    <p className="text-sm text-muted-foreground mt-1 truncate">{url}</p>
                  </div>
                </div>
              </TabsContent>
            </Tabs>

            <DialogFooter className="mt-4">
              <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
                Cancel
              </Button>
              <Button onClick={() => handleShare("twitter")}>Share Now</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </TooltipProvider>
    )
  }

  if (variant === "button") {
    return (
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogTrigger asChild>
          <Button variant="outline">
            <Share2 className="mr-2 h-4 w-4" />
            Share
          </Button>
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Share this content</DialogTitle>
            <DialogDescription>Choose a platform to share this content.</DialogDescription>
          </DialogHeader>

          <div className="grid grid-cols-2 gap-4 py-4">
            {platforms.map((platform) => (
              <Button key={platform} variant="outline" className="justify-start" onClick={() => handleShare(platform)}>
                {renderPlatformIcon(platform)}
                <span className="ml-2">{getPlatformName(platform)}</span>
              </Button>
            ))}
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
              Cancel
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    )
  }

  // Default: icon-button
  return (
    <TooltipProvider>
      <div className="flex space-x-2">
        {platforms.map((platform) => (
          <Tooltip key={platform}>
            <TooltipTrigger asChild>
              <Button variant="outline" size="icon" className="rounded-full" onClick={() => handleShare(platform)}>
                {renderPlatformIcon(platform)}
                <span className="sr-only">{getPlatformName(platform)}</span>
              </Button>
            </TooltipTrigger>
            <TooltipContent>
              <p>{getPlatformName(platform)}</p>
            </TooltipContent>
          </Tooltip>
        ))}
      </div>
    </TooltipProvider>
  )
}
