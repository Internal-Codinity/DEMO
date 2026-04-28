import type { Metadata } from "next"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Wrench, Clock, Calendar, AlertTriangle, RefreshCw, Bell } from "lucide-react"

export const metadata: Metadata = {
  title: "Maintenance Mode | DevBits",
  description: "DevBits is currently undergoing scheduled maintenance",
}

export default function MaintenancePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="border-b">
        <div className="container flex h-16 items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-md gradient-primary flex items-center justify-center">
              <code className="text-white font-bold">{"</>"}</code>
            </div>
            <span className="font-bold text-xl">DevBits</span>
          </div>
          <Badge variant="outline" className="gap-1">
            <Clock className="h-3 w-3" />
            <span>Maintenance Mode</span>
          </Badge>
        </div>
      </header>

      <main className="flex-1 container py-12 md:py-24 flex flex-col items-center justify-center text-center">
        <div className="max-w-3xl mx-auto space-y-8">
          <div className="space-y-2">
            <Badge variant="outline" className="px-3.5 py-1.5 text-sm font-medium">
              Scheduled Maintenance
            </Badge>
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight gradient-text">We'll Be Right Back</h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              DevBits is currently undergoing scheduled maintenance to improve your experience.
            </p>
          </div>

          <Card>
            <CardContent className="p-6 md:p-8">
              <div className="flex flex-col md:flex-row gap-6 md:gap-12 text-left">
                <div className="flex-1 space-y-4">
                  <div className="flex items-start gap-3">
                    <Wrench className="h-5 w-5 text-muted-foreground mt-0.5" />
                    <div>
                      <h3 className="font-medium">What's Happening</h3>
                      <p className="text-muted-foreground">
                        We're upgrading our database and deploying new features to make DevBits faster and more
                        reliable.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock className="h-5 w-5 text-muted-foreground mt-0.5" />
                    <div>
                      <h3 className="font-medium">Estimated Duration</h3>
                      <p className="text-muted-foreground">
                        The maintenance is expected to last approximately 2 hours, from 2:00 AM to 4:00 AM UTC.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Calendar className="h-5 w-5 text-muted-foreground mt-0.5" />
                    <div>
                      <h3 className="font-medium">Maintenance Schedule</h3>
                      <p className="text-muted-foreground">
                        Started: May 14, 2025 at 2:00 AM UTC
                        <br />
                        Expected completion: May 14, 2025 at 4:00 AM UTC
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex-1 space-y-4">
                  <div className="flex items-start gap-3">
                    <AlertTriangle className="h-5 w-5 text-yellow-500 mt-0.5" />
                    <div>
                      <h3 className="font-medium">Impact</h3>
                      <p className="text-muted-foreground">
                        During this time, you won't be able to access your account, create or view content, or use any
                        DevBits features.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <RefreshCw className="h-5 w-5 text-muted-foreground mt-0.5" />
                    <div>
                      <h3 className="font-medium">Progress</h3>
                      <div className="space-y-2">
                        <Progress value={45} className="h-2" />
                        <p className="text-sm text-muted-foreground">45% Complete</p>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Bell className="h-5 w-5 text-muted-foreground mt-0.5" />
                    <div>
                      <h3 className="font-medium">Get Notified</h3>
                      <p className="text-muted-foreground">
                        Leave your email to be notified when maintenance is complete.
                      </p>
                      <div className="flex gap-2 mt-2">
                        <input
                          type="email"
                          placeholder="your-email@example.com"
                          className="flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
                        />
                        <Button size="sm">Notify Me</Button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="space-y-4">
            <h2 className="text-2xl font-bold">What's Coming</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[
                {
                  title: "Performance Boost",
                  description: "Faster page loads and smoother interactions throughout the platform.",
                },
                {
                  title: "New Features",
                  description: "Exciting new tools to help you showcase your coding journey more effectively.",
                },
                {
                  title: "Enhanced Security",
                  description: "Additional security measures to keep your account and data safe.",
                },
              ].map((item, i) => (
                <Card key={i}>
                  <CardContent className="p-4">
                    <h3 className="font-medium mb-1">{item.title}</h3>
                    <p className="text-sm text-muted-foreground">{item.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="outline" className="gap-2" asChild>
                <a href="https://status.devbits.com" target="_blank" rel="noopener noreferrer">
                  <RefreshCw className="h-4 w-4" />
                  Check Status Page
                </a>
              </Button>
              <Button variant="outline" className="gap-2" asChild>
                <Link href="/support/faq">
                  <AlertTriangle className="h-4 w-4" />
                  Maintenance FAQ
                </Link>
              </Button>
            </div>
            <p className="text-sm text-muted-foreground">
              If you have any questions, please contact{" "}
              <a href="mailto:support@devbits.com" className="text-primary hover:underline">
                support@devbits.com
              </a>
            </p>
          </div>
        </div>
      </main>

      <footer className="border-t py-6">
        <div className="container text-center text-sm text-muted-foreground">
          <p>© 2025 DevBits. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}
