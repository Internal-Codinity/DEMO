import type { Metadata } from "next"
import PageHeader from "@/components/ui/page-header"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export const metadata: Metadata = {
  title: "Learn | DevBits",
  description: "Access tutorials, courses, and resources to enhance your skills.",
}

function LearnPage() {
  return (
    <div className="container py-10 animate-fade-in">
      <PageHeader title="Learn" description="Access tutorials and resources" className="mb-8" />

      <Card>
        <CardContent className="p-12 flex flex-col items-center justify-center text-center">
          <div className="w-24 h-24 rounded-full bg-muted flex items-center justify-center mb-6">
            <span className="text-4xl text-muted-foreground">📚</span>
          </div>
          <h2 className="text-2xl font-bold mb-2">Learn Page</h2>
          <p className="text-muted-foreground max-w-md mb-6">
            This page is under construction. Check back soon to access tutorials, courses, and resources to enhance your
            skills.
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

export default LearnPage
