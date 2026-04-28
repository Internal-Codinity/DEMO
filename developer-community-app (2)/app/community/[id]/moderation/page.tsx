import { Suspense } from "react"
import { ModerationTools } from "@/components/moderation/moderation-tools"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"

interface ModerationPageProps {
  params: {
    id: string
  }
}

function ModerationSkeleton() {
  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <Skeleton className="h-8 w-64" />
        <Skeleton className="h-4 w-96" />
      </div>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <Card key={i}>
            <CardHeader>
              <Skeleton className="h-6 w-32" />
              <Skeleton className="h-4 w-48" />
            </CardHeader>
            <CardContent>
              <Skeleton className="h-20 w-full" />
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}

export default function ModerationPage({ params }: ModerationPageProps) {
  return (
    <div className="container mx-auto py-6">
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Community Moderation</h1>
          <p className="text-muted-foreground">Manage and moderate content in your community</p>
        </div>

        <Suspense fallback={<ModerationSkeleton />}>
          <ModerationTools communityId={params.id} />
        </Suspense>
      </div>
    </div>
  )
}
