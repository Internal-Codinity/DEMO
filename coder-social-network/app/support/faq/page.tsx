import type { Metadata } from "next"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Input } from "@/components/ui/input"
import { Search, ArrowRight } from "lucide-react"

export const metadata: Metadata = {
  title: "FAQ | DevBits",
  description: "Frequently asked questions about DevBits platform and features",
}

export default function FAQPage() {
  return (
    <div className="container py-10 animate-fade-in">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold tracking-tight md:text-4xl heading-gradient mb-4">
            Frequently Asked Questions
          </h1>
          <p className="text-muted-foreground">Find answers to the most common questions about DevBits</p>
        </div>

        <div className="relative mb-8">
          <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
          <Input placeholder="Search for answers..." className="pl-10 h-12 text-lg" aria-label="Search for answers" />
        </div>

        <Tabs defaultValue="general" className="mb-8">
          <TabsList className="grid w-full grid-cols-2 md:grid-cols-5">
            <TabsTrigger value="general">General</TabsTrigger>
            <TabsTrigger value="account">Account</TabsTrigger>
            <TabsTrigger value="features">Features</TabsTrigger>
            <TabsTrigger value="billing">Billing</TabsTrigger>
            <TabsTrigger value="technical">Technical</TabsTrigger>
          </TabsList>

          <TabsContent value="general" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle>General Questions</CardTitle>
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
                    <AccordionTrigger>Who is DevBits for?</AccordionTrigger>
                    <AccordionContent>
                      DevBits is designed for developers at all stages of their career - from beginners learning to code
                      to experienced professionals. It's particularly valuable for:
                      <ul className="list-disc pl-6 mt-2 space-y-1">
                        <li>Self-taught developers documenting their learning journey</li>
                        <li>Bootcamp graduates building a portfolio</li>
                        <li>Career changers showcasing their transition into tech</li>
                        <li>Experienced developers sharing knowledge and mentoring others</li>
                        <li>Teams looking to showcase their work and collaborate</li>
                      </ul>
                    </AccordionContent>
                  </AccordionItem>

                  <AccordionItem value="item-3">
                    <AccordionTrigger>How is DevBits different from other platforms?</AccordionTrigger>
                    <AccordionContent>
                      <p>
                        Unlike general social media platforms, DevBits is specifically designed for developers with
                        features tailored to showcase coding achievements and technical growth. Unlike GitHub, which
                        focuses on code repositories, DevBits focuses on your learning journey and professional
                        development.
                      </p>
                      <p className="mt-2">
                        Key differentiators include our structured approach to documenting achievements, integrated
                        portfolio generation, learning roadmaps, and a community focused on growth and learning rather
                        than just sharing code.
                      </p>
                    </AccordionContent>
                  </AccordionItem>

                  <AccordionItem value="item-4">
                    <AccordionTrigger>Is DevBits free to use?</AccordionTrigger>
                    <AccordionContent>
                      <p>
                        Yes, DevBits offers a free tier with core features. We also offer premium plans with additional
                        features like advanced analytics, custom portfolio domains, and enhanced networking
                        capabilities.
                      </p>
                      <p className="mt-2">
                        Our free tier includes unlimited bits, a basic portfolio, and community access - everything you
                        need to get started documenting your coding journey.
                      </p>
                    </AccordionContent>
                  </AccordionItem>

                  <AccordionItem value="item-5">
                    <AccordionTrigger>How can I get started with DevBits?</AccordionTrigger>
                    <AccordionContent>
                      <p>Getting started with DevBits is easy:</p>
                      <ol className="list-decimal pl-6 mt-2 space-y-1">
                        <li>Create an account using your email or GitHub account</li>
                        <li>Complete your profile with your skills and experience</li>
                        <li>Create your first Bit to document a coding achievement</li>
                        <li>Connect with other developers in the community</li>
                        <li>Set up your portfolio to showcase your work</li>
                      </ol>
                      <p className="mt-2">
                        Check out our{" "}
                        <Link href="/support/getting-started" className="text-primary hover:underline">
                          Getting Started Guide
                        </Link>{" "}
                        for a more detailed walkthrough.
                      </p>
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="account" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle>Account Questions</CardTitle>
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

                  <AccordionItem value="item-3">
                    <AccordionTrigger>Can I change my username?</AccordionTrigger>
                    <AccordionContent>
                      <p>Yes, you can change your username once every 30 days. To change your username:</p>
                      <ol className="list-decimal pl-6 mt-2 space-y-1">
                        <li>Go to Settings by clicking on your profile picture in the top right</li>
                        <li>Select the "Profile" tab</li>
                        <li>Find the "Username" field and enter your new username</li>
                        <li>Click "Save Changes"</li>
                      </ol>
                      <p className="mt-2">
                        Note: Changing your username will also change your profile URL. Any links to your previous
                        profile URL will no longer work.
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
                <CardTitle>Feature Questions</CardTitle>
              </CardHeader>
              <CardContent>
                <Accordion type="single" collapsible className="w-full">
                  <AccordionItem value="item-1">
                    <AccordionTrigger>What are Bits?</AccordionTrigger>
                    <AccordionContent>
                      <p>
                        Bits are the core content unit on DevBits. They represent discrete coding achievements or
                        learning milestones that you want to document and share. A Bit can be:
                      </p>
                      <ul className="list-disc pl-6 mt-2 space-y-1">
                        <li>A completed course or tutorial</li>
                        <li>A solved coding challenge</li>
                        <li>A bug you fixed</li>
                        <li>A new technology you learned</li>
                        <li>A project you completed</li>
                        <li>A conference or meetup you attended</li>
                      </ul>
                      <p className="mt-2">
                        Each Bit includes a title, description, category, and optional tags and links. Bits appear on
                        your timeline and can be featured in your portfolio.
                      </p>
                    </AccordionContent>
                  </AccordionItem>

                  <AccordionItem value="item-2">
                    <AccordionTrigger>How do portfolios work?</AccordionTrigger>
                    <AccordionContent>
                      <p>
                        Your DevBits portfolio is automatically generated based on the Bits you create and the projects
                        you showcase. You can customize your portfolio by:
                      </p>
                      <ul className="list-disc pl-6 mt-2 space-y-1">
                        <li>Selecting a template and color scheme</li>
                        <li>Choosing which Bits to feature</li>
                        <li>Adding detailed project information</li>
                        <li>Customizing your bio and skills</li>
                        <li>Adding contact information and social links</li>
                      </ul>
                      <p className="mt-2">
                        Your portfolio has a public URL that you can share with potential employers or clients. Premium
                        users can also use a custom domain for their portfolio.
                      </p>
                    </AccordionContent>
                  </AccordionItem>

                  <AccordionItem value="item-3">
                    <AccordionTrigger>What are Roadmaps?</AccordionTrigger>
                    <AccordionContent>
                      <p>
                        Roadmaps are personalized learning paths that help you develop specific skills or reach career
                        goals. You can follow community-created roadmaps or create your own. As you complete activities
                        related to your roadmap, your progress is automatically tracked.
                      </p>
                      <p className="mt-2">
                        Roadmaps can be focused on learning a specific technology (e.g., "Mastering React"), preparing
                        for a role (e.g., "Becoming a Full Stack Developer"), or achieving a certification.
                      </p>
                    </AccordionContent>
                  </AccordionItem>

                  <AccordionItem value="item-4">
                    <AccordionTrigger>How do I connect with other developers?</AccordionTrigger>
                    <AccordionContent>
                      <p>There are several ways to connect with other developers on DevBits:</p>
                      <ul className="list-disc pl-6 mt-2 space-y-1">
                        <li>Follow users whose content you find interesting</li>
                        <li>Comment on and like other users' Bits</li>
                        <li>Join communities based on technologies or interests</li>
                        <li>Participate in discussions and forums</li>
                        <li>Attend virtual events hosted on the platform</li>
                      </ul>
                      <p className="mt-2">
                        You can also find developers to connect with through the Explore page, which recommends users
                        based on your interests and skills.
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
                <CardTitle>Billing Questions</CardTitle>
              </CardHeader>
              <CardContent>
                <Accordion type="single" collapsible className="w-full">
                  <AccordionItem value="item-1">
                    <AccordionTrigger>What payment methods do you accept?</AccordionTrigger>
                    <AccordionContent>
                      <p>We accept the following payment methods:</p>
                      <ul className="list-disc pl-6 mt-2 space-y-1">
                        <li>Credit/Debit Cards (Visa, Mastercard, American Express, Discover)</li>
                        <li>PayPal</li>
                        <li>Apple Pay (on supported devices)</li>
                        <li>Google Pay (on supported devices)</li>
                      </ul>
                      <p className="mt-2">
                        For annual business plans, we also accept bank transfers. Please contact our sales team for more
                        information.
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
                      <p className="mt-2">
                        Your premium features will be activated immediately after your payment is processed.
                      </p>
                    </AccordionContent>
                  </AccordionItem>

                  <AccordionItem value="item-3">
                    <AccordionTrigger>Can I cancel my subscription?</AccordionTrigger>
                    <AccordionContent>
                      <p>Yes, you can cancel your subscription at any time. To cancel:</p>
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
                      <p className="mt-2">
                        Note: We don't offer refunds for partial billing periods, but you can continue to use premium
                        features until the end of your current billing cycle.
                      </p>
                    </AccordionContent>
                  </AccordionItem>

                  <AccordionItem value="item-4">
                    <AccordionTrigger>Do you offer educational discounts?</AccordionTrigger>
                    <AccordionContent>
                      <p>
                        Yes, we offer discounts for students and educational institutions. To apply for an educational
                        discount:
                      </p>
                      <ol className="list-decimal pl-6 mt-2 space-y-1">
                        <li>
                          Go to our{" "}
                          <Link href="/pricing" className="text-primary hover:underline">
                            Pricing page
                          </Link>
                        </li>
                        <li>Click on "Educational Discount"</li>
                        <li>Verify your student or faculty status through our verification partner</li>
                        <li>Once verified, you'll receive a discount code to use during checkout</li>
                      </ol>
                      <p className="mt-2">
                        Educational discounts are typically 50% off our standard pricing for individual accounts. For
                        institutional licenses, please contact our sales team.
                      </p>
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="technical" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle>Technical Questions</CardTitle>
              </CardHeader>
              <CardContent>
                <Accordion type="single" collapsible className="w-full">
                  <AccordionItem value="item-1">
                    <AccordionTrigger>What browsers are supported?</AccordionTrigger>
                    <AccordionContent>
                      <p>DevBits supports the following browsers:</p>
                      <ul className="list-disc pl-6 mt-2 space-y-1">
                        <li>Chrome (latest 2 versions)</li>
                        <li>Firefox (latest 2 versions)</li>
                        <li>Safari (latest 2 versions)</li>
                        <li>Edge (latest 2 versions)</li>
                      </ul>
                      <p className="mt-2">
                        We recommend keeping your browser updated to ensure the best experience and security.
                      </p>
                    </AccordionContent>
                  </AccordionItem>

                  <AccordionItem value="item-2">
                    <AccordionTrigger>Is there a mobile app?</AccordionTrigger>
                    <AccordionContent>
                      <p>
                        Yes, we have mobile apps for both iOS and Android. You can download them from the App Store or
                        Google Play Store. Our mobile apps allow you to:
                      </p>
                      <ul className="list-disc pl-6 mt-2 space-y-1">
                        <li>Browse and interact with your feed</li>
                        <li>Create and edit Bits</li>
                        <li>Manage your profile</li>
                        <li>Receive notifications</li>
                        <li>Message other users</li>
                      </ul>
                      <p className="mt-2">
                        Some advanced features, like portfolio customization, are better experienced on desktop.
                      </p>
                    </AccordionContent>
                  </AccordionItem>

                  <AccordionItem value="item-3">
                    <AccordionTrigger>How do I integrate with GitHub?</AccordionTrigger>
                    <AccordionContent>
                      <p>To integrate your DevBits account with GitHub:</p>
                      <ol className="list-decimal pl-6 mt-2 space-y-1">
                        <li>Go to Settings by clicking on your profile picture in the top right</li>
                        <li>Select the "Integrations" tab</li>
                        <li>Find GitHub in the list of integrations and click "Connect"</li>
                        <li>Authorize DevBits to access your GitHub account</li>
                        <li>Choose which repositories you want to sync</li>
                      </ol>
                      <p className="mt-2">
                        Once connected, you can automatically create Bits from your GitHub activity, showcase your
                        repositories on your portfolio, and more.
                      </p>
                    </AccordionContent>
                  </AccordionItem>

                  <AccordionItem value="item-4">
                    <AccordionTrigger>Is there an API available?</AccordionTrigger>
                    <AccordionContent>
                      <p>
                        Yes, we offer a RESTful API that allows you to programmatically interact with DevBits. With our
                        API, you can:
                      </p>
                      <ul className="list-disc pl-6 mt-2 space-y-1">
                        <li>Create and manage Bits</li>
                        <li>Access your profile information</li>
                        <li>Retrieve your portfolio data</li>
                        <li>Integrate DevBits with other tools and services</li>
                      </ul>
                      <p className="mt-2">
                        API access is available on all paid plans. You can find our API documentation at{" "}
                        <Link href="/api/docs" className="text-primary hover:underline">
                          devbits.com/api/docs
                        </Link>
                        .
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
              <CardTitle>Popular Questions</CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <div className="divide-y">
                {[
                  "How do I create my first Bit?",
                  "Can I customize my portfolio?",
                  "How do I connect my GitHub account?",
                  "What's the difference between free and premium plans?",
                  "How do I change my privacy settings?",
                ].map((question, i) => (
                  <Link
                    key={i}
                    href={`#${question.toLowerCase().replace(/\s+/g, "-").replace(/[?]/g, "")}`}
                    className="block p-4 hover:bg-muted/50 transition-colors"
                  >
                    <div className="flex justify-between items-center">
                      <span>{question}</span>
                      <ArrowRight className="h-4 w-4 text-muted-foreground" />
                    </div>
                  </Link>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Still Need Help?</CardTitle>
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
                  <Link href="/support/live-chat">Start Live Chat</Link>
                </Button>
              </div>
              <div className="pt-2 text-sm text-muted-foreground">
                <p>Support hours: Monday-Friday, 9am-5pm PT</p>
                <p>Average response time: Within 24 hours</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
