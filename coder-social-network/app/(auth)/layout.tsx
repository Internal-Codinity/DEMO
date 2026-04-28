import type { ReactNode } from "react"
import Link from "next/link"

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <header className="border-b bg-white py-4">
        <div className="container mx-auto px-4">
          <Link href="/" className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-md bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
              <code className="text-white font-bold">{"</>"}</code>
            </div>
            <span className="font-bold text-xl">DevBits</span>
          </Link>
        </div>
      </header>

      <main className="flex-grow flex items-center justify-center">{children}</main>

      <footer className="py-4 border-t bg-white">
        <div className="container mx-auto px-4 text-center text-sm text-gray-500">
          <p>© {new Date().getFullYear()} DevBits, Inc. All rights reserved.</p>
          <div className="flex justify-center gap-4 mt-2">
            <Link href="/legal/terms" className="hover:text-purple-600">
              Terms
            </Link>
            <Link href="/legal/privacy" className="hover:text-purple-600">
              Privacy
            </Link>
            <Link href="/support" className="hover:text-purple-600">
              Support
            </Link>
          </div>
        </div>
      </footer>
    </div>
  )
}
