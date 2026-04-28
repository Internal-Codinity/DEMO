import { Button } from "@/components/ui/button"
import { FeaturedCommunities } from "@/components/featured-communities"
import { TrendingCommunities } from "@/components/trending-communities"
import { YourCommunities } from "@/components/your-communities"
import Link from "next/link"

export default function Home() {
  return (
    <div className="container py-6 space-y-8">
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold tracking-tight">Welcome to DevCommunity</h1>
            <p className="text-muted-foreground mt-2">Create or join customizable communities for developers</p>
          </div>
          <div className="flex gap-4">
            <Button asChild>
              <Link href="/create">Create Community</Link>
            </Button>
            <Button variant="outline" asChild>
              <Link href="/explore">Explore</Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-bold tracking-tight">Your Communities</h2>
        <YourCommunities />
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-bold tracking-tight">Featured Communities</h2>
        <FeaturedCommunities />
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-bold tracking-tight">Trending Now</h2>
        <TrendingCommunities />
      </section>

      <section className="mt-12 bg-muted rounded-lg p-8">
        <div className="max-w-3xl mx-auto text-center space-y-4">
          <h2 className="text-3xl font-bold">Build Your Perfect Developer Community</h2>
          <p className="text-muted-foreground">
            Choose from our library of components or inject your own React code to create the perfect environment for
            your community.
          </p>
          <div className="flex justify-center gap-4 mt-6">
            <Button asChild>
              <Link href="/components">Browse Components</Link>
            </Button>
            <Button variant="outline" asChild>
              <Link href="/templates">View Templates</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
