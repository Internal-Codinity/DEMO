"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Heart, MessageSquare, Share2, Bookmark, MoreHorizontal, Search, Filter } from "lucide-react"

export function ProfileBitsList() {
  const [filter, setFilter] = useState("all")

  const bits = [
    {
      id: 1,
      title: "Optimizing React Performance with useMemo",
      content: "Here's a quick tip on when and how to use useMemo to optimize your React components...",
      code: `function ExpensiveComponent({ data, threshold }) {
  const filteredData = useMemo(() => {
    console.log('Computing filtered data...');
    return data.filter(item => item.value > threshold);
  }, [data, threshold]);

  return (
    <div>
      {filteredData.map(item => (
        <div key={item.id}>{item.value}</div>
      ))}
    </div>
  );
}`,
      language: "javascript",
      tags: ["React", "Performance", "Hooks"],
      likes: 124,
      comments: 18,
      shares: 7,
      bookmarks: 32,
      date: "2 days ago",
    },
    {
      id: 2,
      title: "TypeScript Utility Types You Should Know",
      content: "These built-in utility types will make your TypeScript code more concise and powerful...",
      code: `// Partial - Makes all properties optional
type User = {
  id: number;
  name: string;
  email: string;
};

// All properties are optional now
const partialUser: Partial<User> = {
  name: "Alex"
};

// Pick - Select specific properties
type UserContact = Pick<User, "name" | "email">;

// Omit - Remove specific properties
type UserWithoutId = Omit<User, "id">;`,
      language: "typescript",
      tags: ["TypeScript", "Tips"],
      likes: 87,
      comments: 12,
      shares: 5,
      bookmarks: 24,
      date: "1 week ago",
    },
    {
      id: 3,
      title: "Solved: LeetCode #121 - Best Time to Buy and Sell Stock",
      content: "Here's my solution to the 'Best Time to Buy and Sell Stock' problem with O(n) time complexity...",
      code: `function maxProfit(prices: number[]): number {
  let maxProfit = 0;
  let minPrice = Infinity;
  
  for (let i = 0; i < prices.length; i++) {
    if (prices[i] < minPrice) {
      minPrice = prices[i];
    } else if (prices[i] - minPrice > maxProfit) {
      maxProfit = prices[i] - minPrice;
    }
  }
  
  return maxProfit;
}`,
      language: "typescript",
      tags: ["LeetCode", "Algorithms", "Dynamic Programming"],
      likes: 56,
      comments: 8,
      shares: 3,
      bookmarks: 19,
      date: "2 weeks ago",
    },
  ]

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row gap-4 justify-between">
        <div className="flex gap-2">
          <Tabs defaultValue="all" className="w-full" onValueChange={setFilter}>
            <TabsList>
              <TabsTrigger value="all">All Bits</TabsTrigger>
              <TabsTrigger value="popular">Popular</TabsTrigger>
              <TabsTrigger value="recent">Recent</TabsTrigger>
            </TabsList>
          </Tabs>
        </div>
        <div className="flex gap-2">
          <div className="relative w-full sm:w-auto">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input placeholder="Search bits..." className="pl-9 w-full" />
          </div>
          <Button variant="outline" size="icon">
            <Filter className="h-4 w-4" />
          </Button>
          <Select defaultValue="newest">
            <SelectTrigger className="w-[130px]">
              <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="newest">Newest</SelectItem>
              <SelectItem value="oldest">Oldest</SelectItem>
              <SelectItem value="popular">Most Popular</SelectItem>
              <SelectItem value="comments">Most Comments</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <TabsContent value="all" className="space-y-4 mt-0">
        {bits.map((bit) => (
          <Card key={bit.id}>
            <CardContent className="p-6">
              <div className="space-y-4">
                <div>
                  <h3 className="text-xl font-bold">{bit.title}</h3>
                  <p className="text-sm text-muted-foreground mt-1">{bit.date}</p>
                </div>

                <p>{bit.content}</p>

                <div className="bg-muted rounded-md p-4 overflow-x-auto">
                  <pre className="text-sm">
                    <code>{bit.code}</code>
                  </pre>
                </div>

                <div className="flex flex-wrap gap-2">
                  {bit.tags.map((tag) => (
                    <Badge key={tag} variant="secondary">
                      {tag}
                    </Badge>
                  ))}
                </div>

                <div className="flex justify-between items-center pt-2">
                  <div className="flex gap-4">
                    <Button variant="ghost" size="sm" className="gap-1">
                      <Heart className="h-4 w-4" />
                      <span>{bit.likes}</span>
                    </Button>
                    <Button variant="ghost" size="sm" className="gap-1">
                      <MessageSquare className="h-4 w-4" />
                      <span>{bit.comments}</span>
                    </Button>
                    <Button variant="ghost" size="sm" className="gap-1">
                      <Share2 className="h-4 w-4" />
                      <span>{bit.shares}</span>
                    </Button>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="ghost" size="sm" className="gap-1">
                      <Bookmark className="h-4 w-4" />
                      <span>{bit.bookmarks}</span>
                    </Button>
                    <Button variant="ghost" size="icon" className="h-8 w-8">
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </TabsContent>

      <TabsContent value="popular" className="space-y-4 mt-0">
        {bits
          .sort((a, b) => b.likes - a.likes)
          .map((bit) => (
            <Card key={bit.id}>
              <CardContent className="p-6">
                <div className="space-y-4">
                  <div>
                    <h3 className="text-xl font-bold">{bit.title}</h3>
                    <p className="text-sm text-muted-foreground mt-1">{bit.date}</p>
                  </div>

                  <p>{bit.content}</p>

                  <div className="bg-muted rounded-md p-4 overflow-x-auto">
                    <pre className="text-sm">
                      <code>{bit.code}</code>
                    </pre>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {bit.tags.map((tag) => (
                      <Badge key={tag} variant="secondary">
                        {tag}
                      </Badge>
                    ))}
                  </div>

                  <div className="flex justify-between items-center pt-2">
                    <div className="flex gap-4">
                      <Button variant="ghost" size="sm" className="gap-1">
                        <Heart className="h-4 w-4 text-red-500" />
                        <span>{bit.likes}</span>
                      </Button>
                      <Button variant="ghost" size="sm" className="gap-1">
                        <MessageSquare className="h-4 w-4" />
                        <span>{bit.comments}</span>
                      </Button>
                      <Button variant="ghost" size="sm" className="gap-1">
                        <Share2 className="h-4 w-4" />
                        <span>{bit.shares}</span>
                      </Button>
                    </div>
                    <div className="flex gap-2">
                      <Button variant="ghost" size="sm" className="gap-1">
                        <Bookmark className="h-4 w-4" />
                        <span>{bit.bookmarks}</span>
                      </Button>
                      <Button variant="ghost" size="icon" className="h-8 w-8">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
      </TabsContent>

      <TabsContent value="recent" className="space-y-4 mt-0">
        {bits
          .sort((a, b) => {
            const dateA = new Date(a.date)
            const dateB = new Date(b.date)
            return dateB.getTime() - dateA.getTime()
          })
          .map((bit) => (
            <Card key={bit.id}>
              <CardContent className="p-6">
                <div className="space-y-4">
                  <div>
                    <h3 className="text-xl font-bold">{bit.title}</h3>
                    <p className="text-sm text-muted-foreground mt-1">{bit.date}</p>
                  </div>

                  <p>{bit.content}</p>

                  <div className="bg-muted rounded-md p-4 overflow-x-auto">
                    <pre className="text-sm">
                      <code>{bit.code}</code>
                    </pre>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {bit.tags.map((tag) => (
                      <Badge key={tag} variant="secondary">
                        {tag}
                      </Badge>
                    ))}
                  </div>

                  <div className="flex justify-between items-center pt-2">
                    <div className="flex gap-4">
                      <Button variant="ghost" size="sm" className="gap-1">
                        <Heart className="h-4 w-4" />
                        <span>{bit.likes}</span>
                      </Button>
                      <Button variant="ghost" size="sm" className="gap-1">
                        <MessageSquare className="h-4 w-4" />
                        <span>{bit.comments}</span>
                      </Button>
                      <Button variant="ghost" size="sm" className="gap-1">
                        <Share2 className="h-4 w-4" />
                        <span>{bit.shares}</span>
                      </Button>
                    </div>
                    <div className="flex gap-2">
                      <Button variant="ghost" size="sm" className="gap-1">
                        <Bookmark className="h-4 w-4" />
                        <span>{bit.bookmarks}</span>
                      </Button>
                      <Button variant="ghost" size="icon" className="h-8 w-8">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
      </TabsContent>
    </div>
  )
}
