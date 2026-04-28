import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { componentLibrary } from "@/mock-data/components"
import Link from "next/link"

export default function ComponentsPage() {
  return (
    <div className="container py-6 space-y-8">
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold tracking-tight">Component Library</h1>
            <p className="text-muted-foreground mt-2">
              Browse and use our pre-built components to create your community
            </p>
          </div>
        </div>
      </section>

      <Tabs defaultValue="all" className="w-full">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="all">All</TabsTrigger>
          <TabsTrigger value="communication">Communication</TabsTrigger>
          <TabsTrigger value="coding">Coding</TabsTrigger>
          <TabsTrigger value="organization">Organization</TabsTrigger>
          <TabsTrigger value="gamification">Gamification</TabsTrigger>
        </TabsList>
        <TabsContent value="all" className="mt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {componentLibrary.map((component) => (
              <Card key={component.id} className="overflow-hidden">
                <CardHeader className="pb-2">
                  <div className="flex justify-between items-start">
                    <CardTitle className="text-xl">{component.name}</CardTitle>
                    <div className="h-8 w-8 rounded-md bg-primary/10 flex items-center justify-center">
                      <component.icon className="h-4 w-4 text-primary" />
                    </div>
                  </div>
                  <CardDescription>{component.description}</CardDescription>
                </CardHeader>
                <CardContent className="pb-2">
                  <div className="aspect-video rounded-md bg-muted flex items-center justify-center">
                    <component.icon className="h-12 w-12 text-muted-foreground/50" />
                  </div>
                </CardContent>
                <CardFooter className="flex gap-2">
                  <Button asChild variant="outline" size="sm" className="flex-1">
                    <Link href={`/components/${component.id}/preview`}>Preview</Link>
                  </Button>
                  <Button asChild size="sm" className="flex-1">
                    <Link href={`/components/${component.id}`}>Use Component</Link>
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </TabsContent>
        <TabsContent value="communication" className="mt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {componentLibrary
              .filter((component) => component.category === "communication")
              .map((component) => (
                <Card key={component.id} className="overflow-hidden">
                  <CardHeader className="pb-2">
                    <div className="flex justify-between items-start">
                      <CardTitle className="text-xl">{component.name}</CardTitle>
                      <div className="h-8 w-8 rounded-md bg-primary/10 flex items-center justify-center">
                        <component.icon className="h-4 w-4 text-primary" />
                      </div>
                    </div>
                    <CardDescription>{component.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="pb-2">
                    <div className="aspect-video rounded-md bg-muted flex items-center justify-center">
                      <component.icon className="h-12 w-12 text-muted-foreground/50" />
                    </div>
                  </CardContent>
                  <CardFooter className="flex gap-2">
                    <Button asChild variant="outline" size="sm" className="flex-1">
                      <Link href={`/components/${component.id}/preview`}>Preview</Link>
                    </Button>
                    <Button asChild size="sm" className="flex-1">
                      <Link href={`/components/${component.id}`}>Use Component</Link>
                    </Button>
                  </CardFooter>
                </Card>
              ))}
          </div>
        </TabsContent>
        {/* Similar TabsContent for other categories */}
      </Tabs>

      <section className="mt-12 bg-muted rounded-lg p-8">
        <div className="max-w-3xl mx-auto text-center space-y-4">
          <h2 className="text-3xl font-bold">Custom Component Injection</h2>
          <p className="text-muted-foreground">
            Want to create your own components? You can inject your own React code directly into your community.
          </p>
          <div className="flex justify-center gap-4 mt-6">
            <Button asChild>
              <Link href="/components/custom">Create Custom Component</Link>
            </Button>
            <Button variant="outline" asChild>
              <Link href="/docs/custom-components">Read Documentation</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
