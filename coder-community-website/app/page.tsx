import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-3rem)] text-center">
      <h1 className="text-5xl font-bold mb-6 bg-gradient-to-r from-accent-orange to-accent-purple bg-clip-text text-transparent">
        Welcome to DevProfile
      </h1>
      <p className="text-xl mb-8 max-w-2xl">
        The ultimate platform for developers to showcase their skills, connect with the community, and build their
        professional presence.
      </p>
      <div className="flex gap-4">
        <Button asChild className="button-primary">
          <Link href="/profile">View Your Profile</Link>
        </Button>
        <Button asChild className="button-secondary">
          <Link href="/community">Explore Community</Link>
        </Button>
      </div>
    </div>
  )
}
