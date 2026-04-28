import type { Metadata } from "next"
import PageHeader from "@/components/ui/page-header"
import { Card, CardContent } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { HelpCircle, MessageSquare, Bug, Lightbulb } from "lucide-react"

export const metadata: Metadata = {
  title: "Support | DevBits",
  description: "Get help, report issues, and provide feedback.",
}

export default function SupportPage() {
  return (
    <div className="container py-10 animate-fade-in">
      <PageHeader title="Help & Support" description="Get help, report issues, and provide feedback" className="mb-8" />

      <Tabs defaultValue="faq" className="w-full">
        <TabsList className="grid w-full md:w-[600px] grid-cols-4 mb-8">
          <TabsTrigger value="faq" className="flex items-center gap-2">
            <HelpCircle className="h-4 w-4" />
            <span className="hidden sm:inline">FAQ</span>
          </TabsTrigger>
          <TabsTrigger value="contact" className="flex items-center gap-2">
            <MessageSquare className="h-4 w-4" />
            <span className="hidden sm:inline">Contact</span>
          </TabsTrigger>
          <TabsTrigger value="bug" className="flex items-center gap-2">
            <Bug className="h-4 w-4" />
            <span className="hidden sm:inline">Report Bug</span>
          </TabsTrigger>
          <TabsTrigger value="feedback" className="flex items-center gap-2">
            <Lightbulb className="h-4 w-4" />
            <span className="hidden sm:inline">Feedback</span>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="faq" className="animate-fade-in">
          <Card>
            <CardContent className="p-6 sm:p-8">
              <h2 className="text-2xl font-bold mb-6">Frequently Asked Questions</h2>

              <Accordion type="single" collapsible className="w-full">
                <AccordionItem value="item-1">
                  <AccordionTrigger>What is DevBits?</AccordionTrigger>
                  <AccordionContent>
                    DevBits is a social platform for developers to document their coding journey, share achievements,
                    connect with other developers, and showcase their skills. Think of it as a specialized social
                    network focused on your growth as a developer.
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="item-2">
                  <AccordionTrigger>How do I create a Bit?</AccordionTrigger>
                  <AccordionContent>
                    To create a Bit, click on the "Create Bit" button in the header or on your timeline page. Select a
                    category for your Bit (e.g., course completion, LeetCode problem, bug fix), add a title and
                    description, and optionally include tags and a resource link.
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="item-3">
                  <AccordionTrigger>What are the different types of Bits?</AccordionTrigger>
                  <AccordionContent>
                    DevBits supports various types of achievements and activities, including: completed courses, solved
                    coding problems, fixed bugs, published research, teaching activities, attended events, and
                    professional outreach. Each type helps categorize your activities for better organization and
                    discovery.
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="item-4">
                  <AccordionTrigger>Is DevBits free to use?</AccordionTrigger>
                  <AccordionContent>
                    Yes, DevBits offers a free tier with core features. We also offer premium plans with additional
                    features like advanced analytics, custom portfolio domains, and enhanced networking capabilities.
                    Check our pricing page for more details.
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="item-5">
                  <AccordionTrigger>How can I customize my portfolio?</AccordionTrigger>
                  <AccordionContent>
                    Navigate to the Portfolio section where you can select a template, customize colors and layout,
                    choose which Bits to highlight, add projects, and personalize your bio and skills. Your portfolio
                    will automatically update as you add new Bits to your timeline.
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="item-6">
                  <AccordionTrigger>Can I import my activities from other platforms?</AccordionTrigger>
                  <AccordionContent>
                    Yes, DevBits supports integration with platforms like GitHub, LeetCode, Coursera, and more. Go to
                    Settings &gt; Integrations to connect your accounts and automatically import your activities as
                    Bits.
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="item-7">
                  <AccordionTrigger>How do I control the privacy of my Bits?</AccordionTrigger>
                  <AccordionContent>
                    When creating a Bit, you can set its visibility to Public (visible to everyone), Connections Only
                    (visible to your connections), or Private (visible only to you). You can also change the visibility
                    of existing Bits at any time from the Bit options menu.
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="item-8">
                  <AccordionTrigger>What are Roadmaps?</AccordionTrigger>
                  <AccordionContent>
                    Roadmaps are personalized learning paths that help you develop specific skills or reach career
                    goals. You can follow community-created roadmaps or create your own. As you complete activities
                    related to your roadmap, your progress is automatically tracked.
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="contact" className="animate-fade-in">
          <Card>
            <CardContent className="p-6 sm:p-8">
              <h2 className="text-2xl font-bold mb-6">Contact Support</h2>

              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="name">Name</Label>
                    <Input id="name" placeholder="Your name" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input id="email" type="email" placeholder="your-email@example.com" />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="subject">Subject</Label>
                  <Input id="subject" placeholder="How can we help you?" />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message">Message</Label>
                  <Textarea id="message" placeholder="Please describe your issue in detail..." rows={6} />
                </div>

                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <input type="checkbox" id="terms" className="rounded text-primary" />
                    <Label htmlFor="terms" className="text-sm">
                      I agree to the processing of my personal data according to the{" "}
                      <a href="/legal/privacy" className="text-primary hover:underline">
                        Privacy Policy
                      </a>
                      .
                    </Label>
                  </div>
                </div>

                <Button type="submit" className="w-full sm:w-auto">
                  Submit Request
                </Button>
              </form>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="bug" className="animate-fade-in">
          <Card>
            <CardContent className="p-6 sm:p-8">
              <h2 className="text-2xl font-bold mb-6">Report a Bug</h2>

              <form className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="bug-title">Bug Title</Label>
                  <Input id="bug-title" placeholder="Brief description of the issue" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="bug-type">Bug Type</Label>
                    <select id="bug-type" className="w-full rounded-md border border-input bg-background px-3 py-2">
                      <option value="">Select a bug type</option>
                      <option value="ui">UI/Display Issue</option>
                      <option value="functionality">Functionality Issue</option>
                      <option value="performance">Performance Issue</option>
                      <option value="security">Security Concern</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="bug-severity">Severity</Label>
                    <select id="bug-severity" className="w-full rounded-md border border-input bg-background px-3 py-2">
                      <option value="">Select severity</option>
                      <option value="low">Low - Minor inconvenience</option>
                      <option value="medium">Medium - Partial functionality loss</option>
                      <option value="high">High - Major functionality broken</option>
                      <option value="critical">Critical - System unusable</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="bug-description">Bug Description</Label>
                  <Textarea
                    id="bug-description"
                    placeholder="Please provide detailed steps to reproduce the bug, expected behavior, and actual behavior..."
                    rows={6}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="bug-environment">Environment Information</Label>
                  <Textarea id="bug-environment" placeholder="Browser, operating system, device, etc." rows={2} />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="bug-screenshot">Screenshots (Optional)</Label>
                  <Input id="bug-screenshot" type="file" multiple />
                  <p className="text-xs text-muted-foreground mt-1">
                    You can upload multiple images to help us understand the issue.
                  </p>
                </div>

                <Button type="submit" className="w-full sm:w-auto">
                  Submit Bug Report
                </Button>
              </form>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="feedback" className="animate-fade-in">
          <Card>
            <CardContent className="p-6 sm:p-8">
              <h2 className="text-2xl font-bold mb-6">Feature Requests & Feedback</h2>

              <form className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="feedback-type">Feedback Type</Label>
                  <select id="feedback-type" className="w-full rounded-md border border-input bg-background px-3 py-2">
                    <option value="">Select feedback type</option>
                    <option value="feature">Feature Request</option>
                    <option value="improvement">Improvement Suggestion</option>
                    <option value="praise">Praise</option>
                    <option value="other">Other Feedback</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="feedback-title">Title</Label>
                  <Input id="feedback-title" placeholder="Brief summary of your feedback" />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="feedback-description">Description</Label>
                  <Textarea
                    id="feedback-description"
                    placeholder="Please describe your idea or feedback in detail. For feature requests, explain the problem you're trying to solve and how this feature would help..."
                    rows={6}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="feedback-impact">Impact</Label>
                  <Textarea
                    id="feedback-impact"
                    placeholder="How would this change improve your experience with DevBits?"
                    rows={3}
                  />
                </div>

                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <input type="checkbox" id="feedback-contact" className="rounded text-primary" />
                    <Label htmlFor="feedback-contact" className="text-sm">
                      I'm willing to be contacted for more information about this feedback.
                    </Label>
                  </div>
                </div>

                <Button type="submit" className="w-full sm:w-auto">
                  Submit Feedback
                </Button>
              </form>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
