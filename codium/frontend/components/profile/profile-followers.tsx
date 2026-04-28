"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Search, UserPlus, UserMinus, UserCheck } from "lucide-react"
import { showNotification } from "@/lib/utils/notifications"

export function ProfileFollowers() {
  const [searchQuery, setSearchQuery] = useState("")

  // Mock followers data
  const followers = [
    {
      id: 1,
      name: "Sarah Chen",
      username: "sarahc",
      avatar: "/placeholder.svg?height=64&width=64",
      initials: "SC",
      bio: "Frontend Developer | React | TypeScript | UI/UX",
      isFollowing: true,
    },
    {
      id: 2,
      name: "David Kim",
      username: "davidk",
      avatar: "/placeholder.svg?height=64&width=64",
      initials: "DK",
      bio: "Full Stack Developer | Node.js | React | MongoDB",
      isFollowing: false,
    },
    {
      id: 3,
      name: "Maria Rodriguez",
      username: "mariar",
      avatar: "/placeholder.svg?height=64&width=64",
      initials: "MR",
      bio: "Software Engineer | Python | Django | Machine Learning",
      isFollowing: true,
    },
    {
      id: 4,
      name: "James Wilson",
      username: "jamesw",
      avatar: "/placeholder.svg?height=64&width=64",
      initials: "JW",
      bio: "Backend Developer | Java | Spring Boot | AWS",
      isFollowing: false,
    },
    {
      id: 5,
      name: "Emma Thompson",
      username: "emmat",
      avatar: "/placeholder.svg?height=64&width=64",
      initials: "ET",
      bio: "Mobile Developer | React Native | Flutter | Firebase",
      isFollowing: true,
    },
    {
      id: 6,
      name: "Michael Brown",
      username: "michaelb",
      avatar: "/placeholder.svg?height=64&width=64",
      initials: "MB",
      bio: "DevOps Engineer | Docker | Kubernetes | CI/CD",
      isFollowing: false,
    },
    {
      id: 7,
      name: "Sophia Garcia",
      username: "sophiag",
      avatar: "/placeholder.svg?height=64&width=64",
      initials: "SG",
      bio: "UX Designer | Figma | Adobe XD | User Research",
      isFollowing: true,
    },
    {
      id: 8,
      name: "Daniel Lee",
      username: "daniell",
      avatar: "/placeholder.svg?height=64&width=64",
      initials: "DL",
      bio: "Data Scientist | Python | TensorFlow | Data Visualization",
      isFollowing: false,
    },
  ]

  // Mock following data
  const following = [
    {
      id: 101,
      name: "John Smith",
      username: "johns",
      avatar: "/placeholder.svg?height=64&width=64",
      initials: "JS",
      bio: "Senior Frontend Developer | Vue.js | Nuxt.js | CSS Animation",
      isFollowing: true,
    },
    {
      id: 102,
      name: "Emily Wong",
      username: "emilyw",
      avatar: "/placeholder.svg?height=64&width=64",
      initials: "EW",
      bio: "Full Stack Developer | MERN Stack | GraphQL | TypeScript",
      isFollowing: true,
    },
    {
      id: 103,
      name: "Robert Johnson",
      username: "robertj",
      avatar: "/placeholder.svg?height=64&width=64",
      initials: "RJ",
      bio: "Game Developer | Unity | C# | 3D Modeling",
      isFollowing: true,
    },
    {
      id: 104,
      name: "Olivia Davis",
      username: "oliviad",
      avatar: "/placeholder.svg?height=64&width=64",
      initials: "OD",
      bio: "Blockchain Developer | Solidity | Web3.js | Smart Contracts",
      isFollowing: true,
    },
    {
      id: 105,
      name: "William Taylor",
      username: "williamt",
      avatar: "/placeholder.svg?height=64&width=64",
      initials: "WT",
      bio: "Security Engineer | Penetration Testing | Ethical Hacking",
      isFollowing: true,
    },
    {
      id: 1,
      name: "Sarah Chen",
      username: "sarahc",
      avatar: "/placeholder.svg?height=64&width=64",
      initials: "SC",
      bio: "Frontend Developer | React | TypeScript | UI/UX",
      isFollowing: true,
    },
    {
      id: 3,
      name: "Maria Rodriguez",
      username: "mariar",
      avatar: "/placeholder.svg?height=64&width=64",
      initials: "MR",
      bio: "Software Engineer | Python | Django | Machine Learning",
      isFollowing: true,
    },
    {
      id: 5,
      name: "Emma Thompson",
      username: "emmat",
      avatar: "/placeholder.svg?height=64&width=64",
      initials: "ET",
      bio: "Mobile Developer | React Native | Flutter | Firebase",
      isFollowing: true,
    },
    {
      id: 7,
      name: "Sophia Garcia",
      username: "sophiag",
      avatar: "/placeholder.svg?height=64&width=64",
      initials: "SG",
      bio: "UX Designer | Figma | Adobe XD | User Research",
      isFollowing: true,
    },
  ]

  // Filter users based on search query
  const filteredFollowers = followers.filter(
    (user) =>
      user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.username.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.bio.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  const filteredFollowing = following.filter(
    (user) =>
      user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.username.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.bio.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  const handleFollow = (userId: number, isFollowing: boolean) => {
    const user = [...followers, ...following].find((u) => u.id === userId)

    if (isFollowing) {
      showNotification({
        title: "Followed User",
        description: `You are now following ${user?.name}`,
        type: "success",
      })
    } else {
      showNotification({
        title: "Unfollowed User",
        description: `You have unfollowed ${user?.name}`,
        type: "info",
      })
    }
  }

  return (
    <div className="space-y-6">
      {/* Search and Filter */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          placeholder="Search users..."
          className="pl-9"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      {/* Followers/Following Tabs */}
      <Tabs defaultValue="followers" className="space-y-4">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="followers">Followers ({followers.length})</TabsTrigger>
          <TabsTrigger value="following">Following ({following.length})</TabsTrigger>
        </TabsList>

        <TabsContent value="followers" className="space-y-4 mt-0">
          {filteredFollowers.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-muted-foreground">No followers match your search</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredFollowers.map((user) => (
                <Card key={user.id}>
                  <CardContent className="p-4">
                    <div className="flex items-start gap-4">
                      <Avatar className="h-12 w-12">
                        <AvatarImage src={user.avatar || "/placeholder.svg"} />
                        <AvatarFallback>{user.initials}</AvatarFallback>
                      </Avatar>

                      <div className="flex-1 min-w-0">
                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                          <div>
                            <p className="font-medium">{user.name}</p>
                            <p className="text-sm text-muted-foreground">@{user.username}</p>
                          </div>

                          {user.isFollowing ? (
                            <Button
                              variant="outline"
                              size="sm"
                              className="gap-1"
                              onClick={() => handleFollow(user.id, false)}
                            >
                              <UserCheck className="h-4 w-4" />
                              <span>Following</span>
                            </Button>
                          ) : (
                            <Button size="sm" className="gap-1" onClick={() => handleFollow(user.id, true)}>
                              <UserPlus className="h-4 w-4" />
                              <span>Follow Back</span>
                            </Button>
                          )}
                        </div>

                        <p className="text-sm mt-2 line-clamp-2">{user.bio}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>

        <TabsContent value="following" className="space-y-4 mt-0">
          {filteredFollowing.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-muted-foreground">No following users match your search</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredFollowing.map((user) => (
                <Card key={user.id}>
                  <CardContent className="p-4">
                    <div className="flex items-start gap-4">
                      <Avatar className="h-12 w-12">
                        <AvatarImage src={user.avatar || "/placeholder.svg"} />
                        <AvatarFallback>{user.initials}</AvatarFallback>
                      </Avatar>

                      <div className="flex-1 min-w-0">
                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                          <div>
                            <p className="font-medium">{user.name}</p>
                            <p className="text-sm text-muted-foreground">@{user.username}</p>
                          </div>

                          <Button
                            variant="outline"
                            size="sm"
                            className="gap-1"
                            onClick={() => handleFollow(user.id, false)}
                          >
                            <UserMinus className="h-4 w-4" />
                            <span>Unfollow</span>
                          </Button>
                        </div>

                        <p className="text-sm mt-2 line-clamp-2">{user.bio}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  )
}
