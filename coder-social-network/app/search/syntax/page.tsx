import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Breadcrumb } from "@/components/ui/breadcrumb"
import { Code, FileCode, Search, Tag, User, Calendar, Filter, ArrowUpDown, Bookmark, Star } from "lucide-react"

export default function SearchSyntaxPage() {
  return (
    <div className="container py-8 max-w-4xl mx-auto">
      <Breadcrumb />

      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Search Syntax Guide</h1>
          <p className="text-muted-foreground">Learn how to use DevBits' powerful search capabilities</p>
        </div>

        <Tabs defaultValue="basics" className="space-y-4">
          <TabsList className="w-full justify-start">
            <TabsTrigger value="basics" className="gap-2">
              <Search className="h-4 w-4" />
              <span>Basics</span>
            </TabsTrigger>
            <TabsTrigger value="filters" className="gap-2">
              <Filter className="h-4 w-4" />
              <span>Filters</span>
            </TabsTrigger>
            <TabsTrigger value="operators" className="gap-2">
              <Code className="h-4 w-4" />
              <span>Operators</span>
            </TabsTrigger>
            <TabsTrigger value="examples" className="gap-2">
              <FileCode className="h-4 w-4" />
              <span>Examples</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="basics" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Basic Search Syntax</CardTitle>
                <CardDescription>The fundamentals of searching on DevBits</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <p>
                    DevBits search works similar to other modern search engines, with some special features designed for
                    developers. Here are the basics:
                  </p>

                  <div className="space-y-2">
                    <h3 className="text-lg font-medium">Simple Keyword Search</h3>
                    <p className="text-sm text-muted-foreground">
                      Just type what you're looking for, and we'll find matches across bits, users, and content.
                    </p>
                    <div className="bg-muted p-3 rounded-md">
                      <code>react hooks tutorial</code>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-lg font-medium">Exact Phrase Matching</h3>
                    <p className="text-sm text-muted-foreground">Use quotes to search for an exact phrase.</p>
                    <div className="bg-muted p-3 rounded-md">
                      <code>"react performance optimization"</code>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-lg font-medium">Excluding Terms</h3>
                    <p className="text-sm text-muted-foreground">
                      Use the minus sign to exclude words from your search.
                    </p>
                    <div className="bg-muted p-3 rounded-md">
                      <code>javascript -jquery</code>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      This will find content about JavaScript but exclude anything mentioning jQuery.
                    </p>
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-lg font-medium">Required Terms</h3>
                    <p className="text-sm text-muted-foreground">
                      Use the plus sign to make a term required in results.
                    </p>
                    <div className="bg-muted p-3 rounded-md">
                      <code>css +tailwind</code>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      This will find content that must include "tailwind" and might include "css".
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="filters" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Search Filters</CardTitle>
                <CardDescription>Narrow down your search with specific filters</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div className="flex items-start gap-3">
                      <div className="bg-primary/10 p-2 rounded-md">
                        <User className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <h3 className="text-lg font-medium">User Filters</h3>
                        <div className="space-y-2 mt-2">
                          <div>
                            <code className="bg-muted px-2 py-1 rounded-md">author:username</code>
                            <p className="text-sm text-muted-foreground mt-1">Find bits by a specific author</p>
                          </div>
                          <div>
                            <code className="bg-muted px-2 py-1 rounded-md">followers:&gt;100</code>
                            <p className="text-sm text-muted-foreground mt-1">
                              Find users with more than 100 followers
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <div className="bg-primary/10 p-2 rounded-md">
                        <Tag className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <h3 className="text-lg font-medium">Content Filters</h3>
                        <div className="space-y-2 mt-2">
                          <div>
                            <code className="bg-muted px-2 py-1 rounded-md">tag:react</code>
                            <p className="text-sm text-muted-foreground mt-1">Find content with specific tags</p>
                          </div>
                          <div>
                            <code className="bg-muted px-2 py-1 rounded-md">category:course</code>
                            <p className="text-sm text-muted-foreground mt-1">Filter by content category</p>
                          </div>
                          <div>
                            <code className="bg-muted px-2 py-1 rounded-md">in:title</code>
                            <p className="text-sm text-muted-foreground mt-1">Search only in titles</p>
                          </div>
                          <div>
                            <code className="bg-muted px-2 py-1 rounded-md">in:code</code>
                            <p className="text-sm text-muted-foreground mt-1">Search only in code snippets</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-start gap-3">
                      <div className="bg-primary/10 p-2 rounded-md">
                        <Calendar className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <h3 className="text-lg font-medium">Date Filters</h3>
                        <div className="space-y-2 mt-2">
                          <div>
                            <code className="bg-muted px-2 py-1 rounded-md">created:&gt;2023-01-01</code>
                            <p className="text-sm text-muted-foreground mt-1">Content created after a specific date</p>
                          </div>
                          <div>
                            <code className="bg-muted px-2 py-1 rounded-md">created:&lt;7d</code>
                            <p className="text-sm text-muted-foreground mt-1">Content from the last week</p>
                          </div>
                          <div>
                            <code className="bg-muted px-2 py-1 rounded-md">updated:today</code>
                            <p className="text-sm text-muted-foreground mt-1">Content updated today</p>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <div className="bg-primary/10 p-2 rounded-md">
                        <ArrowUpDown className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <h3 className="text-lg font-medium">Sorting & Status</h3>
                        <div className="space-y-2 mt-2">
                          <div>
                            <code className="bg-muted px-2 py-1 rounded-md">sort:likes</code>
                            <p className="text-sm text-muted-foreground mt-1">Sort results by most likes</p>
                          </div>
                          <div>
                            <code className="bg-muted px-2 py-1 rounded-md">sort:recent</code>
                            <p className="text-sm text-muted-foreground mt-1">Sort by most recent</p>
                          </div>
                          <div>
                            <code className="bg-muted px-2 py-1 rounded-md">is:popular</code>
                            <p className="text-sm text-muted-foreground mt-1">Show only popular content</p>
                          </div>
                          <div>
                            <code className="bg-muted px-2 py-1 rounded-md">is:bookmarked</code>
                            <p className="text-sm text-muted-foreground mt-1">Show only content you've bookmarked</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="operators" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Search Operators</CardTitle>
                <CardDescription>Combine search terms with logical operators</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <div className="space-y-2">
                    <h3 className="text-lg font-medium">AND Operator</h3>
                    <p className="text-sm text-muted-foreground">
                      Use AND (or simply a space) to find results that include both terms.
                    </p>
                    <div className="bg-muted p-3 rounded-md">
                      <code>react AND typescript</code>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      This is the same as: <code>react typescript</code>
                    </p>
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-lg font-medium">OR Operator</h3>
                    <p className="text-sm text-muted-foreground">Use OR to find results that include either term.</p>
                    <div className="bg-muted p-3 rounded-md">
                      <code>javascript OR typescript</code>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-lg font-medium">NOT Operator</h3>
                    <p className="text-sm text-muted-foreground">
                      Use NOT (or -) to exclude results containing certain terms.
                    </p>
                    <div className="bg-muted p-3 rounded-md">
                      <code>frontend NOT jquery</code>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      This is the same as: <code>frontend -jquery</code>
                    </p>
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-lg font-medium">Grouping with Parentheses</h3>
                    <p className="text-sm text-muted-foreground">
                      Use parentheses to group operators and create more complex queries.
                    </p>
                    <div className="bg-muted p-3 rounded-md">
                      <code>(react OR vue) AND typescript</code>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      This will find content about TypeScript with either React or Vue.
                    </p>
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-lg font-medium">Range Operator</h3>
                    <p className="text-sm text-muted-foreground">Use .. to specify a range of values.</p>
                    <div className="bg-muted p-3 rounded-md">
                      <code>created:2023-01-01..2023-12-31</code>
                    </div>
                    <p className="text-xs text-muted-foreground">This will find content created during 2023.</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="examples" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Example Searches</CardTitle>
                <CardDescription>Real-world examples to help you master search</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <div className="border rounded-md p-4">
                    <div className="flex items-start gap-3">
                      <div className="bg-primary/10 p-2 rounded-md">
                        <Code className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <h3 className="text-lg font-medium">Finding Specific Code Solutions</h3>
                        <div className="bg-muted p-3 rounded-md mt-2">
                          <code>tag:react in:code "useEffect cleanup"</code>
                        </div>
                        <p className="text-sm text-muted-foreground mt-2">
                          This search finds code snippets about useEffect cleanup in React components.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="border rounded-md p-4">
                    <div className="flex items-start gap-3">
                      <div className="bg-primary/10 p-2 rounded-md">
                        <User className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <h3 className="text-lg font-medium">Finding Expert Users</h3>
                        <div className="bg-muted p-3 rounded-md mt-2">
                          <code>tag:typescript followers:&gt;500 sort:bits</code>
                        </div>
                        <p className="text-sm text-muted-foreground mt-2">
                          This search finds popular users who post about TypeScript, sorted by their number of bits.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="border rounded-md p-4">
                    <div className="flex items-start gap-3">
                      <div className="bg-primary/10 p-2 rounded-md">
                        <Star className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <h3 className="text-lg font-medium">Finding Popular Recent Content</h3>
                        <div className="bg-muted p-3 rounded-md mt-2">
                          <code>category:project created:&lt;30d sort:likes</code>
                        </div>
                        <p className="text-sm text-muted-foreground mt-2">
                          This search finds the most-liked projects from the past month.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="border rounded-md p-4">
                    <div className="flex items-start gap-3">
                      <div className="bg-primary/10 p-2 rounded-md">
                        <Bookmark className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <h3 className="text-lg font-medium">Finding Your Saved Content</h3>
                        <div className="bg-muted p-3 rounded-md mt-2">
                          <code>is:bookmarked tag:algorithm</code>
                        </div>
                        <p className="text-sm text-muted-foreground mt-2">
                          This search finds algorithm-related content you've bookmarked.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="border rounded-md p-4">
                    <div className="flex items-start gap-3">
                      <div className="bg-primary/10 p-2 rounded-md">
                        <FileCode className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <h3 className="text-lg font-medium">Complex Technical Search</h3>
                        <div className="bg-muted p-3 rounded-md mt-2">
                          <code>
                            (nextjs OR "next.js") AND (api OR "server components") -"pages router"
                            created:&gt;2023-06-01
                          </code>
                        </div>
                        <p className="text-sm text-muted-foreground mt-2">
                          This search finds recent content about Next.js APIs or server components, excluding content
                          about the Pages Router.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
