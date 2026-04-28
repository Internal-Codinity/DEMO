import { Suspense } from "react"
import type { Metadata } from "next"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ProfileHeader } from "@/components/profile/profile-header"
import { ProfileHero } from "@/components/profile/profile-hero"
import { ProfileContributionHeatmap } from "@/components/profile/profile-contribution-heatmap"
import { ProfilePlatformCards } from "@/components/profile/profile-platform-cards"
import { ProfileAchievements } from "@/components/profile/profile-achievements"
import { ProfileAnalytics } from "@/components/profile/profile-analytics"
import { ProfileDelighters } from "@/components/profile/profile-delighters"
import { ProfileDeveloperStoryline } from "@/components/profile/profile-developer-storyline"
import { ProfileMindMap } from "@/components/profile/profile-mind-map"
import { ProfileTopProjects } from "@/components/profile/profile-top-projects"
import { ProfileKnowledgeGraph } from "@/components/profile/profile-knowledge-graph"
import { ProfileVelocityTracker } from "@/components/profile/profile-velocity-tracker"
import { ProfileReputationCloud } from "@/components/profile/profile-reputation-cloud"
import { ProfileActivityLog } from "@/components/profile/profile-activity-log"
import { ProfileDeveloperDna } from "@/components/profile/profile-developer-dna"
import { ProfileAiCoach } from "@/components/profile/profile-ai-coach"
import { ProfileCollabHeatmap } from "@/components/profile/profile-collab-heatmap"
import { ProfileReadme } from "@/components/profile/profile-readme"
import { Skeleton } from "@/components/ui/skeleton"

export const metadata: Metadata = {
  title: "Developer Profile | CodersHub",
  description: "Your unified developer profile across all platforms",
}

export default function ProfilePage() {
  return (
    <div className="profile-container animate-fade-in">
      <div className="profile-gradient-bg absolute top-0 left-0 right-0 h-[300px] bg-gradient-to-br from-purple-500/20 via-blue-500/10 to-transparent -z-10 blur-xl"></div>
      <div className="profile-content max-w-7xl mx-auto px-4 py-8">
        <ProfileHeader />

        <Suspense fallback={<Skeleton className="h-[300px] w-full rounded-xl" />}>
          <ProfileHero />
        </Suspense>

        <Tabs defaultValue="overview" className="mt-8">
          <TabsList className="grid w-full grid-cols-4 md:grid-cols-8 lg:flex lg:flex-wrap">
            <TabsTrigger
              value="readme"
              className="data-[state=active]:bg-purple-100 data-[state=active]:text-purple-900"
            >
              README
            </TabsTrigger>
            <TabsTrigger value="overview" className="data-[state=active]:bg-blue-100 data-[state=active]:text-blue-900">
              Overview
            </TabsTrigger>
            <TabsTrigger
              value="storyline"
              className="data-[state=active]:bg-green-100 data-[state=active]:text-green-900"
            >
              Storyline
            </TabsTrigger>
            <TabsTrigger
              value="mindmap"
              className="data-[state=active]:bg-amber-100 data-[state=active]:text-amber-900"
            >
              Mind Map
            </TabsTrigger>
            <TabsTrigger value="projects" className="data-[state=active]:bg-red-100 data-[state=active]:text-red-900">
              Projects
            </TabsTrigger>
            <TabsTrigger
              value="knowledge"
              className="data-[state=active]:bg-indigo-100 data-[state=active]:text-indigo-900"
            >
              Knowledge
            </TabsTrigger>
            <TabsTrigger value="velocity" className="data-[state=active]:bg-cyan-100 data-[state=active]:text-cyan-900">
              Velocity
            </TabsTrigger>
            <TabsTrigger value="activity" className="data-[state=active]:bg-pink-100 data-[state=active]:text-pink-900">
              Activity
            </TabsTrigger>
          </TabsList>

          <TabsContent value="readme" className="mt-6 animate-slide-up">
            <Suspense fallback={<Skeleton className="h-[600px] w-full rounded-xl" />}>
              <ProfileReadme />
            </Suspense>
          </TabsContent>

          <TabsContent value="overview" className="mt-6 space-y-8 animate-slide-up">
            <Suspense fallback={<Skeleton className="h-[200px] w-full rounded-xl" />}>
              <ProfileContributionHeatmap />
            </Suspense>

            <Suspense fallback={<Skeleton className="h-[400px] w-full rounded-xl" />}>
              <ProfilePlatformCards />
            </Suspense>

            <Suspense fallback={<Skeleton className="h-[300px] w-full rounded-xl" />}>
              <ProfileAchievements />
            </Suspense>

            <Suspense fallback={<Skeleton className="h-[400px] w-full rounded-xl" />}>
              <ProfileAnalytics />
            </Suspense>

            <Suspense fallback={<Skeleton className="h-[200px] w-full rounded-xl" />}>
              <ProfileDelighters />
            </Suspense>
          </TabsContent>

          <TabsContent value="storyline" className="mt-6 animate-slide-up">
            <Suspense fallback={<Skeleton className="h-[600px] w-full rounded-xl" />}>
              <ProfileDeveloperStoryline />
            </Suspense>
          </TabsContent>

          <TabsContent value="mindmap" className="mt-6 animate-slide-up">
            <Suspense fallback={<Skeleton className="h-[600px] w-full rounded-xl" />}>
              <ProfileMindMap />
            </Suspense>
          </TabsContent>

          <TabsContent value="projects" className="mt-6 animate-slide-up">
            <Suspense fallback={<Skeleton className="h-[600px] w-full rounded-xl" />}>
              <ProfileTopProjects />
            </Suspense>
          </TabsContent>

          <TabsContent value="knowledge" className="mt-6 animate-slide-up">
            <Suspense fallback={<Skeleton className="h-[600px] w-full rounded-xl" />}>
              <ProfileKnowledgeGraph />
            </Suspense>
          </TabsContent>

          <TabsContent value="velocity" className="mt-6 animate-slide-up">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <Suspense fallback={<Skeleton className="h-[400px] w-full rounded-xl" />}>
                <ProfileVelocityTracker />
              </Suspense>

              <Suspense fallback={<Skeleton className="h-[400px] w-full rounded-xl" />}>
                <ProfileReputationCloud />
              </Suspense>
            </div>
          </TabsContent>

          <TabsContent value="activity" className="mt-6 animate-slide-up">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2">
                <Suspense fallback={<Skeleton className="h-[600px] w-full rounded-xl" />}>
                  <ProfileActivityLog />
                </Suspense>
              </div>

              <div className="space-y-8">
                <Suspense fallback={<Skeleton className="h-[300px] w-full rounded-xl" />}>
                  <ProfileDeveloperDna />
                </Suspense>

                <Suspense fallback={<Skeleton className="h-[300px] w-full rounded-xl" />}>
                  <ProfileAiCoach />
                </Suspense>

                <Suspense fallback={<Skeleton className="h-[300px] w-full rounded-xl" />}>
                  <ProfileCollabHeatmap />
                </Suspense>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
