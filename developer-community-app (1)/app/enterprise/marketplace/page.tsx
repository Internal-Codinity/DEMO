import type { Metadata } from "next"
import { EnterpriseSidebar } from "@/components/enterprise/enterprise-sidebar"
import { SidebarProvider } from "@/components/ui/sidebar"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { ShoppingCart, Users, Star, Search } from "lucide-react"
import { Input } from "@/components/ui/input"
import { marketplaceData } from "@/data/enterprise/marketplace-data"

export const metadata: Metadata = {
  title: "Enterprise Marketplace",
  description: "Buy and sell developer services and products",
}

export default function MarketplacePage() {
  return (
    <SidebarProvider defaultOpen={true}>
      <div className="flex min-h-screen">
        <EnterpriseSidebar />
        <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-3xl font-bold tracking-tight">Enterprise Marketplace</h2>
              <p className="text-muted-foreground">
                Buy developer services, access communities, and sell developer-focused products
              </p>
            </div>
            <div className="flex items-center gap-2">
              <Button>
                <ShoppingCart className="mr-2 h-4 w-4" />
                My Purchases
              </Button>
            </div>
          </div>

          <div className="flex w-full max-w-3xl mx-auto">
            <div className="relative flex-1">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input type="search" placeholder="Search marketplace..." className="w-full pl-8 bg-background" />
            </div>
            <Button className="ml-2">Search</Button>
          </div>

          <Tabs defaultValue="services" className="space-y-4">
            <TabsList>
              <TabsTrigger value="services">Developer Services</TabsTrigger>
              <TabsTrigger value="communities">Community Access</TabsTrigger>
              <TabsTrigger value="products">Developer Products</TabsTrigger>
            </TabsList>
            <TabsContent value="services" className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {marketplaceData.services.map((service) => (
                  <Card key={service.id} className="overflow-hidden">
                    <CardHeader className="p-4">
                      <div className="flex justify-between">
                        <CardTitle>{service.title}</CardTitle>
                        <Badge variant="secondary">${service.price}</Badge>
                      </div>
                      <CardDescription>{service.description}</CardDescription>
                    </CardHeader>
                    <CardContent className="p-4 pt-0">
                      <div className="flex flex-wrap gap-1 mb-3">
                        {service.tags.map((tag) => (
                          <Badge key={tag} variant="outline" className="text-xs">
                            {tag}
                          </Badge>
                        ))}
                      </div>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <div className="flex items-center">
                          <Users className="mr-1 h-3 w-3" />
                          <span>{service.providers} Providers</span>
                        </div>
                        <div className="flex items-center">
                          <Star className="mr-1 h-3 w-3 fill-primary text-primary" />
                          <span>{service.rating} Rating</span>
                        </div>
                      </div>
                    </CardContent>
                    <CardFooter className="flex justify-between p-4 pt-0">
                      <Button variant="outline" size="sm">
                        Learn More
                      </Button>
                      <Button size="sm">Purchase</Button>
                    </CardFooter>
                  </Card>
                ))}
              </div>
            </TabsContent>
            {/* Other tab contents would follow the same pattern */}
          </Tabs>
        </div>
      </div>
    </SidebarProvider>
  )
}
