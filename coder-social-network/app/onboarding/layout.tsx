import type { ReactNode } from "react"
import Link from "next/link"
import { Progress } from "@/components/ui/progress"

export default function OnboardingLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-white flex flex-col">
      <header className="border-b py-4">
        <div className="container mx-auto px-4 flex justify-between items-center">
          <Link href="/" className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-md bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
              <code className="text-white font-bold">{"</>"}</code>
            </div>
            <span className="font-bold text-xl">DevBits</span>
          </Link>
          <Link href="/home" className="text-sm text-gray-500 hover:text-gray-700">
            Skip for now
          </Link>
        </div>
      </header>

      <div className="container mx-auto px-4 py-4">
        <Progress value={33} className="h-2" />
      </div>

      <main className="flex-grow container mx-auto px-4 py-8 flex flex-col items-center justify-center">
        {children}
      </main>

      <footer className="py-4 border-t">
        <div className="container mx-auto px-4 text-center text-sm text-gray-500">
          <p>© {new Date().getFullYear()} DevBits, Inc. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}
