import type { Metadata } from "next"
import PageHeader from "@/components/ui/page-header"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export const metadata: Metadata = {
  title: "Roadmap | DevBits",
  description: "Follow personalized learning paths to grow your skills.",
}

export default function RoadmapPage() {
  return (
    <div className="container py-10 animate-fade-in">
      <PageHeader title="Roadmap" description="Follow personalized learning paths" className="mb-8" />

      <Card>
        <CardContent className="p-12 flex flex-col items-center justify-center text-center">
          <div className="w-24 h-24 rounded-full bg-muted flex items-center justify-center mb-6">
            <span className="text-4xl text-muted-foreground">🗺️</span>
          </div>
          <h2 className="text-2xl font-bold mb-2">Roadmap Page</h2>
          <p className="text-muted-foreground max-w-md mb-6">
            This page is under construction. Check back soon to explore personalized learning paths and track your
            progress.
          </p>
          <Button asChild>
            <a href="/bits" className="flex items-center gap-2">
              <span>Go to Bits</span>
              <ArrowRight className="h-4 w-4" />
            </a>
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}

export { default } from "@/app/(dashboard)/roadmap/page"
