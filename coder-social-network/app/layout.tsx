import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { Toaster } from "@/components/toaster"
import { cn } from "@/lib/utils"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: {
    default: "DevBits | Social Platform for Developers",
    template: "%s | DevBits",
  },
  description: "Share your coding journey, connect with other developers, and showcase your skills.",
  keywords: ["coding", "developers", "programming", "social network", "portfolio", "learning"],
  authors: [{ name: "DevBits Team" }],
  creator: "DevBits",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://devbits.app",
    title: "DevBits | Social Platform for Developers",
    description: "Share your coding journey, connect with other developers, and showcase your skills.",
    siteName: "DevBits",
  },
  twitter: {
    card: "summary_large_image",
    title: "DevBits | Social Platform for Developers",
    description: "Share your coding journey, connect with other developers, and showcase your skills.",
    creator: "@devbits",
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon-16x16.png",
    apple: "/apple-touch-icon.png",
  },
  manifest: "/site.webmanifest",
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={cn(inter.className, "min-h-screen bg-background antialiased overflow-x-hidden")}>
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem disableTransitionOnChange>
          {children}
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  )
}
