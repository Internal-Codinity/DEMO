import type { Metadata } from "next"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Search, BookOpen, FileQuestion, Lightbulb, MessageSquare, ArrowRight } from "lucide-react"

export const metadata: Metadata = {
  title: "Help Center | DevBits",
  description: "Find answers to common questions and get help with DevBits",
}

export default function HelpCenterPage() {
  return (
    <div className="container py-10 animate-fade-in">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold tracking-tight md:text-4xl heading-gradient mb-4">Help Center</h1>
          <p className="text-muted-foreground">Find answers to common questions and get help with DevBits</p>
        </div>

        <div className="relative mb-8">
          <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search for help articles..."
            className="pl-10 h-12 text-lg"
            aria-label="Search for help articles"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          {[
            {
              title: "Documentation",
              description: "Detailed guides and API references",
              icon: BookOpen,
              link: "/support/documentation",
            },
            {
              title: "FAQ",
              description: "Answers to common questions",
              icon: FileQuestion,
              link: "/support/faq",
            },
            {
              title: "Community",
              description: "Get help from other developers",
              icon: MessageSquare,
              link: "/community",
            },
          ].map((item, i) => (
            <Card key={i} className="hover-lift">
              <CardContent className="p-6 flex flex-col items-center text-center">
                <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                  <item.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                <p className="text-muted-foreground mb-4">{item.description}</p>
                <Button variant="outline" asChild>
                  <Link href={item.link}>Visit {item.title}</Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <Tabs defaultValue="getting-started" className="mb-8">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="getting-started">Getting Started</TabsTrigger>
            <TabsTrigger value="account">Account</TabsTrigger>
            <TabsTrigger value="features">Features</TabsTrigger>
            <TabsTrigger value="billing">Billing</TabsTrigger>
          </TabsList>

          <TabsContent value="getting-started" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle>Getting Started with DevBits</CardTitle>
              </CardHeader>
              <CardContent>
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
                    <AccordionTrigger>How do I create an account?</AccordionTrigger>
                    <AccordionContent>
                      <p>
                        Creating an account is simple. Click on the "Sign Up" button in the top right corner of the
                        homepage. You can sign up using your email address or with your GitHub account for a faster
                        setup.
                      </p>
                      <p className="mt-2">
                        After signing up, you'll be prompted to complete your profile by adding information about your
                        skills, experience, and interests.
                      </p>
                    </AccordionContent>
                  </AccordionItem>

                  <AccordionItem value="item-3">
                    <AccordionTrigger>How do I create my first Bit?</AccordionTrigger>
                    <AccordionContent>
                      <p>
                        To create your first Bit, click on the "Create Bit" button in the header or on your timeline
                        page. Select a category for your Bit (e.g., course completion, LeetCode problem, bug fix), add a
                        title and description, and optionally include tags and a resource link.
                      </p>
                      <p className="mt-2">
                        Your Bit will appear on your timeline and may be shown to other users based on your privacy
                        settings.
                      </p>
                    </AccordionContent>
                  </AccordionItem>

                  <AccordionItem value="item-4">
                    <AccordionTrigger>What are the different types of Bits?</AccordionTrigger>
                    <AccordionContent>
                      <p>DevBits supports various types of achievements and activities, including:</p>
                      <ul className="list-disc pl-6 mt-2 space-y-1">
                        <li>Completed courses</li>
                        <li>Solved coding problems</li>
                        <li>Fixed bugs</li>
                        <li>Published research</li>
                        <li>Teaching activities</li>
                        <li>Attended events</li>
                        <li>Professional outreach</li>
                      </ul>
                      <p className="mt-2">
                        Each type helps categorize your activities for better organization and discovery.
                      </p>
                    </AccordionContent>
                  </AccordionItem>

                  <AccordionItem value="item-5">
                    <AccordionTrigger>How can I connect with other developers?</AccordionTrigger>
                    <AccordionContent>
                      <p>There are several ways to connect with other developers on DevBits:</p>
                      <ul className="list-disc pl-6 mt-2 space-y-1">
                        <li>Follow users whose content you find interesting</li>
                        <li>Comment on and like other users' Bits</li>
                        <li>Join communities based on technologies or interests</li>
                        <li>Participate in discussions and forums</li>
                        <li>Attend virtual events hosted on the platform</li>
                      </ul>
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="account" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle>Account Management</CardTitle>
              </CardHeader>
              <CardContent>
                <Accordion type="single" collapsible className="w-full">
                  <AccordionItem value="item-1">
                    <AccordionTrigger>How do I change my password?</AccordionTrigger>
                    <AccordionContent>
                      <p>To change your password:</p>
                      <ol className="list-decimal pl-6 mt-2 space-y-1">
                        <li>Go to Settings by clicking on your profile picture in the top right</li>
                        <li>Select the "Security" tab</li>
                        <li>Click on "Change Password"</li>
                        <li>Enter your current password and your new password</li>
                        <li>Click "Save Changes"</li>
                      </ol>
                    </AccordionContent>
                  </AccordionItem>

                  <AccordionItem value="item-2">
                    <AccordionTrigger>How do I update my profile information?</AccordionTrigger>
                    <AccordionContent>
                      <p>To update your profile:</p>
                      <ol className="list-decimal pl-6 mt-2 space-y-1">
                        <li>Go to Settings by clicking on your profile picture in the top right</li>
                        <li>Select the "Profile" tab</li>
                        <li>Update your information as needed</li>
                        <li>Click "Save Changes"</li>
                      </ol>
                      <p className="mt-2">
                        You can update your name, bio, profile picture, skills, and other information from this page.
                      </p>
                    </AccordionContent>
                  </AccordionItem>

                  <AccordionItem value="item-3">
                    <AccordionTrigger>How do I delete my account?</AccordionTrigger>
                    <AccordionContent>
                      <p>To delete your account:</p>
                      <ol className="list-decimal pl-6 mt-2 space-y-1">
                        <li>Go to Settings by clicking on your profile picture in the top right</li>
                        <li>Select the "Account" tab</li>
                        <li>Scroll to the bottom and click "Delete Account"</li>
                        <li>Confirm your decision by entering your password</li>
                      </ol>
                      <p className="mt-2 text-destructive">
                        Warning: Account deletion is permanent and cannot be undone. All your data will be permanently
                        removed.
                      </p>
                    </AccordionContent>
                  </AccordionItem>

                  <AccordionItem value="item-4">
                    <AccordionTrigger>How do I enable two-factor authentication?</AccordionTrigger>
                    <AccordionContent>
                      <p>To enable two-factor authentication:</p>
                      <ol className="list-decimal pl-6 mt-2 space-y-1">
                        <li>Go to Settings by clicking on your profile picture in the top right</li>
                        <li>Select the "Security" tab</li>
                        <li>Find the "Two-Factor Authentication" section and click "Enable"</li>
                        <li>Follow the instructions to set up an authenticator app</li>
                        <li>Save your recovery codes in a safe place</li>
                      </ol>
                      <p className="mt-2">
                        We recommend using an authenticator app like Google Authenticator or Authy for the most secure
                        experience.
                      </p>
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="features" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle>Platform Features</CardTitle>
              </CardHeader>
              <CardContent>
                <Accordion type="single" collapsible className="w-full">
                  <AccordionItem value="item-1">
                    <AccordionTrigger>How do I customize my portfolio?</AccordionTrigger>
                    <AccordionContent>
                      <p>
                        Navigate to the Portfolio section where you can select a template, customize colors and layout,
                        choose which Bits to highlight, add projects, and personalize your bio and skills. Your
                        portfolio will automatically update as you add new Bits to your timeline.
                      </p>
                    </AccordionContent>
                  </AccordionItem>

                  <AccordionItem value="item-2">
                    <AccordionTrigger>What are Roadmaps?</AccordionTrigger>
                    <AccordionContent>
                      <p>
                        Roadmaps are personalized learning paths that help you develop specific skills or reach career
                        goals. You can follow community-created roadmaps or create your own. As you complete activities
                        related to your roadmap, your progress is automatically tracked.
                      </p>
                    </AccordionContent>
                  </AccordionItem>

                  <AccordionItem value="item-3">
                    <AccordionTrigger>How do I control the privacy of my Bits?</AccordionTrigger>
                    <AccordionContent>
                      <p>
                        When creating a Bit, you can set its visibility to Public (visible to everyone), Connections
                        Only (visible to your connections), or Private (visible only to you). You can also change the
                        visibility of existing Bits at any time from the Bit options menu.
                      </p>
                    </AccordionContent>
                  </AccordionItem>

                  <AccordionItem value="item-4">
                    <AccordionTrigger>Can I import my activities from other platforms?</AccordionTrigger>
                    <AccordionContent>
                      <p>
                        Yes, DevBits supports integration with platforms like GitHub, LeetCode, Coursera, and more. Go
                        to Settings &gt; Integrations to connect your accounts and automatically import your activities
                        as Bits.
                      </p>
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="billing" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle>Billing and Subscriptions</CardTitle>
              </CardHeader>
              <CardContent>
                <Accordion type="single" collapsible className="w-full">
                  <AccordionItem value="item-1">
                    <AccordionTrigger>Is DevBits free to use?</AccordionTrigger>
                    <AccordionContent>
                      <p>
                        Yes, DevBits offers a free tier with core features. We also offer premium plans with additional
                        features like advanced analytics, custom portfolio domains, and enhanced networking
                        capabilities. Check our pricing page for more details.
                      </p>
                    </AccordionContent>
                  </AccordionItem>

                  <AccordionItem value="item-2">
                    <AccordionTrigger>How do I upgrade to a premium plan?</AccordionTrigger>
                    <AccordionContent>
                      <p>To upgrade to a premium plan:</p>
                      <ol className="list-decimal pl-6 mt-2 space-y-1">
                        <li>Go to Settings by clicking on your profile picture in the top right</li>
                        <li>Select the "Billing" tab</li>
                        <li>Choose the plan that best fits your needs</li>
                        <li>Enter your payment information</li>
                        <li>Confirm your subscription</li>
                      </ol>
                    </AccordionContent>
                  </AccordionItem>

                  <AccordionItem value="item-3">
                    <AccordionTrigger>How do I cancel my subscription?</AccordionTrigger>
                    <AccordionContent>
                      <p>To cancel your subscription:</p>
                      <ol className="list-decimal pl-6 mt-2 space-y-1">
                        <li>Go to Settings by clicking on your profile picture in the top right</li>
                        <li>Select the "Billing" tab</li>
                        <li>Click "Cancel Subscription"</li>
                        <li>Confirm your cancellation</li>
                      </ol>
                      <p className="mt-2">
                        Your subscription will remain active until the end of your current billing period. After that,
                        your account will revert to the free tier.
                      </p>
                    </AccordionContent>
                  </AccordionItem>

                  <AccordionItem value="item-4">
                    <AccordionTrigger>Do you offer educational discounts?</AccordionTrigger>
                    <AccordionContent>
                      <p>
                        Yes, we offer discounts for students and educational institutions. To apply for an educational
                        discount, please contact our support team with proof of your student or faculty status.
                      </p>
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Lightbulb className="h-5 w-5 text-muted-foreground" />
                Popular Articles
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <div className="divide-y">
                {[
                  "Getting started with DevBits",
                  "How to create an effective portfolio",
                  "Connecting your GitHub account",
                  "Understanding the streak system",
                  "Best practices for sharing your coding journey",
                ].map((article, i) => (
                  <Link
                    key={i}
                    href={`/support/articles/${article.toLowerCase().replace(/\s+/g, "-")}`}
                    className="block p-4 hover:bg-muted/50 transition-colors"
                  >
                    <div className="flex justify-between items-center">
                      <span>{article}</span>
                      <ArrowRight className="h-4 w-4 text-muted-foreground" />
                    </div>
                  </Link>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MessageSquare className="h-5 w-5 text-muted-foreground" />
                Contact Support
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground">
                Can't find what you're looking for? Our support team is here to help.
              </p>
              <div className="space-y-2">
                <Button className="w-full" asChild>
                  <Link href="/support/contact">Contact Support</Link>
                </Button>
                <Button variant="outline" className="w-full" asChild>
                  <Link href="/support/bug-report">Report a Bug</Link>
                </Button>
              </div>
              <div className="pt-2 text-sm text-muted-foreground">
                <p>Support hours: Monday-Friday, 9am-5pm PT</p>
                <p>Average response time: Within 24 hours</p>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="bg-muted rounded-lg p-6 text-center">
          <h2 className="text-xl font-semibold mb-2">Join our Developer Community</h2>
          <p className="text-muted-foreground mb-4">
            Get help from other developers, share your knowledge, and stay up to date with the latest features.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Badge variant="outline" className="px-3 py-1">
              10,000+ members
            </Badge>
            <Badge variant="outline" className="px-3 py-1">
              24/7 discussions
            </Badge>
            <Badge variant="outline" className="px-3 py-1">
              Weekly events
            </Badge>
          </div>
          <Button className="mt-4" asChild>
            <Link href="/community">Join Community</Link>
          </Button>
        </div>
      </div>
    </div>
  )
}
