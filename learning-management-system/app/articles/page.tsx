import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Search, Filter, Clock, BookOpen } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

export default function ArticlesPage() {
  return (
    <div className="container py-6 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">Articles</h1>
        <div className="flex gap-2">
          <div className="relative">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input type="search" placeholder="Search articles..." className="pl-8 w-[250px]" />
          </div>
          <Button variant="outline" size="icon">
            <Filter className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <Tabs defaultValue="all">
        <TabsList className="grid w-full max-w-md grid-cols-3">
          <TabsTrigger value="all">All Articles</TabsTrigger>
          <TabsTrigger value="bookmarked">Bookmarked</TabsTrigger>
          <TabsTrigger value="read">Read</TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="space-y-6 pt-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card className="overflow-hidden">
              <div className="relative h-40 w-full">
                <Image
                  src="/placeholder.svg?height=160&width=320"
                  alt="SQL Joins Deep Dive"
                  fill
                  className="object-cover"
                />
              </div>
              <CardHeader className="pb-2">
                <CardTitle>SQL Joins Deep Dive</CardTitle>
                <CardDescription>Database Design Fundamentals</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex justify-between text-sm text-muted-foreground mb-4">
                  <div className="flex items-center">
                    <Clock className="h-4 w-4 mr-1" />
                    20 min read
                  </div>
                  <div className="flex items-center">
                    <BookOpen className="h-4 w-4 mr-1" />
                    Intermediate
                  </div>
                </div>
                <p className="text-sm line-clamp-2 mb-4">
                  Learn how to effectively use SQL joins to combine data from multiple tables and create powerful
                  queries.
                </p>
                <Button asChild className="w-full">
                  <Link href="/articles/sql-joins">Read Article</Link>
                </Button>
              </CardContent>
            </Card>

            <Card className="overflow-hidden">
              <div className="relative h-40 w-full">
                <Image
                  src="/placeholder.svg?height=160&width=320"
                  alt="Async JavaScript Patterns"
                  fill
                  className="object-cover"
                />
              </div>
              <CardHeader className="pb-2">
                <CardTitle>Async JavaScript Patterns</CardTitle>
                <CardDescription>Advanced JavaScript</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex justify-between text-sm text-muted-foreground mb-4">
                  <div className="flex items-center">
                    <Clock className="h-4 w-4 mr-1" />
                    25 min read
                  </div>
                  <div className="flex items-center">
                    <BookOpen className="h-4 w-4 mr-1" />
                    Advanced
                  </div>
                </div>
                <p className="text-sm line-clamp-2 mb-4">
                  Explore advanced patterns for handling asynchronous operations in JavaScript, from callbacks to
                  async/await.
                </p>
                <Button asChild className="w-full">
                  <Link href="/articles/async-patterns">Read Article</Link>
                </Button>
              </CardContent>
            </Card>

            <Card className="overflow-hidden">
              <div className="relative h-40 w-full">
                <Image
                  src="/placeholder.svg?height=160&width=320"
                  alt="UI Design Principles"
                  fill
                  className="object-cover"
                />
              </div>
              <CardHeader className="pb-2">
                <CardTitle>UI Design Principles</CardTitle>
                <CardDescription>UI/UX Principles</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex justify-between text-sm text-muted-foreground mb-4">
                  <div className="flex items-center">
                    <Clock className="h-4 w-4 mr-1" />
                    15 min read
                  </div>
                  <div className="flex items-center">
                    <BookOpen className="h-4 w-4 mr-1" />
                    Beginner
                  </div>
                </div>
                <p className="text-sm line-clamp-2 mb-4">
                  Learn the core principles of effective UI design that will help you create intuitive and beautiful
                  interfaces.
                </p>
                <Button asChild className="w-full">
                  <Link href="/articles/ui-principles">Read Article</Link>
                </Button>
              </CardContent>
            </Card>

            <Card className="overflow-hidden">
              <div className="relative h-40 w-full">
                <Image
                  src="/placeholder.svg?height=160&width=320"
                  alt="Database Indexing Strategies"
                  fill
                  className="object-cover"
                />
              </div>
              <CardHeader className="pb-2">
                <CardTitle>Database Indexing Strategies</CardTitle>
                <CardDescription>Database Design Fundamentals</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex justify-between text-sm text-muted-foreground mb-4">
                  <div className="flex items-center">
                    <Clock className="h-4 w-4 mr-1" />
                    30 min read
                  </div>
                  <div className="flex items-center">
                    <BookOpen className="h-4 w-4 mr-1" />
                    Advanced
                  </div>
                </div>
                <p className="text-sm line-clamp-2 mb-4">
                  Discover how to optimize database performance with effective indexing strategies and best practices.
                </p>
                <Button asChild className="w-full">
                  <Link href="/articles/database-indexing">Read Article</Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="bookmarked" className="pt-4">
          <Card>
            <CardContent className="p-6">
              <div className="text-center py-12 text-muted-foreground">You haven't bookmarked any articles yet.</div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="read" className="pt-4">
          <Card>
            <CardContent className="p-6">
              <div className="text-center py-12 text-muted-foreground">You haven't read any articles yet.</div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
