import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Breadcrumb } from "@/components/ui/breadcrumb"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Lightbulb, Zap, Keyboard, Clock } from "lucide-react"

export default function AdvancedSearchTipsPage() {
  return (
    <div className="container py-8 max-w-4xl mx-auto">
      <Breadcrumb />

      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Advanced Search Tips</h1>
          <p className="text-muted-foreground">Master DevBits search with these advanced techniques</p>
        </div>

        <Tabs defaultValue="tips" className="space-y-4">
          <TabsList className="w-full justify-start">
            <TabsTrigger value="tips" className="gap-2">
              <Lightbulb className="h-4 w-4" />
              <span>Pro Tips</span>
            </TabsTrigger>
            <TabsTrigger value="shortcuts" className="gap-2">
              <Keyboard className="h-4 w-4" />
              <span>Keyboard Shortcuts</span>
            </TabsTrigger>
            <TabsTrigger value="saved" className="gap-2">
              <Clock className="h-4 w-4" />
              <span>Saved Searches</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="tips" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Zap className="h-5 w-5 text-amber-500" />
                  <span>Power User Search Techniques</span>
                </CardTitle>
                <CardDescription>Advanced techniques to find exactly what you need</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div className="border rounded-md p-4">
                      <h3 className="text-lg font-medium mb-2">Combine Multiple Filters</h3>
                      <p className="text-sm text-muted-foreground">
                        Stack multiple filters to narrow down results with precision:
                      </p>
                      <div className="bg-muted p-3 rounded-md mt-2">
                        <code>tag:react author:alexj created:&gt;2023-01-01 sort:likes</code>
                      </div>
                      <p className="text-xs text-muted-foreground mt-2">
                        This finds React-related bits by alexj created since 2023, sorted by most likes.
                      </p>
                    </div>

                    <div className="border rounded-md p-4">
                      <h3 className="text-lg font-medium mb-2">Use Wildcards</h3>
                      <p className="text-sm text-muted-foreground">Use * as a wildcard to match partial terms:</p>
                      <div className="bg-muted p-3 rounded-md mt-2">
                        <code>react* component*</code>
                      </div>
                      <p className="text-xs text-muted-foreground mt-2">
                        This matches terms like "react", "reactive", "component", "components", etc.
                      </p>
                    </div>

                    <div className="border rounded-md p-4">
                      <h3 className="text-lg font-medium mb-2">Search by Language</h3>
                      <p className="text-sm text-muted-foreground">Find code in specific programming languages:</p>
                      <div className="bg-muted p-3 rounded-md mt-2">
                        <code>language:typescript interface</code>
                      </div>
                      <p className="text-xs text-muted-foreground mt-2">
                        This finds TypeScript code containing "interface".
                      </p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="border rounded-md p-4">
                      <h3 className="text-lg font-medium mb-2">Find Similar Content</h3>
                      <p className="text-sm text-muted-foreground">
                        Use the related: operator to find similar content:
                      </p>
                      <div className="bg-muted p-3 rounded-md mt-2">
                        <code>related:bit:12345</code>
                      </div>
                      <p className="text-xs text-muted-foreground mt-2">This finds content similar to bit #12345.</p>
                    </div>

                    <div className="border rounded-md p-4">
                      <h3 className="text-lg font-medium mb-2">Search by Complexity</h3>
                      <p className="text-sm text-muted-foreground">Filter content by complexity level:</p>
                      <div className="bg-muted p-3 rounded-md mt-2">
                        <code>level:advanced react hooks</code>
                      </div>
                      <p className="text-xs text-muted-foreground mt-2">
                        This finds advanced-level content about React hooks.
                      </p>
                    </div>

                    <div className="border rounded-md p-4">
                      <h3 className="text-lg font-medium mb-2">Find Trending Topics</h3>
                      <p className="text-sm text-muted-foreground">Discover what's trending in specific areas:</p>
                      <div className="bg-muted p-3 rounded-md mt-2">
                        <code>is:trending category:project</code>
                      </div>
                      <p className="text-xs text-muted-foreground mt-2">This finds trending projects on DevBits.</p>
                    </div>
                  </div>
                </div>

                <div className="border rounded-md p-4">
                  <h3 className="text-lg font-medium mb-2">Natural Language Search</h3>
                  <p className="text-sm text-muted-foreground">
                    You can also use natural language queries for more intuitive searching:
                  </p>
                  <div className="bg-muted p-3 rounded-md mt-2">
                    <code>how to optimize react performance</code>
                  </div>
                  <p className="text-xs text-muted-foreground mt-2">
                    Our search engine understands natural language and will find relevant content.
                  </p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="shortcuts" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Keyboard className="h-5 w-5 text-blue-500" />
                  <span>Keyboard Shortcuts</span>
                </CardTitle>
                <CardDescription>Speed up your search workflow with these shortcuts</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div className="border rounded-md p-4">
                      <h3 className="text-lg font-medium mb-2">Global Search</h3>
                      <div className="space-y-3">
                        <div className="flex justify-between items-center">
                          <span className="text-sm">Open search</span>
                          <div className="flex items-center gap-1">
                            <kbd className="px-2 py-1 rounded bg-muted text-xs">⌘</kbd>
                            <kbd className="px-2 py-1 rounded bg-muted text-xs">K</kbd>
                          </div>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-sm">Clear search</span>
                          <div className="flex items-center gap-1">
                            <kbd className="px-2 py-1 rounded bg-muted text-xs">Esc</kbd>
                          </div>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-sm">Focus search results</span>
                          <div className="flex items-center gap-1">
                            <kbd className="px-2 py-1 rounded bg-muted text-xs">↓</kbd>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="border rounded-md p-4">
                      <h3 className="text-lg font-medium mb-2">Search Results Navigation</h3>
                      <div className="space-y-3">
                        <div className="flex justify-between items-center">
                          <span className="text-sm">Next result</span>
                          <div className="flex items-center gap-1">
                            <kbd className="px-2 py-1 rounded bg-muted text-xs">↓</kbd>
                          </div>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-sm">Previous result</span>
                          <div className="flex items-center gap-1">
                            <kbd className="px-2 py-1 rounded bg-muted text-xs">↑</kbd>
                          </div>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-sm">Open result</span>
                          <div className="flex items-center gap-1">
                            <kbd className="px-2 py-1 rounded bg-muted text-xs">Enter</kbd>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="border rounded-md p-4">
                      <h3 className="text-lg font-medium mb-2">Filter Shortcuts</h3>
                      <div className="space-y-3">
                        <div className="flex justify-between items-center">
                          <span className="text-sm">Filter by author</span>
                          <div className="flex items-center gap-1">
                            <kbd className="px-2 py-1 rounded bg-muted text-xs">@</kbd>
                            <span className="text-xs text-muted-foreground">then type username</span>
                          </div>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-sm">Filter by tag</span>
                          <div className="flex items-center gap-1">
                            <kbd className="px-2 py-1 rounded bg-muted text-xs">#</kbd>
                            <span className="text-xs text-muted-foreground">then type tag</span>
                          </div>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-sm">Filter by date</span>
                          <div className="flex items-center gap-1">
                            <kbd className="px-2 py-1 rounded bg-muted text-xs">!</kbd>
                            <span className="text-xs text-muted-foreground">then type date</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="border rounded-md p-4">
                      <h3 className="text-lg font-medium mb-2">Advanced Shortcuts</h3>
                      <div className="space-y-3">
                        <div className="flex justify-between items-center">
                          <span className="text-sm">Save current search</span>
                          <div className="flex items-center gap-1">
                            <kbd className="px-2 py-1 rounded bg-muted text-xs">⌘</kbd>
                            <kbd className="px-2 py-1 rounded bg-muted text-xs">S</kbd>
                          </div>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-sm">Copy search URL</span>
                          <div className="flex items-center gap-1">
                            <kbd className="px-2 py-1 rounded bg-muted text-xs">⌘</kbd>
                            <kbd className="px-2 py-1 rounded bg-muted text-xs">⇧</kbd>
                            <kbd className="px-2 py-1 rounded bg-muted text-xs">C</kbd>
                          </div>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-sm">Toggle filters panel</span>
                          <div className="flex items-center gap-1">
                            <kbd className="px-2 py-1 rounded bg-muted text-xs">⌘</kbd>
                            <kbd className="px-2 py-1 rounded bg-muted text-xs">F</kbd>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="saved" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="h-5 w-5 text-green-500" />
                  <span>Saved Searches</span>
                </CardTitle>
                <CardDescription>Save and manage your frequent searches</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <p>
                    DevBits allows you to save your complex searches for quick access later. This is especially useful
                    for searches you perform regularly.
                  </p>

                  <div className="border rounded-md p-4">
                    <h3 className="text-lg font-medium mb-2">How to Save a Search</h3>
                    <ol className="space-y-2 ml-5 list-decimal">
                      <li className="text-sm">Perform your search with all desired filters and parameters</li>
                      <li className="text-sm">Click the bookmark icon next to the search bar</li>
                      <li className="text-sm">Give your saved search a name</li>
                      <li className="text-sm">Optionally, add a description to remember what this search is for</li>
                      <li className="text-sm">Click "Save"</li>
                    </ol>
                    <p className="text-xs text-muted-foreground mt-2">
                      You can also use the keyboard shortcut{" "}
                      <kbd className="px-1 py-0.5 rounded bg-muted text-xs">⌘</kbd> +{" "}
                      <kbd className="px-1 py-0.5 rounded bg-muted text-xs">S</kbd> to save your current search.
                    </p>
                  </div>

                  <div className="border rounded-md p-4">
                    <h3 className="text-lg font-medium mb-2">Accessing Saved Searches</h3>
                    <p className="text-sm text-muted-foreground">
                      Your saved searches are available in several places:
                    </p>
                    <ul className="space-y-2 ml-5 list-disc mt-2">
                      <li className="text-sm">In the search dropdown menu (click the search icon)</li>
                      <li className="text-sm">In the "Saved" tab of the advanced search dialog</li>
                      <li className="text-sm">On your profile page under "Saved Searches"</li>
                    </ul>
                  </div>

                  <div className="border rounded-md p-4">
                    <h3 className="text-lg font-medium mb-2">Search Alerts</h3>
                    <p className="text-sm text-muted-foreground">
                      You can set up alerts for your saved searches to be notified when new content matches your
                      criteria:
                    </p>
                    <ol className="space-y-2 ml-5 list-decimal mt-2">
                      <li className="text-sm">Go to your saved searches</li>
                      <li className="text-sm">Click the bell icon next to a saved search</li>
                      <li className="text-sm">Choose your alert frequency (real-time, daily, or weekly)</li>
                      <li className="text-sm">Select your preferred notification method (in-app, email, or both)</li>
                    </ol>
                    <p className="text-xs text-muted-foreground mt-2">
                      This is great for staying updated on topics you're interested in without having to manually
                      search.
                    </p>
                  </div>

                  <div className="border rounded-md p-4">
                    <h3 className="text-lg font-medium mb-2">Example Use Cases</h3>
                    <div className="space-y-3">
                      <div>
                        <p className="text-sm font-medium">Track discussions in your expertise area:</p>
                        <div className="bg-muted p-2 rounded-md mt-1">
                          <code>tag:react tag:performance is:question</code>
                        </div>
                      </div>
                      <div>
                        <p className="text-sm font-medium">Monitor content from your favorite authors:</p>
                        <div className="bg-muted p-2 rounded-md mt-1">
                          <code>author:alexj OR author:sarahc sort:recent</code>
                        </div>
                      </div>
                      <div>
                        <p className="text-sm font-medium">Stay updated on trending topics:</p>
                        <div className="bg-muted p-2 rounded-md mt-1">
                          <code>is:trending category:tutorial created:&gt;1w</code>
                        </div>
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
