import type React from "react"
import "./globals.css"
import { Inter } from "next/font/google"
import { ThemeProvider } from "@/components/theme-provider"
import { CodinitySidebar } from "@/components/codinity-sidebar"
import { CodinityHeader } from "@/components/codinity-header"

const inter = Inter({ subsets: ["latin"] })

export const metadata = {
  title: "Codinity Learning System",
  description: "An integrated learning management system",
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          <div className="flex h-screen overflow-hidden flex-col">
            <CodinityHeader />
            <div className="flex flex-1 overflow-hidden">
              <CodinitySidebar />
              <main className="flex-1 overflow-auto">{children}</main>
            </div>
          </div>
        </ThemeProvider>
      </body>
    </html>
  )
}
