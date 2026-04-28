import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, Download, Github } from "lucide-react"
import Footer from "@/components/landing/footer"
import Core  from "../core/page"

export default function LandingPage() {
  return (
    <div className="min-h-screen flex flex-col">

      <Core/>
      {/* Navigation */}
      <nav className="border-b bg-white">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <Link href="/" className="flex items-center gap-2">
            <div className="h-10 w-10 rounded-md bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
              <code className="text-white font-bold text-lg">{"</>"}</code>
            </div>
            <span className="font-bold text-2xl">DevBits</span>
          </Link>

          <div className="hidden md:flex items-center gap-6">
            <Link href="/download" className="text-gray-700 hover:text-gray-900 font-medium">
              Download
            </Link>
            <Link href="/premium" className="text-gray-700 hover:text-gray-900 font-medium">
              Premium
            </Link>
            <Link href="/discover" className="text-gray-700 hover:text-gray-900 font-medium">
              Discover
            </Link>
            <Link href="/safety" className="text-gray-700 hover:text-gray-900 font-medium">
              Safety
            </Link>
            <Link href="/support" className="text-gray-700 hover:text-gray-900 font-medium">
              Support
            </Link>
            <Link href="/blog" className="text-gray-700 hover:text-gray-900 font-medium">
              Blog
            </Link>
            <Link href="/developers" className="text-gray-700 hover:text-gray-900 font-medium">
              Developers
            </Link>
          </div>

          <div className="flex items-center gap-3">
            <Button variant="outline" asChild>
              <Link href="/auth/login">Log In</Link>
            </Button>
            <Button asChild className="bg-purple-600 hover:bg-purple-700">
              <Link href="/auth/register">Sign Up</Link>
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="bg-gradient-to-b from-purple-50 to-white py-16 md:py-24 flex-grow">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center gap-8 md:gap-16">
            <div className="md:w-1/2 space-y-6">
              <h1 className="text-4xl md:text-6xl font-bold leading-tight">
                CODE SHARING
                <br />
                <span className="text-purple-600">MADE SOCIAL</span>
              </h1>
              <p className="text-lg md:text-xl text-gray-700">
                DevBits is the platform where developers share their coding journey, connect with peers, and build their
                professional portfolio.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="bg-purple-600 hover:bg-purple-700" asChild>
                  <Link href="/auth/register">
                    <Download className="mr-2 h-5 w-5" />
                    Get Started Free
                  </Link>
                </Button>
                <Button size="lg" variant="outline" asChild>
                  <Link href="/auth/login">Open DevBits in Browser</Link>
                </Button>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-500">
                <Github className="h-4 w-4" />
                <span>Also available on GitHub</span>
              </div>
            </div>
            <div className="md:w-1/2">
              <div className="relative">
                <div className="absolute -top-10 -left-10 w-20 h-20 bg-purple-200 rounded-full opacity-50"></div>
                <div className="absolute -bottom-8 -right-8 w-16 h-16 bg-pink-200 rounded-full opacity-50"></div>
                <img
                  src="/placeholder.svg?height=600&width=800"
                  alt="DevBits Platform"
                  className="rounded-lg shadow-2xl border border-gray-200"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Why Developers Love DevBits</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Share Your Code",
                description: "Post snippets, solutions, and coding achievements to document your progress.",
                icon: "💻",
              },
              {
                title: "Build Your Network",
                description: "Connect with like-minded developers and grow your professional circle.",
                icon: "🌐",
              },
              {
                title: "Showcase Your Skills",
                description: "Create a beautiful portfolio that highlights your expertise and projects.",
                icon: "🚀",
              },
            ].map((feature, i) => (
              <div
                key={i}
                className="bg-gray-50 p-6 rounded-lg border border-gray-100 hover:shadow-md transition-shadow"
              >
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-purple-50">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Start Your Coding Journey?</h2>
          <p className="text-xl text-gray-700 mb-8 max-w-3xl mx-auto">
            Join thousands of developers who are documenting their progress and building their careers on DevBits.
          </p>
          <Button size="lg" className="bg-purple-600 hover:bg-purple-700" asChild>
            <Link href="/auth/register">
              Create Free Account <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  )
}