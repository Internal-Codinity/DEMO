"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Share2, Eye, Award, Sparkles } from "lucide-react"

export function ProfileDelighters() {
  const [showPreview, setShowPreview] = useState(false)
  const [showShareDialog, setShowShareDialog] = useState(false)
  const [showCelebration, setShowCelebration] = useState(false)

  // Trigger celebration animation
  const triggerCelebration = () => {
    setShowCelebration(true)
    setTimeout(() => setShowCelebration(false), 3000)
  }

  // Mock AI suggestions
  const aiSuggestions = [
    {
      id: 1,
      title: "You haven't blogged in 3 weeks",
      description: "Your blog posts typically get high engagement. Consider writing about your recent GitHub project.",
      action: "Generate blog ideas",
    },
    {
      id: 2,
      title: "Your Codeforces rating is trending up",
      description: "You're close to reaching the next level. There's a contest tomorrow at 8 PM.",
      action: "Set reminder",
    },
    {
      id: 3,
      title: "GitHub trending opportunity",
      description: "Developers are building GPT wrappers this week. Your NLP skills could be valuable here.",
      action: "Explore trend",
    },
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {/* Public Profile Preview Button */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
        <Card
          className="h-full border-0 shadow-md hover:shadow-lg transition-all duration-300 bg-gradient-to-br from-blue-50 to-indigo-50 group hover:scale-[1.02] cursor-pointer"
          onClick={() => setShowPreview(true)}
        >
          <CardContent className="p-6 flex flex-col items-center justify-center h-full text-center">
            <div className="w-16 h-16 rounded-full bg-blue-100 flex items-center justify-center mb-4 group-hover:bg-blue-200 transition-colors">
              <Eye className="h-8 w-8 text-blue-600" />
            </div>
            <h3 className="text-lg font-medium mb-2">Public Profile Preview</h3>
            <p className="text-sm text-gray-600 mb-4">See what others see when they view your profile</p>
            <Button variant="outline" className="group-hover:bg-blue-100 transition-colors">
              Preview
            </Button>
          </CardContent>
        </Card>
      </motion.div>

      {/* Share Button */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        <Card
          className="h-full border-0 shadow-md hover:shadow-lg transition-all duration-300 bg-gradient-to-br from-green-50 to-emerald-50 group hover:scale-[1.02] cursor-pointer"
          onClick={() => setShowShareDialog(true)}
        >
          <CardContent className="p-6 flex flex-col items-center justify-center h-full text-center">
            <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mb-4 group-hover:bg-green-200 transition-colors">
              <Share2 className="h-8 w-8 text-green-600" />
            </div>
            <h3 className="text-lg font-medium mb-2">Share Your Profile</h3>
            <p className="text-sm text-gray-600 mb-4">Copy profile card, badge, or public link to share</p>
            <Button variant="outline" className="group-hover:bg-green-100 transition-colors">
              Share
            </Button>
          </CardContent>
        </Card>
      </motion.div>

      {/* "Next Best Step" AI Suggestions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <Card
          className="h-full border-0 shadow-md hover:shadow-lg transition-all duration-300 bg-gradient-to-br from-purple-50 to-pink-50 group hover:scale-[1.02] cursor-pointer"
          onClick={triggerCelebration}
        >
          <CardContent className="p-6 flex flex-col items-center justify-center h-full text-center">
            <div className="w-16 h-16 rounded-full bg-purple-100 flex items-center justify-center mb-4 group-hover:bg-purple-200 transition-colors">
              <Award className="h-8 w-8 text-purple-600" />
            </div>
            <h3 className="text-lg font-medium mb-2">Celebrate Milestones</h3>
            <p className="text-sm text-gray-600 mb-4">You've reached 1000 GitHub commits! Click to celebrate</p>
            <Button variant="outline" className="group-hover:bg-purple-100 transition-colors">
              Celebrate
            </Button>
          </CardContent>
        </Card>
      </motion.div>

      {/* Profile Preview Dialog */}
      <Dialog open={showPreview} onOpenChange={setShowPreview}>
        <DialogContent className="max-w-3xl">
          <DialogHeader>
            <DialogTitle>Public Profile Preview</DialogTitle>
            <DialogDescription>This is how your profile appears to others</DialogDescription>
          </DialogHeader>

          <div className="mt-4 border rounded-md p-6 bg-white">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white text-2xl font-bold">
                D
              </div>
              <div>
                <h2 className="text-xl font-bold">Dev Master</h2>
                <p className="text-gray-500">Full Stack Developer | Open Source Contributor</p>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4 mb-6">
              <div className="text-center p-3 bg-gray-50 rounded-md">
                <p className="text-2xl font-bold text-blue-600">92</p>
                <p className="text-sm text-gray-500">Developer Score</p>
              </div>
              <div className="text-center p-3 bg-gray-50 rounded-md">
                <p className="text-2xl font-bold text-green-600">1.2K</p>
                <p className="text-sm text-gray-500">Contributions</p>
              </div>
              <div className="text-center p-3 bg-gray-50 rounded-md">
                <p className="text-2xl font-bold text-purple-600">Top 3%</p>
                <p className="text-sm text-gray-500">Global Rank</p>
              </div>
            </div>

            <div className="mb-6">
              <h3 className="text-lg font-medium mb-2">Tech Stack</h3>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm">JavaScript</span>
                <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm">React</span>
                <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm">Python</span>
                <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm">TypeScript</span>
                <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm">Next.js</span>
                <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm">Node.js</span>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-medium mb-2">Top Achievements</h3>
              <ul className="space-y-2">
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-yellow-500"></span>
                  <span>1000 Problems Solved on LeetCode</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-gray-800"></span>
                  <span>Open-sourced dev-profile-engine on GitHub</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-blue-600"></span>
                  <span>Published "How I cracked 3 offers" on Hashnode</span>
                </li>
              </ul>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Share Dialog */}
      <Dialog open={showShareDialog} onOpenChange={setShowShareDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Share Your Profile</DialogTitle>
            <DialogDescription>Choose how you want to share your developer profile</DialogDescription>
          </DialogHeader>

          <Tabs defaultValue="link">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="link">Link</TabsTrigger>
              <TabsTrigger value="card">Card</TabsTrigger>
              <TabsTrigger value="badge">Badge</TabsTrigger>
            </TabsList>

            <TabsContent value="link" className="mt-4">
              <div className="flex">
                <input
                  type="text"
                  value="https://codershub.dev/profile/devmaster"
                  readOnly
                  className="flex-1 px-3 py-2 border rounded-l-md focus:outline-none"
                />
                <Button className="rounded-l-none">Copy</Button>
              </div>
              <p className="text-sm text-gray-500 mt-2">
                Share this link with anyone to let them view your public profile
              </p>
            </TabsContent>

            <TabsContent value="card" className="mt-4">
              <div className="border rounded-md p-4 bg-white">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white text-xl font-bold">
                    D
                  </div>
                  <div>
                    <h3 className="font-bold">Dev Master</h3>
                    <p className="text-xs text-gray-500">Full Stack Developer</p>
                  </div>
                </div>
                <div className="flex justify-between text-sm mb-3">
                  <div>
                    <p className="font-medium">92</p>
                    <p className="text-xs text-gray-500">Score</p>
                  </div>
                  <div>
                    <p className="font-medium">1.2K</p>
                    <p className="text-xs text-gray-500">Contributions</p>
                  </div>
                  <div>
                    <p className="font-medium">Top 3%</p>
                    <p className="text-xs text-gray-500">Rank</p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-1 mb-2">
                  <span className="px-2 py-0.5 bg-blue-100 text-blue-800 rounded-full text-xs">JavaScript</span>
                  <span className="px-2 py-0.5 bg-blue-100 text-blue-800 rounded-full text-xs">React</span>
                  <span className="px-2 py-0.5 bg-blue-100 text-blue-800 rounded-full text-xs">Python</span>
                </div>
                <div className="text-xs text-center text-gray-500">View full profile at codershub.dev</div>
              </div>
              <Button className="w-full mt-4">Copy Card HTML</Button>
            </TabsContent>

            <TabsContent value="badge" className="mt-4">
              <div className="flex justify-center mb-4">
                <div className="inline-flex items-center gap-2 px-3 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full">
                  <div className="w-6 h-6 rounded-full bg-white flex items-center justify-center">
                    <span className="text-xs font-bold text-blue-600">92</span>
                  </div>
                  <span className="font-medium">DevMaster | CodersHub</span>
                </div>
              </div>
              <Button className="w-full">Copy Badge HTML</Button>
            </TabsContent>
          </Tabs>
        </DialogContent>
      </Dialog>

      {/* Celebration Animation */}
      <AnimatePresence>
        {showCelebration && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 pointer-events-none z-50 flex items-center justify-center"
          >
            <div className="relative w-full h-full">
              {Array.from({ length: 50 }).map((_, index) => {
                const size = Math.random() * 20 + 10
                const x = Math.random() * 100
                const y = Math.random() * 100
                const delay = Math.random() * 0.5
                const duration = Math.random() * 1 + 1
                const color = [
                  "text-red-500",
                  "text-blue-500",
                  "text-green-500",
                  "text-yellow-500",
                  "text-purple-500",
                  "text-pink-500",
                ][Math.floor(Math.random() * 6)]

                return (
                  <motion.div
                    key={index}
                    className={`absolute ${color}`}
                    initial={{
                      x: `${x}%`,
                      y: "100%",
                      scale: 0,
                      rotate: 0,
                    }}
                    animate={{
                      y: `${y}%`,
                      scale: 1,
                      rotate: Math.random() * 360,
                    }}
                    transition={{
                      delay,
                      duration,
                      ease: "easeOut",
                    }}
                  >
                    <Sparkles style={{ width: size, height: size }} />
                  </motion.div>
                )
              })}

              <motion.div
                className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white p-6 rounded-xl shadow-xl"
                initial={{ scale: 0, rotate: -10 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: "spring", damping: 12 }}
              >
                <div className="text-center">
                  <div className="w-16 h-16 mx-auto rounded-full bg-purple-100 flex items-center justify-center mb-4">
                    <Award className="h-8 w-8 text-purple-600" />
                  </div>
                  <h2 className="text-2xl font-bold mb-2">Congratulations!</h2>
                  <p className="text-gray-600">You've reached 1000 GitHub commits!</p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
