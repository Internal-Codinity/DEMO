import Link from "next/link"
import {
  BookOpen,
  FileCode2,
  LayoutDashboard,
  Library,
  LineChart,
  MessageSquare,
  Package,
  Scale,
  ScrollText,
  Wrench,
} from "lucide-react"
import { Card, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

export default function Home() {
  const sections = [
    {
      title: "Quickstart",
      description: "Get up and running in minutes with our quickstart guides",
      icon: LayoutDashboard,
      href: "/quickstart",
      color: "bg-blue-500/10 text-blue-500",
    },
    {
      title: "API Documentation",
      description: "Comprehensive API references, guides, and examples",
      icon: BookOpen,
      href: "/api-docs",
      color: "bg-purple-500/10 text-purple-500",
    },
    {
      title: "SDKs & Libraries",
      description: "Official SDKs and libraries for multiple languages",
      icon: Package,
      href: "/sdks",
      color: "bg-green-500/10 text-green-500",
    },
    {
      title: "Developer Tools",
      description: "CLI tools, extensions, and developer utilities",
      icon: Wrench,
      href: "/tools",
      color: "bg-amber-500/10 text-amber-500",
    },
    {
      title: "Tutorials & Samples",
      description: "Step-by-step tutorials and sample projects",
      icon: FileCode2,
      href: "/tutorials",
      color: "bg-pink-500/10 text-pink-500",
    },
    {
      title: "Changelog",
      description: "Release notes, versioning, and migration guides",
      icon: ScrollText,
      href: "/changelog",
      color: "bg-indigo-500/10 text-indigo-500",
    },
    {
      title: "Community & Support",
      description: "Join our community and get help when you need it",
      icon: MessageSquare,
      href: "/community",
      color: "bg-orange-500/10 text-orange-500",
    },
    {
      title: "Status & Monitoring",
      description: "Check API status and system performance",
      icon: LineChart,
      href: "/status",
      color: "bg-cyan-500/10 text-cyan-500",
    },
    {
      title: "Legal & Compliance",
      description: "API terms of use and compliance guides",
      icon: Scale,
      href: "/legal",
      color: "bg-red-500/10 text-red-500",
    },
    {
      title: "Developer Blog",
      description: "Technical deep dives and announcements",
      icon: Library,
      href: "/blog",
      color: "bg-emerald-500/10 text-emerald-500",
    },
  ]

  return (
    <div className="container mx-auto py-8 px-4">
      <div className="mb-8 text-center">
        <h1 className="text-4xl font-bold mb-4">Developer Portal</h1>
        <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
          Everything you need to build, integrate, and collaborate with our platform
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {sections.map((section) => (
          <Card key={section.title} className="transition-all hover:shadow-md">
            <CardHeader>
              <div className={`w-12 h-12 rounded-lg flex items-center justify-center mb-2 ${section.color}`}>
                <section.icon className="h-6 w-6" />
              </div>
              <CardTitle>{section.title}</CardTitle>
              <CardDescription>{section.description}</CardDescription>
            </CardHeader>
            <CardFooter>
              <Button asChild className="w-full">
                <Link href={section.href}>Explore</Link>
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  )
}
