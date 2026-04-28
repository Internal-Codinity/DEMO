"use client"

import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import BuildFeed from "@/components/build-feed"
import TrendingProjects from "@/components/trending-projects"
import LiveSessions from "@/components/live-sessions"
import { ArrowRight, Trophy, Star, Zap, Rocket } from "lucide-react"
import { useInteractiveHandlers } from "@/components/interactive-handlers"

export default function Home() {
  const router = useRouter()
  const { handleCreateProject } = useInteractiveHandlers()

  const startProject = () => {
    handleCreateProject()
    router.push("/projects/new")
  }

  const exploreProjects = () => {
    router.push("/projects")
  }

  const viewAllShowcases = () => {
    router.push("/showcases")
  }

  const viewShowcase = (showcaseType: string) => {
    router.push(`/showcases/${showcaseType}`)
  }

  return (
    <div className="space-y-8">
      <section className="space-y-4">
        <h1 className="text-4xl font-bold bg-gradient-to-r from-accent-orange to-accent-purple bg-clip-text text-transparent">
          Build In Public
        </h1>
        <p className="text-xl text-muted">Share your building journey, learn from others, and grow together.</p>
        <div className="flex flex-wrap gap-4">
          <Button className="button-primary text-white" onClick={startProject}>
            Start a Project
          </Button>
          <Button className="button-secondary" onClick={exploreProjects}>
            Explore Projects
          </Button>
        </div>
      </section>

      {/* Community Build Showcases & Leaderboards */}
      <section>
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-bold flex items-center gap-2">
            <Trophy className="h-5 w-5 text-accent-orange" />
            Community Showcases
          </h2>
          <Button variant="ghost" className="flex items-center gap-1" onClick={viewAllShowcases}>
            View All <ArrowRight className="h-4 w-4" />
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              title: "Top 5 Projects by Progress",
              icon: <Rocket className="h-5 w-5 text-accent-purple" />,
              type: "progress",
              projects: [
                { name: "SocialStack", progress: "85%", author: "mariacode" },
                { name: "DevMetrics", progress: "92%", author: "jamaldev" },
                { name: "CodeCraft", progress: "78%", author: "sarahcodes" },
                { name: "AIPromptStudio", progress: "45%", author: "priyaai" },
                { name: "DataViz", progress: "67%", author: "alexdev" },
              ],
            },
            {
              title: "Most Transparent Builds",
              icon: <Star className="h-5 w-5 text-accent-blue" />,
              type: "transparent",
              projects: [
                { name: "OpenAIAgent", progress: "62%", author: "mayacodes" },
                { name: "CloudDeploy", progress: "89%", author: "rajdevops" },
                { name: "DesignSystem", progress: "73%", author: "elizaui" },
                { name: "Typescriptor", progress: "65%", author: "jamiedev" },
                { name: "APIScribe", progress: "54%", author: "sophiatech" },
              ],
            },
            {
              title: "Best Public Learnings",
              icon: <Zap className="h-5 w-5 text-accent-orange" />,
              type: "learnings",
              projects: [
                { name: "LearnInPublic", progress: "91%", author: "daviddev" },
                { name: "FailLog", progress: "82%", author: "alexdev" },
                { name: "DevJourney", progress: "76%", author: "sarahcodes" },
                { name: "CodeMentor", progress: "68%", author: "rajdevops" },
                { name: "BuildProcess", progress: "59%", author: "mayacodes" },
              ],
            },
          ].map((showcase, index) => (
            <Card
              key={index}
              className="hover:border-accent-blue transition-colors cursor-pointer"
              onClick={() => viewShowcase(showcase.type)}
            >
              <CardHeader className="pb-2">
                <div className="flex items-center gap-2">
                  {showcase.icon}
                  <h3 className="font-semibold">{showcase.title}</h3>
                </div>
              </CardHeader>
              <CardContent className="p-4">
                <div className="space-y-3">
                  {showcase.projects.map((project, i) => (
                    <div key={i} className="flex justify-between items-center p-2 rounded-md hover:bg-card">
                      <div className="flex items-center gap-2">
                        <Badge className="w-6 h-6 flex items-center justify-center p-0 rounded-full">{i + 1}</Badge>
                        <span className="font-medium">{project.name}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-muted">
                        <span>@{project.author}</span>
                        <Badge variant="outline">{project.progress}</Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <Tabs defaultValue="feed" className="space-y-4">
        <TabsList className="grid grid-cols-3 md:w-[400px]">
          <TabsTrigger value="feed">Build Feed</TabsTrigger>
          <TabsTrigger value="trending">Trending</TabsTrigger>
          <TabsTrigger value="live">Live Now</TabsTrigger>
        </TabsList>
        <TabsContent value="feed" className="space-y-6">
          <BuildFeed />
        </TabsContent>
        <TabsContent value="trending" className="space-y-6">
          <TrendingProjects />
        </TabsContent>
        <TabsContent value="live" className="space-y-6">
          <LiveSessions />
        </TabsContent>
      </Tabs>
    </div>
  )
}
