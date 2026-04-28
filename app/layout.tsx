import type { Metadata } from "next"
import { IBM_Plex_Mono, Space_Grotesk } from "next/font/google"
import "./globals.css"

const displayFont = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display"
})

const monoFont = IBM_Plex_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  weight: ["400", "500"]
})

export const metadata: Metadata = {
  title: "Codunity Platform Router",
  description: "Single entry point for the CODUNITY workspace apps."
}

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`${displayFont.variable} ${monoFont.variable}`}>{children}</body>
    </html>
  )
}
