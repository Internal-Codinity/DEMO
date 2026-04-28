import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import FeedTimeline from "@/components/feed-timeline"
import ExploreFeed from "@/components/explore-feed"
import BitGraph from "@/components/bit-graph"
import { getCurrentUser, getBitStats } from "@/lib/mock-data/utils"

export default function BitsPage() {
  const user = getCurrentUser()
  const stats = getBitStats()

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold">Bits</h1>
          <p className="text-muted-foreground">Share and discover code snippets, learnings, and achievements</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="md:col-span-2">
          <CardHeader className="pb-2">
            <CardTitle>Your Bits</CardTitle>
            <CardDescription>Track your coding journey through bits</CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="feed" className="w-full">
              <TabsList className="mb-4">
                <TabsTrigger value="feed">Feed</TabsTrigger>
                <TabsTrigger value="explore">Explore</TabsTrigger>
              </TabsList>
              <TabsContent value="feed">
                <FeedTimeline />
              </TabsContent>
              <TabsContent value="explore">
                <ExploreFeed />
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>

        <div className="space-y-6">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle>Bit Stats</CardTitle>
              <CardDescription>Your bit activity and engagement</CardDescription>
            </CardHeader>
            <CardContent>
              <BitGraph />
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
