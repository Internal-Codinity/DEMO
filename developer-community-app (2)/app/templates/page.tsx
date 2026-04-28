import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { templateLibrary } from "@/mock-data/templates"
import Link from "next/link"

export default function TemplatesPage() {
  return (
    <div className="container py-6 space-y-8">
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold tracking-tight">Community Templates</h1>
            <p className="text-muted-foreground mt-2">Start with a pre-built template and customize it to your needs</p>
          </div>
        </div>
      </section>

      <Tabs defaultValue="all" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="all">All Templates</TabsTrigger>
          <TabsTrigger value="chat">Chat-based</TabsTrigger>
          <TabsTrigger value="project">Project-based</TabsTrigger>
          <TabsTrigger value="learning">Learning-based</TabsTrigger>
        </TabsList>
        <TabsContent value="all" className="mt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {templateLibrary.map((template) => (
              <Card key={template.id} className="overflow-hidden">
                <div className="h-48 bg-gradient-to-r from-primary/20 to-primary/10 relative">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <template.icon className="h-24 w-24 text-primary/40" />
                  </div>
                </div>
                <CardHeader className="pb-2">
                  <div className="flex justify-between items-start">
                    <CardTitle className="text-xl">{template.name}</CardTitle>
                  </div>
                  <CardDescription>{template.description}</CardDescription>
                </CardHeader>
                <CardContent className="pb-2">
                  <div className="flex flex-col gap-2">
                    <div className="text-sm font-medium">Includes:</div>
                    <ul className="text-sm text-muted-foreground space-y-1">
                      {template.features.map((feature, index) => (
                        <li key={index} className="flex items-center gap-2">
                          <div className="h-1.5 w-1.5 rounded-full bg-primary"></div>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                </CardContent>
                <CardFooter className="flex gap-2">
                  <Button asChild variant="outline" size="sm" className="flex-1">
                    <Link href={`/templates/${template.id}/preview`}>Preview</Link>
                  </Button>
                  <Button asChild size="sm" className="flex-1">
                    <Link href={`/templates/${template.id}`}>Use Template</Link>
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
          <h2 className="text-3xl font-bold">Create Your Own Template</h2>
          <p className="text-muted-foreground">
            Build a custom template from scratch or modify an existing one to perfectly fit your community needs.
          </p>
          <div className="flex justify-center gap-4 mt-6">
            <Button asChild>
              <Link href="/templates/create">Create Template</Link>
            </Button>
            <Button variant="outline" asChild>
              <Link href="/docs/custom-templates">Read Documentation</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
