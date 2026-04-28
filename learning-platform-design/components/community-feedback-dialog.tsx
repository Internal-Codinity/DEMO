"use client"

import { useState } from "react"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Star, MessageSquare, ThumbsUp, Send, Flag } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

interface FeedbackItem {
  id: string
  author: {
    name: string
    avatar?: string
    reputation: number
  }
  type: "review" | "suggestion" | "question" | "issue"
  content: string
  rating?: number
  helpful: number
  createdAt: Date
  replies: any[]
}

interface CommunityFeedbackDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  targetTitle: string
  targetType: "roadmap" | "project" | "module"
  existingFeedback: FeedbackItem[]
  onSubmitFeedback: (feedback: any) => void
}

export function CommunityFeedbackDialog({
  open,
  onOpenChange,
  targetTitle,
  targetType,
  existingFeedback,
  onSubmitFeedback,
}: CommunityFeedbackDialogProps) {
  const { toast } = useToast()

  const [feedbackType, setFeedbackType] = useState("review")
  const [feedbackContent, setFeedbackContent] = useState("")
  const [rating, setRating] = useState(5)
  const [isAnonymous, setIsAnonymous] = useState(false)

  const handleSubmit = () => {
    if (!feedbackContent.trim()) {
      toast({
        title: "Error",
        description: "Please provide some feedback content",
        variant: "destructive",
      })
      return
    }

    const feedback = {
      id: `feedback-${Date.now()}`,
      type: feedbackType,
      content: feedbackContent.trim(),
      rating: feedbackType === "review" ? rating : undefined,
      isAnonymous,
      targetTitle,
      targetType,
      createdAt: new Date(),
    }

    onSubmitFeedback(feedback)

    toast({
      title: "Feedback Submitted! 💬",
      description: "Thank you for contributing to the community",
    })

    // Reset form
    setFeedbackContent("")
    setRating(5)
    setFeedbackType("review")
    onOpenChange(false)
  }

  const handleMarkHelpful = (feedbackId: string) => {
    toast({
      title: "Marked as Helpful! 👍",
      description: "Your vote has been recorded",
    })
  }

  const handleReply = (feedbackId: string) => {
    toast({
      title: "Reply Feature",
      description: "Reply functionality would be implemented here",
    })
  }

  const handleReport = (feedbackId: string) => {
    toast({
      title: "Reported",
      description: "Thank you for helping keep our community safe",
    })
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <MessageSquare className="h-5 w-5" />
            Community Feedback: {targetTitle}
          </DialogTitle>
          <DialogDescription>
            Share your thoughts and see what others are saying about this {targetType}
          </DialogDescription>
        </DialogHeader>

        <div className="grid gap-6 md:grid-cols-2">
          {/* Add Feedback */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Add Your Feedback</h3>

            <div className="space-y-3">
              <Label>Feedback Type</Label>
              <RadioGroup value={feedbackType} onValueChange={setFeedbackType}>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="review" id="review" />
                  <Label htmlFor="review">Review - Rate and review overall</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="suggestion" id="suggestion" />
                  <Label htmlFor="suggestion">Suggestion - Propose improvements</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="question" id="question" />
                  <Label htmlFor="question">Question - Ask for clarification</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="issue" id="issue" />
                  <Label htmlFor="issue">Issue - Report a problem</Label>
                </div>
              </RadioGroup>
            </div>

            {feedbackType === "review" && (
              <div className="space-y-2">
                <Label>Rating</Label>
                <div className="flex items-center gap-1">
                  {Array.from({ length: 5 }, (_, i) => (
                    <Star
                      key={i}
                      className={`h-6 w-6 cursor-pointer ${
                        i < rating ? "fill-yellow-400 text-yellow-400" : "text-gray-300"
                      }`}
                      onClick={() => setRating(i + 1)}
                    />
                  ))}
                  <span className="ml-2 text-sm text-muted-foreground">{rating}/5</span>
                </div>
              </div>
            )}

            <div className="space-y-2">
              <Label htmlFor="feedback-content">
                {feedbackType === "review"
                  ? "Your Review"
                  : feedbackType === "suggestion"
                    ? "Your Suggestion"
                    : feedbackType === "question"
                      ? "Your Question"
                      : "Issue Description"}{" "}
                *
              </Label>
              <Textarea
                id="feedback-content"
                value={feedbackContent}
                onChange={(e) => setFeedbackContent(e.target.value)}
                placeholder={
                  feedbackType === "review"
                    ? "Share your experience with this roadmap..."
                    : feedbackType === "suggestion"
                      ? "How could this be improved?"
                      : feedbackType === "question"
                        ? "What would you like to know?"
                        : "Describe the issue you encountered..."
                }
                className="min-h-[120px]"
              />
            </div>

            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => onOpenChange(false)}>
                Cancel
              </Button>
              <Button onClick={handleSubmit} className="gap-2">
                <Send className="h-4 w-4" />
                Submit Feedback
              </Button>
            </div>
          </div>

          {/* Existing Feedback */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold">Community Feedback</h3>
              <Badge variant="outline">{existingFeedback.length} responses</Badge>
            </div>

            <div className="space-y-4 max-h-[500px] overflow-y-auto">
              {existingFeedback.map((feedback) => (
                <div key={feedback.id} className="p-4 border rounded-lg space-y-3">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <Avatar className="h-8 w-8">
                        <AvatarImage src={feedback.author.avatar || "/placeholder.svg"} />
                        <AvatarFallback>{feedback.author.name.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-medium">{feedback.author.name}</span>
                          <Badge variant="outline" className="text-xs">
                            {feedback.author.reputation} rep
                          </Badge>
                        </div>
                        <div className="flex items-center gap-2 mt-1">
                          <Badge variant={feedback.type === "review" ? "default" : "secondary"} className="text-xs">
                            {feedback.type}
                          </Badge>
                          {feedback.rating && (
                            <div className="flex items-center">
                              {Array.from({ length: 5 }, (_, i) => (
                                <Star
                                  key={i}
                                  className={`h-3 w-3 ${
                                    i < feedback.rating! ? "fill-yellow-400 text-yellow-400" : "text-gray-300"
                                  }`}
                                />
                              ))}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                    <span className="text-xs text-muted-foreground">{feedback.createdAt.toLocaleDateString()}</span>
                  </div>

                  <p className="text-sm">{feedback.content}</p>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Button
                        variant="ghost"
                        size="sm"
                        className="gap-1 text-xs"
                        onClick={() => handleMarkHelpful(feedback.id)}
                      >
                        <ThumbsUp className="h-3 w-3" />
                        {feedback.helpful} helpful
                      </Button>
                      <Button variant="ghost" size="sm" className="text-xs" onClick={() => handleReply(feedback.id)}>
                        Reply
                      </Button>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="gap-1 text-xs text-muted-foreground"
                      onClick={() => handleReport(feedback.id)}
                    >
                      <Flag className="h-3 w-3" />
                      Report
                    </Button>
                  </div>

                  {feedback.replies.length > 0 && (
                    <div className="ml-6 pt-2 border-t">
                      <p className="text-xs text-muted-foreground">{feedback.replies.length} replies</p>
                    </div>
                  )}
                </div>
              ))}

              {existingFeedback.length === 0 && (
                <div className="text-center py-8">
                  <MessageSquare className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <p className="text-muted-foreground">No feedback yet</p>
                  <p className="text-sm text-muted-foreground">Be the first to share your thoughts!</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
