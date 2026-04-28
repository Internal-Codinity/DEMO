import type React from "react"
import "@/app/globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { MainNav } from "@/components/main-nav"
import { FloatingTracker } from "@/components/floating-tracker"
import { MotivationBanner } from "@/components/motivation-banner"
import { Toaster } from "@/components/ui/toaster"

export const metadata = {
  title: "DevPath - Developer Progress Tracker",
  description: "Track your learning journey, set goals, and build your portfolio",
    generator: 'v0.app'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <div className="flex min-h-screen flex-col">
            <MainNav />
            <MotivationBanner />
            <main className="flex-1">{children}</main>
            <FloatingTracker />
            <Toaster />
          </div>
        </ThemeProvider>
      </body>
    </html>
  )
}
