"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { X } from "lucide-react"
import { cn } from "@/lib/utils"

export default function CookieConsent() {
  const [open, setOpen] = useState(false)
  const [expanded, setExpanded] = useState(false)
  const [preferences, setPreferences] = useState({
    essential: true,
    performance: true,
    functional: false,
    targeting: false,
  })

  useEffect(() => {
    // Check if user has already set cookie preferences
    const hasConsent = localStorage.getItem("cookie-consent")
    if (!hasConsent) {
      // Show cookie banner after a short delay
      const timer = setTimeout(() => {
        setOpen(true)
      }, 1000)
      return () => clearTimeout(timer)
    }
  }, [])

  const handleAcceptAll = () => {
    setPreferences({
      essential: true,
      performance: true,
      functional: true,
      targeting: true,
    })
    savePreferences({
      essential: true,
      performance: true,
      functional: true,
      targeting: true,
    })
  }

  const handleRejectNonEssential = () => {
    setPreferences({
      essential: true,
      performance: false,
      functional: false,
      targeting: false,
    })
    savePreferences({
      essential: true,
      performance: false,
      functional: false,
      targeting: false,
    })
  }

  const handleSavePreferences = () => {
    savePreferences(preferences)
  }

  const savePreferences = (prefs: typeof preferences) => {
    // Save preferences to localStorage
    localStorage.setItem("cookie-consent", JSON.stringify(prefs))
    // Close the banner
    setOpen(false)
  }

  if (!open) return null

  return (
    <div
      className={cn(
        "fixed bottom-0 left-0 right-0 z-50 p-4 md:p-6 animate-slide-up",
        expanded ? "inset-0 flex items-center justify-center bg-background/80 backdrop-blur-sm" : "",
      )}
    >
      <Card
        className={cn(
          "w-full max-w-lg mx-auto shadow-lg border-primary/20",
          expanded ? "max-h-[80vh] overflow-y-auto" : "",
        )}
      >
        {expanded ? (
          <>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Cookie Settings</CardTitle>
                <Button variant="ghost" size="icon" onClick={() => setExpanded(false)}>
                  <X className="h-4 w-4" />
                </Button>
              </div>
              <CardDescription>
                Customize your cookie preferences. Essential cookies are always active as they are necessary for the
                website to function properly.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="preferences">
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="preferences">Preferences</TabsTrigger>
                  <TabsTrigger value="information">Information</TabsTrigger>
                </TabsList>
                <TabsContent value="preferences" className="space-y-4 pt-4">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between space-x-2">
                      <div className="space-y-0.5">
                        <Label htmlFor="essential">Essential Cookies</Label>
                        <p className="text-sm text-muted-foreground">
                          Required for the website to function properly. Cannot be disabled.
                        </p>
                      </div>
                      <Switch id="essential" checked disabled />
                    </div>
                    <div className="flex items-center justify-between space-x-2">
                      <div className="space-y-0.5">
                        <Label htmlFor="performance">Performance Cookies</Label>
                        <p className="text-sm text-muted-foreground">
                          Help us improve our website by collecting anonymous information.
                        </p>
                      </div>
                      <Switch
                        id="performance"
                        checked={preferences.performance}
                        onCheckedChange={(checked) => setPreferences({ ...preferences, performance: checked })}
                      />
                    </div>
                    <div className="flex items-center justify-between space-x-2">
                      <div className="space-y-0.5">
                        <Label htmlFor="functional">Functional Cookies</Label>
                        <p className="text-sm text-muted-foreground">
                          Enable enhanced functionality and personalization.
                        </p>
                      </div>
                      <Switch
                        id="functional"
                        checked={preferences.functional}
                        onCheckedChange={(checked) => setPreferences({ ...preferences, functional: checked })}
                      />
                    </div>
                    <div className="flex items-center justify-between space-x-2">
                      <div className="space-y-0.5">
                        <Label htmlFor="targeting">Targeting Cookies</Label>
                        <p className="text-sm text-muted-foreground">
                          Allow us to deliver more relevant content and advertisements.
                        </p>
                      </div>
                      <Switch
                        id="targeting"
                        checked={preferences.targeting}
                        onCheckedChange={(checked) => setPreferences({ ...preferences, targeting: checked })}
                      />
                    </div>
                  </div>
                </TabsContent>
                <TabsContent value="information" className="space-y-4 pt-4">
                  <div className="space-y-4">
                    <h3 className="font-medium">What are cookies?</h3>
                    <p className="text-sm text-muted-foreground">
                      Cookies are small text files that are placed on your device to help the website provide a better
                      user experience. In general, cookies are used to retain user preferences, store information for
                      things like shopping carts, and provide anonymized tracking data to third-party applications.
                    </p>
                    <h3 className="font-medium">How we use cookies</h3>
                    <p className="text-sm text-muted-foreground">
                      We use cookies to understand how you use our website and to improve your experience. This includes
                      personalizing content, providing social media features, and analyzing our traffic.
                    </p>
                    <h3 className="font-medium">Your choices</h3>
                    <p className="text-sm text-muted-foreground">
                      You can choose to accept or decline cookies. Most web browsers automatically accept cookies, but
                      you can usually modify your browser settings to decline cookies if you prefer. However, this may
                      prevent you from taking full advantage of the website.
                    </p>
                    <h3 className="font-medium">More information</h3>
                    <p className="text-sm text-muted-foreground">
                      For more detailed information about cookies and how we use them, please visit our{" "}
                      <a href="/legal/cookies" className="text-primary hover:underline">
                        Cookie Policy
                      </a>{" "}
                      page.
                    </p>
                  </div>
                </TabsContent>
              </Tabs>
            </CardContent>
            <CardFooter className="flex flex-col sm:flex-row gap-2">
              <Button variant="outline" className="w-full sm:w-auto" onClick={handleRejectNonEssential}>
                Reject All
              </Button>
              <Button variant="outline" className="w-full sm:w-auto" onClick={handleAcceptAll}>
                Accept All
              </Button>
              <Button className="w-full sm:w-auto" onClick={handleSavePreferences}>
                Save Preferences
              </Button>
            </CardFooter>
          </>
        ) : (
          <>
            <CardHeader>
              <CardTitle>Cookie Consent</CardTitle>
              <CardDescription>
                We use cookies to enhance your browsing experience, serve personalized ads or content, and analyze our
                traffic.
              </CardDescription>
            </CardHeader>
            <CardFooter className="flex flex-col sm:flex-row gap-2">
              <Button variant="outline" className="w-full sm:w-auto" onClick={() => setExpanded(true)}>
                Customize
              </Button>
              <Button variant="outline" className="w-full sm:w-auto" onClick={handleRejectNonEssential}>
                Reject Non-Essential
              </Button>
              <Button className="w-full sm:w-auto" onClick={handleAcceptAll}>
                Accept All
              </Button>
            </CardFooter>
          </>
        )}
      </Card>
    </div>
  )
}
