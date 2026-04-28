import type React from "react"
import Sidebar from "@/components/layout/sidebar"
import Header from "@/components/layout/header"
import { Breadcrumb } from "@/components/ui/breadcrumb"
import { Toaster } from "@/components/toaster"

export default function DashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <div className="flex-1 flex flex-col md:ml-[70px]">
        <Header />
        <main className="flex-1 p-4 md:p-8">
          <Breadcrumb />
          {children}
        </main>
      </div>
      <Toaster />
    </div>
  )
}
