import type { Metadata } from "next"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import FeedTimeline from "@/components/feed-timeline"
import ExploreFeed from "@/components/explore-feed"
import BitGraph from "@/components/bit-graph"
import ProfileHeader from "@/components/profile-header"
import { getCurrentUser } from "@/lib/mock-data/utils"

export const metadata: Metadata = {
  title: "Bits | DevBits",
  description: "Share and explore coding achievements, learnings, and experiences.",
}

function BitsPage() {
  const currentUser = getCurrentUser()

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8 animate-fade-in">
        <ProfileHeader user={currentUser} />

        <div className="mt-6 flex justify-between items-center">
          <h1 className="text-3xl font-bold gradient-text">Your Coding Journey</h1>
        </div>

        <Tabs defaultValue="timeline" className="mt-6">
          <TabsList className="grid w-full md:w-[400px] grid-cols-3">
            <TabsTrigger value="timeline">Timeline</TabsTrigger>
            <TabsTrigger value="explore">Explore</TabsTrigger>
            <TabsTrigger value="graph">Bit Graph</TabsTrigger>
          </TabsList>
          <TabsContent value="timeline" className="mt-6 animate-fade-in">
            <FeedTimeline />
          </TabsContent>
          <TabsContent value="explore" className="mt-6 animate-fade-in">
            <ExploreFeed />
          </TabsContent>
          <TabsContent value="graph" className="mt-6 animate-fade-in">
            <BitGraph />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}

export default BitsPage
