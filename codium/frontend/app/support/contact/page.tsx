import type { Metadata } from "next"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { MessageSquare, Bug, Lightbulb, Mail, Phone, MapPin, Clock } from "lucide-react"

export const metadata: Metadata = {
  title: "Contact Support | DevBits",
  description: "Get in touch with our support team for help with your DevBits account or questions about our platform.",
}

export default function ContactPage() {
  return (
    <div className="container py-10 animate-fade-in">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold tracking-tight md:text-4xl heading-gradient mb-4">Contact Support</h1>
          <p className="text-muted-foreground">
            Get in touch with our support team for help with your account or questions about our platform.
          </p>
        </div>

        <Tabs defaultValue="contact" className="w-full">
          <TabsList className="grid w-full md:w-[600px] mx-auto grid-cols-3 mb-8">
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

          <TabsContent value="contact" className="animate-fade-in">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="md:col-span-2">
                <Card>
                  <CardHeader>
                    <CardTitle>Contact Support</CardTitle>
                    <CardDescription>
                      Fill out the form below and our support team will get back to you as soon as possible.
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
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
                        <Select>
                          <SelectTrigger id="subject">
                            <SelectValue placeholder="Select a subject" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="account">Account Issues</SelectItem>
                            <SelectItem value="billing">Billing Questions</SelectItem>
                            <SelectItem value="technical">Technical Support</SelectItem>
                            <SelectItem value="feature">Feature Questions</SelectItem>
                            <SelectItem value="other">Other</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="priority">Priority</Label>
                        <Select>
                          <SelectTrigger id="priority">
                            <SelectValue placeholder="Select priority" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="low">Low - General question</SelectItem>
                            <SelectItem value="medium">Medium - Need help soon</SelectItem>
                            <SelectItem value="high">High - Experiencing issues</SelectItem>
                            <SelectItem value="urgent">Urgent - Critical problem</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="message">Message</Label>
                        <Textarea
                          id="message"
                          placeholder="Please describe your issue in detail..."
                          rows={6}
                          className="resize-none"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="attachments">Attachments (Optional)</Label>
                        <Input id="attachments" type="file" multiple />
                        <p className="text-xs text-muted-foreground mt-1">
                          You can upload screenshots or documents to help us understand your issue better. Maximum 5
                          files, 5MB each.
                        </p>
                      </div>

                      <div className="space-y-2">
                        <div className="flex items-center space-x-2">
                          <input type="checkbox" id="terms" className="rounded text-primary" />
                          <Label htmlFor="terms" className="text-sm">
                            I agree to the processing of my personal data according to the{" "}
                            <Link href="/legal/privacy" className="text-primary hover:underline">
                              Privacy Policy
                            </Link>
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
              </div>

              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Clock className="h-5 w-5 text-muted-foreground" />
                      Support Hours
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-1">
                      <p className="font-medium">Monday - Friday</p>
                      <p className="text-muted-foreground">9:00 AM - 5:00 PM PT</p>
                    </div>
                    <div className="space-y-1">
                      <p className="font-medium">Saturday</p>
                      <p className="text-muted-foreground">10:00 AM - 2:00 PM PT</p>
                    </div>
                    <div className="space-y-1">
                      <p className="font-medium">Sunday</p>
                      <p className="text-muted-foreground">Closed</p>
                    </div>
                    <p className="text-sm text-muted-foreground pt-2">
                      Response time: We aim to respond to all inquiries within 24 hours during business days.
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Mail className="h-5 w-5 text-muted-foreground" />
                      Contact Information
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-start gap-3">
                      <Mail className="h-5 w-5 text-muted-foreground mt-0.5" />
                      <div>
                        <p className="font-medium">Email</p>
                        <a href="mailto:support@devbits.com" className="text-primary hover:underline">
                          support@devbits.com
                        </a>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <Phone className="h-5 w-5 text-muted-foreground mt-0.5" />
                      <div>
                        <p className="font-medium">Phone</p>
                        <a href="tel:+18005551234" className="text-primary hover:underline">
                          +1 (800) 555-1234
                        </a>
                        <p className="text-xs text-muted-foreground">For urgent matters only</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <MapPin className="h-5 w-5 text-muted-foreground mt-0.5" />
                      <div>
                        <p className="font-medium">Address</p>
                        <p className="text-muted-foreground">
                          123 Developer Way
                          <br />
                          San Francisco, CA 94107
                          <br />
                          United States
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Quick Links</CardTitle>
                  </CardHeader>
                  <CardContent className="p-0">
                    <div className="divide-y">
                      <Link
                        href="/support/help-center"
                        className="block p-4 hover:bg-muted/50 transition-colors flex justify-between items-center"
                      >
                        <span>Help Center</span>
                        <Button variant="ghost" size="icon">
                          <MessageSquare className="h-4 w-4" />
                        </Button>
                      </Link>
                      <Link
                        href="/support/faq"
                        className="block p-4 hover:bg-muted/50 transition-colors flex justify-between items-center"
                      >
                        <span>FAQ</span>
                        <Button variant="ghost" size="icon">
                          <MessageSquare className="h-4 w-4" />
                        </Button>
                      </Link>
                      <Link
                        href="/community"
                        className="block p-4 hover:bg-muted/50 transition-colors flex justify-between items-center"
                      >
                        <span>Community Forum</span>
                        <Button variant="ghost" size="icon">
                          <MessageSquare className="h-4 w-4" />
                        </Button>
                      </Link>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="bug" className="animate-fade-in">
            <Card>
              <CardHeader>
                <CardTitle>Report a Bug</CardTitle>
                <CardDescription>
                  Found a bug in DevBits? Please fill out this form to help us fix it as quickly as possible.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="bug-title">Bug Title</Label>
                    <Input id="bug-title" placeholder="Brief description of the issue" />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="bug-type">Bug Type</Label>
                      <Select>
                        <SelectTrigger id="bug-type">
                          <SelectValue placeholder="Select a bug type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="ui">UI/Display Issue</SelectItem>
                          <SelectItem value="functionality">Functionality Issue</SelectItem>
                          <SelectItem value="performance">Performance Issue</SelectItem>
                          <SelectItem value="security">Security Concern</SelectItem>
                          <SelectItem value="other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="bug-severity">Severity</Label>
                      <Select>
                        <SelectTrigger id="bug-severity">
                          <SelectValue placeholder="Select severity" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="low">Low - Minor inconvenience</SelectItem>
                          <SelectItem value="medium">Medium - Partial functionality loss</SelectItem>
                          <SelectItem value="high">High - Major functionality broken</SelectItem>
                          <SelectItem value="critical">Critical - System unusable</SelectItem>
                        </SelectContent>
                      </Select>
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
                    <Label htmlFor="bug-url">URL Where Bug Occurs</Label>
                    <Input id="bug-url" type="url" placeholder="https://devbits.com/..." />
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

                  <div className="space-y-2">
                    <div className="flex items-center space-x-2">
                      <input type="checkbox" id="bug-contact" className="rounded text-primary" />
                      <Label htmlFor="bug-contact" className="text-sm">
                        I'm willing to be contacted for more information about this bug.
                      </Label>
                    </div>
                  </div>

                  <Button type="submit">Submit Bug Report</Button>
                </form>
              </CardContent>
              <CardFooter className="flex flex-col items-start border-t">
                <p className="text-sm text-muted-foreground pt-4">
                  Thank you for helping us improve DevBits! Our team will review your report and may contact you for
                  additional information if needed.
                </p>
              </CardFooter>
            </Card>
          </TabsContent>

          <TabsContent value="feedback" className="animate-fade-in">
            <Card>
              <CardHeader>
                <CardTitle>Feature Requests & Feedback</CardTitle>
                <CardDescription>
                  Have an idea for a new feature or improvement? We'd love to hear from you!
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="feedback-type">Feedback Type</Label>
                    <Select>
                      <SelectTrigger id="feedback-type">
                        <SelectValue placeholder="Select feedback type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="feature">Feature Request</SelectItem>
                        <SelectItem value="improvement">Improvement Suggestion</SelectItem>
                        <SelectItem value="praise">Praise</SelectItem>
                        <SelectItem value="other">Other Feedback</SelectItem>
                      </SelectContent>
                    </Select>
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
                    <Label htmlFor="feedback-priority">Priority</Label>
                    <Select>
                      <SelectTrigger id="feedback-priority">
                        <SelectValue placeholder="Select priority" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="low">Nice to have</SelectItem>
                        <SelectItem value="medium">Important</SelectItem>
                        <SelectItem value="high">Critical</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="feedback-attachments">Attachments (Optional)</Label>
                    <Input id="feedback-attachments" type="file" multiple />
                    <p className="text-xs text-muted-foreground mt-1">
                      You can upload mockups, diagrams, or other files to help illustrate your idea.
                    </p>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center space-x-2">
                      <input type="checkbox" id="feedback-contact" className="rounded text-primary" />
                      <Label htmlFor="feedback-contact" className="text-sm">
                        I'm willing to be contacted for more information about this feedback.
                      </Label>
                    </div>
                  </div>

                  <Button type="submit">Submit Feedback</Button>
                </form>
              </CardContent>
              <CardFooter className="flex flex-col items-start border-t">
                <p className="text-sm text-muted-foreground pt-4">
                  We review all feedback and prioritize features based on user demand and alignment with our roadmap.
                  While we can't implement every suggestion, your input is invaluable in shaping the future of DevBits.
                </p>
              </CardFooter>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
