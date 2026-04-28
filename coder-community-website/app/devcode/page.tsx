import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import {
  Award,
  BookOpen,
  Calendar,
  CheckCircle,
  Clock,
  Code,
  ExternalLink,
  Filter,
  PlusCircle,
  Search,
  Trophy,
} from "lucide-react"

export default function DevCodePage() {
  // Mock data for coding challenges
  const challenges = [
    {
      id: 1,
      title: "Two Sum",
      platform: "LeetCode",
      difficulty: "Easy",
      category: "Arrays",
      completed: true,
      completedDate: "2023-04-15",
    },
    {
      id: 2,
      title: "Valid Parentheses",
      platform: "LeetCode",
      difficulty: "Easy",
      category: "Stacks",
      completed: true,
      completedDate: "2023-04-18",
    },
    {
      id: 3,
      title: "Merge Two Sorted Lists",
      platform: "LeetCode",
      difficulty: "Easy",
      category: "Linked Lists",
      completed: false,
      completedDate: null,
    },
    {
      id: 4,
      title: "Maximum Subarray",
      platform: "LeetCode",
      difficulty: "Medium",
      category: "Dynamic Programming",
      completed: true,
      completedDate: "2023-04-22",
    },
    {
      id: 5,
      title: "Binary Tree Level Order Traversal",
      platform: "LeetCode",
      difficulty: "Medium",
      category: "Trees",
      completed: false,
      completedDate: null,
    },
    {
      id: 6,
      title: "Word Break",
      platform: "LeetCode",
      difficulty: "Medium",
      category: "Dynamic Programming",
      completed: false,
      completedDate: null,
    },
    {
      id: 7,
      title: "Trapping Rain Water",
      platform: "LeetCode",
      difficulty: "Hard",
      category: "Arrays",
      completed: false,
      completedDate: null,
    },
  ]

  // Mock data for contests
  const contests = [
    {
      id: 1,
      title: "Weekly Contest 345",
      platform: "LeetCode",
      date: "2023-05-14",
      time: "09:30 AM",
      duration: "1 hour 30 minutes",
      registered: true,
    },
    {
      id: 2,
      title: "Biweekly Contest 102",
      platform: "LeetCode",
      date: "2023-05-27",
      time: "09:30 AM",
      duration: "1 hour 30 minutes",
      registered: false,
    },
    {
      id: 3,
      title: "Codeforces Round #874",
      platform: "Codeforces",
      date: "2023-05-19",
      time: "07:35 AM",
      duration: "2 hours",
      registered: true,
    },
  ]

  // Mock data for progress
  const progress = {
    leetcode: {
      total: 2341,
      solved: 156,
      easy: { total: 592, solved: 78 },
      medium: { total: 1215, solved: 65 },
      hard: { total: 534, solved: 13 },
    },
    codeforces: {
      rating: 1842,
      contests: 24,
      rank: "Expert",
    },
    codechef: {
      rating: 1756,
      contests: 18,
      rank: "4 Star",
    },
  }

  return (
    <div className="max-w-7xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold">DevCode</h1>
        <div className="flex gap-3">
          <Button variant="outline">
            <Filter className="h-5 w-5 mr-2" />
            Filter
          </Button>
          <Button className="button-primary">
            <PlusCircle className="h-5 w-5 mr-2" />
            Add Challenge
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-lg flex items-center">
              <Trophy className="h-5 w-5 mr-2 text-yellow-500" />
              LeetCode Progress
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm">Total Problems</span>
                  <span className="text-sm font-medium">
                    {progress.leetcode.solved} / {progress.leetcode.total}
                  </span>
                </div>
                <Progress value={(progress.leetcode.solved / progress.leetcode.total) * 100} className="h-2" />
              </div>

              <div className="grid grid-cols-3 gap-2">
                <div className="space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="text-xs">Easy</span>
                    <span className="text-xs">{progress.leetcode.easy.solved}</span>
                  </div>
                  <Progress
                    value={(progress.leetcode.easy.solved / progress.leetcode.easy.total) * 100}
                    className="h-1.5 bg-green-900"
                  >
                    <div className="h-full bg-green-500 rounded-full" />
                  </Progress>
                </div>
                <div className="space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="text-xs">Medium</span>
                    <span className="text-xs">{progress.leetcode.medium.solved}</span>
                  </div>
                  <Progress
                    value={(progress.leetcode.medium.solved / progress.leetcode.medium.total) * 100}
                    className="h-1.5 bg-yellow-900"
                  >
                    <div className="h-full bg-yellow-500 rounded-full" />
                  </Progress>
                </div>
                <div className="space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="text-xs">Hard</span>
                    <span className="text-xs">{progress.leetcode.hard.solved}</span>
                  </div>
                  <Progress
                    value={(progress.leetcode.hard.solved / progress.leetcode.hard.total) * 100}
                    className="h-1.5 bg-red-900"
                  >
                    <div className="h-full bg-red-500 rounded-full" />
                  </Progress>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-lg flex items-center">
              <Award className="h-5 w-5 mr-2 text-blue-500" />
              Codeforces Stats
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-4 mb-4">
              <div className="w-16 h-16 rounded-full bg-blue-500/20 flex items-center justify-center">
                <span className="text-xl font-bold">{progress.codeforces.rating}</span>
              </div>
              <div>
                <div className="text-sm text-muted">Current Rating</div>
                <div className="font-medium">{progress.codeforces.rank}</div>
                <div className="text-xs text-muted">{progress.codeforces.contests} contests participated</div>
              </div>
            </div>
            <Button variant="outline" size="sm" className="w-full" asChild>
              <a href="#" target="_blank" rel="noopener noreferrer">
                <ExternalLink className="h-4 w-4 mr-2" />
                View Codeforces Profile
              </a>
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-lg flex items-center">
              <Award className="h-5 w-5 mr-2 text-purple-500" />
              CodeChef Stats
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-4 mb-4">
              <div className="w-16 h-16 rounded-full bg-purple-500/20 flex items-center justify-center">
                <span className="text-xl font-bold">{progress.codechef.rating}</span>
              </div>
              <div>
                <div className="text-sm text-muted">Current Rating</div>
                <div className="font-medium">{progress.codechef.rank}</div>
                <div className="text-xs text-muted">{progress.codechef.contests} contests participated</div>
              </div>
            </div>
            <Button variant="outline" size="sm" className="w-full" asChild>
              <a href="#" target="_blank" rel="noopener noreferrer">
                <ExternalLink className="h-4 w-4 mr-2" />
                View CodeChef Profile
              </a>
            </Button>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="md:col-span-2">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-xl">Upcoming Contests</CardTitle>
                <Button variant="outline" size="sm">
                  <Calendar className="h-4 w-4 mr-2" />
                  View Calendar
                </Button>
              </div>
              <CardDescription>Stay updated with competitive programming contests</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {contests.map((contest) => (
                  <div key={contest.id} className="flex items-center justify-between p-3 bg-card rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-accent-purple/20 flex items-center justify-center">
                        <Code className="h-5 w-5 text-accent-purple" />
                      </div>
                      <div>
                        <div className="font-medium">{contest.title}</div>
                        <div className="text-xs text-muted">{contest.platform}</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="flex items-center text-sm">
                        <Calendar className="h-4 w-4 mr-1" />
                        {contest.date}
                      </div>
                      <div className="flex items-center text-xs text-muted">
                        <Clock className="h-3 w-3 mr-1" />
                        {contest.time} • {contest.duration}
                      </div>
                    </div>
                    <Button
                      variant={contest.registered ? "outline" : "default"}
                      size="sm"
                      className={contest.registered ? "border-green-500 text-green-500" : ""}
                    >
                      {contest.registered ? (
                        <>
                          <CheckCircle className="h-4 w-4 mr-2" />
                          Registered
                        </>
                      ) : (
                        "Register"
                      )}
                    </Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="text-xl">Study Plan</CardTitle>
            <CardDescription>Your personalized learning path</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="p-3 bg-card rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <div className="font-medium">Data Structures</div>
                  <Badge className="bg-green-500">In Progress</Badge>
                </div>
                <Progress value={65} className="h-1.5 mb-2" />
                <div className="text-xs text-muted">13/20 challenges completed</div>
              </div>

              <div className="p-3 bg-card rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <div className="font-medium">Algorithms</div>
                  <Badge className="bg-yellow-500">Just Started</Badge>
                </div>
                <Progress value={25} className="h-1.5 mb-2" />
                <div className="text-xs text-muted">5/20 challenges completed</div>
              </div>

              <div className="p-3 bg-card rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <div className="font-medium">Dynamic Programming</div>
                  <Badge className="bg-muted">Not Started</Badge>
                </div>
                <Progress value={0} className="h-1.5 mb-2" />
                <div className="text-xs text-muted">0/15 challenges completed</div>
              </div>

              <Button className="w-full">
                <BookOpen className="h-4 w-4 mr-2" />
                View Full Study Plan
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="text-xl">Coding Challenges</CardTitle>
            <div className="flex items-center gap-2">
              <div className="relative">
                <Search className="h-4 w-4 absolute left-2.5 top-2.5 text-muted" />
                <input
                  type="text"
                  placeholder="Search challenges..."
                  className="pl-9 h-9 bg-card border border-border rounded-lg w-[250px]"
                />
              </div>
              <select className="h-9 bg-card border border-border rounded-lg px-3">
                <option>All Platforms</option>
                <option>LeetCode</option>
                <option>Codeforces</option>
                <option>CodeChef</option>
                <option>HackerRank</option>
              </select>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="all">
            <TabsList className="grid grid-cols-4 w-[400px] mb-6">
              <TabsTrigger value="all">All</TabsTrigger>
              <TabsTrigger value="completed">Completed</TabsTrigger>
              <TabsTrigger value="todo">To Do</TabsTrigger>
              <TabsTrigger value="bookmarked">Bookmarked</TabsTrigger>
            </TabsList>

            <TabsContent value="all">
              <div className="rounded-md border">
                <div className="grid grid-cols-12 gap-4 p-4 font-medium text-sm border-b">
                  <div className="col-span-5">Challenge</div>
                  <div className="col-span-2">Platform</div>
                  <div className="col-span-2">Difficulty</div>
                  <div className="col-span-2">Category</div>
                  <div className="col-span-1">Status</div>
                </div>
                {challenges.map((challenge) => (
                  <div
                    key={challenge.id}
                    className="grid grid-cols-12 gap-4 p-4 border-b last:border-0 items-center text-sm"
                  >
                    <div className="col-span-5 font-medium">{challenge.title}</div>
                    <div className="col-span-2">{challenge.platform}</div>
                    <div className="col-span-2">
                      <Badge
                        className={
                          challenge.difficulty === "Easy"
                            ? "bg-green-500"
                            : challenge.difficulty === "Medium"
                              ? "bg-yellow-500"
                              : "bg-red-500"
                        }
                      >
                        {challenge.difficulty}
                      </Badge>
                    </div>
                    <div className="col-span-2">{challenge.category}</div>
                    <div className="col-span-1">
                      {challenge.completed ? (
                        <CheckCircle className="h-5 w-5 text-green-500" />
                      ) : (
                        <div className="h-5 w-5 rounded-full border-2 border-muted" />
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="completed">
              <div className="rounded-md border">
                <div className="grid grid-cols-12 gap-4 p-4 font-medium text-sm border-b">
                  <div className="col-span-5">Challenge</div>
                  <div className="col-span-2">Platform</div>
                  <div className="col-span-2">Difficulty</div>
                  <div className="col-span-2">Category</div>
                  <div className="col-span-1">Completed</div>
                </div>
                {challenges
                  .filter((c) => c.completed)
                  .map((challenge) => (
                    <div
                      key={challenge.id}
                      className="grid grid-cols-12 gap-4 p-4 border-b last:border-0 items-center text-sm"
                    >
                      <div className="col-span-5 font-medium">{challenge.title}</div>
                      <div className="col-span-2">{challenge.platform}</div>
                      <div className="col-span-2">
                        <Badge
                          className={
                            challenge.difficulty === "Easy"
                              ? "bg-green-500"
                              : challenge.difficulty === "Medium"
                                ? "bg-yellow-500"
                                : "bg-red-500"
                          }
                        >
                          {challenge.difficulty}
                        </Badge>
                      </div>
                      <div className="col-span-2">{challenge.category}</div>
                      <div className="col-span-1 text-xs text-muted">{challenge.completedDate}</div>
                    </div>
                  ))}
              </div>
            </TabsContent>

            <TabsContent value="todo">
              <div className="rounded-md border">
                <div className="grid grid-cols-12 gap-4 p-4 font-medium text-sm border-b">
                  <div className="col-span-5">Challenge</div>
                  <div className="col-span-2">Platform</div>
                  <div className="col-span-2">Difficulty</div>
                  <div className="col-span-2">Category</div>
                  <div className="col-span-1">Action</div>
                </div>
                {challenges
                  .filter((c) => !c.completed)
                  .map((challenge) => (
                    <div
                      key={challenge.id}
                      className="grid grid-cols-12 gap-4 p-4 border-b last:border-0 items-center text-sm"
                    >
                      <div className="col-span-5 font-medium">{challenge.title}</div>
                      <div className="col-span-2">{challenge.platform}</div>
                      <div className="col-span-2">
                        <Badge
                          className={
                            challenge.difficulty === "Easy"
                              ? "bg-green-500"
                              : challenge.difficulty === "Medium"
                                ? "bg-yellow-500"
                                : "bg-red-500"
                          }
                        >
                          {challenge.difficulty}
                        </Badge>
                      </div>
                      <div className="col-span-2">{challenge.category}</div>
                      <div className="col-span-1">
                        <Button size="sm" variant="outline">
                          Solve
                        </Button>
                      </div>
                    </div>
                  ))}
              </div>
            </TabsContent>

            <TabsContent value="bookmarked">
              <div className="text-center py-12">
                <h3 className="text-xl font-medium mb-2">No bookmarked challenges</h3>
                <p className="text-muted mb-6">Bookmark challenges to save them for later</p>
                <Button variant="outline">Browse Challenges</Button>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  )
}
