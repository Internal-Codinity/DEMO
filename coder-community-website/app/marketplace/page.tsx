import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { BookOpen, Download, Filter, Package, Search, ShoppingBag, ShoppingCart, Star, Tag } from "lucide-react"

export default function MarketplacePage() {
  // Mock data for marketplace items
  const items = [
    {
      id: 1,
      title: "React Dashboard Pro",
      description: "A premium dashboard template with 50+ components and 10 example pages",
      price: 49,
      category: "Templates",
      author: {
        name: "Sarah Johnson",
        avatar: "/placeholder.svg?height=40&width=40",
      },
      rating: 4.8,
      reviews: 124,
      sales: 1245,
      image: "/placeholder.svg?height=200&width=400",
      tags: ["React", "Dashboard", "Admin", "Tailwind CSS"],
      featured: true,
    },
    {
      id: 2,
      title: "Next.js Authentication Package",
      description: "Complete authentication solution for Next.js applications with multiple providers",
      price: 29,
      category: "Packages",
      author: {
        name: "Michael Chen",
        avatar: "/placeholder.svg?height=40&width=40",
      },
      rating: 4.6,
      reviews: 87,
      sales: 876,
      image: "/placeholder.svg?height=200&width=400",
      tags: ["Next.js", "Authentication", "OAuth", "JWT"],
      featured: false,
    },
    {
      id: 3,
      title: "E-commerce Starter Kit",
      description: "Full-stack e-commerce starter kit with product management, cart, and checkout",
      price: 79,
      category: "Templates",
      author: {
        name: "Emily Wilson",
        avatar: "/placeholder.svg?height=40&width=40",
      },
      rating: 4.9,
      reviews: 156,
      sales: 1876,
      image: "/placeholder.svg?height=200&width=400",
      tags: ["E-commerce", "Next.js", "Stripe", "Tailwind CSS"],
      featured: true,
    },
    {
      id: 4,
      title: "React Form Builder",
      description: "Drag and drop form builder with validation and custom field types",
      price: 39,
      category: "Components",
      author: {
        name: "David Lee",
        avatar: "/placeholder.svg?height=40&width=40",
      },
      rating: 4.7,
      reviews: 92,
      sales: 1024,
      image: "/placeholder.svg?height=200&width=400",
      tags: ["React", "Forms", "Drag and Drop", "Validation"],
      featured: false,
    },
    {
      id: 5,
      title: "GraphQL API Boilerplate",
      description: "Production-ready GraphQL API boilerplate with authentication and database integration",
      price: 59,
      category: "Boilerplates",
      author: {
        name: "Alex Brown",
        avatar: "/placeholder.svg?height=40&width=40",
      },
      rating: 4.5,
      reviews: 78,
      sales: 756,
      image: "/placeholder.svg?height=200&width=400",
      tags: ["GraphQL", "Node.js", "Apollo", "MongoDB"],
      featured: false,
    },
    {
      id: 6,
      title: "UI Component Library",
      description: "A comprehensive UI component library with 100+ components and dark mode support",
      price: 69,
      category: "Components",
      author: {
        name: "Lisa Taylor",
        avatar: "/placeholder.svg?height=40&width=40",
      },
      rating: 4.8,
      reviews: 112,
      sales: 1542,
      image: "/placeholder.svg?height=200&width=400",
      tags: ["React", "UI", "Components", "Accessibility"],
      featured: true,
    },
  ]

  // Mock data for categories
  const categories = [
    { name: "Templates", count: 156 },
    { name: "Components", count: 243 },
    { name: "Packages", count: 187 },
    { name: "Boilerplates", count: 92 },
    { name: "Themes", count: 124 },
  ]

  // Mock data for popular tags
  const popularTags = [
    { name: "React", count: 342 },
    { name: "Next.js", count: 256 },
    { name: "Tailwind CSS", count: 198 },
    { name: "TypeScript", count: 176 },
    { name: "Node.js", count: 145 },
    { name: "GraphQL", count: 98 },
    { name: "MongoDB", count: 87 },
    { name: "Authentication", count: 76 },
  ]

  return (
    <div className="max-w-7xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold">Marketplace</h1>
        <div className="flex gap-3">
          <Button variant="outline">
            <ShoppingCart className="h-5 w-5 mr-2" />
            Cart (0)
          </Button>
          <Button className="button-primary">
            <ShoppingBag className="h-5 w-5 mr-2" />
            My Purchases
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <Search className="h-4 w-4" />
                <input
                  type="text"
                  placeholder="Search marketplace..."
                  className="flex-1 bg-transparent border-none p-0 focus:outline-none focus:ring-0"
                />
              </div>
            </CardHeader>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-lg">Categories</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {categories.map((category) => (
                  <div key={category.name} className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Package className="h-4 w-4 text-muted" />
                      <span>{category.name}</span>
                    </div>
                    <span className="text-xs text-muted">{category.count}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-lg">Popular Tags</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {popularTags.map((tag) => (
                  <Badge key={tag.name} variant="outline" className="bg-card">
                    {tag.name}
                    <span className="ml-1 text-xs text-muted">({tag.count})</span>
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-lg">Price Range</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs text-muted mb-1 block">Min</label>
                  <input type="number" placeholder="0" className="w-full" />
                </div>
                <div>
                  <label className="text-xs text-muted mb-1 block">Max</label>
                  <input type="number" placeholder="100" className="w-full" />
                </div>
              </div>
              <Button className="w-full mt-4" size="sm">
                Apply Filter
              </Button>
            </CardContent>
          </Card>
        </div>

        <div className="md:col-span-3">
          <div className="flex items-center justify-between mb-6">
            <Tabs defaultValue="all" className="w-[400px]">
              <TabsList className="grid grid-cols-4">
                <TabsTrigger value="all">All</TabsTrigger>
                <TabsTrigger value="featured">Featured</TabsTrigger>
                <TabsTrigger value="popular">Popular</TabsTrigger>
                <TabsTrigger value="new">New</TabsTrigger>
              </TabsList>
            </Tabs>

            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm">
                <Filter className="h-4 w-4 mr-2" />
                Filter
              </Button>
              <select className="bg-card border border-border rounded-lg px-3 py-2 text-sm">
                <option>Sort by: Featured</option>
                <option>Price: Low to High</option>
                <option>Price: High to Low</option>
                <option>Most Popular</option>
                <option>Highest Rated</option>
                <option>Newest</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {items.map((item) => (
              <Card key={item.id} className="overflow-hidden">
                <div
                  className="h-40 bg-card relative"
                  style={{
                    backgroundImage: `url(${item.image})`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                  }}
                >
                  {item.featured && (
                    <div className="absolute top-2 right-2">
                      <Badge className="bg-accent-orange text-white">Featured</Badge>
                    </div>
                  )}
                </div>
                <CardContent className="p-6">
                  <div className="flex items-center gap-2 mb-2">
                    <Badge variant="outline" className="bg-card">
                      {item.category}
                    </Badge>
                  </div>
                  <h3 className="font-bold text-xl mb-2">{item.title}</h3>
                  <p className="text-muted text-sm mb-4">{item.description}</p>
                  <div className="flex items-center gap-3 mb-4">
                    <Avatar className="h-8 w-8">
                      <AvatarImage src={item.author.avatar || "/placeholder.svg"} alt={item.author.name} />
                      <AvatarFallback>{item.author.name[0]}</AvatarFallback>
                    </Avatar>
                    <div className="text-sm">{item.author.name}</div>
                  </div>
                  <div className="flex items-center justify-between text-sm text-muted mb-4">
                    <div className="flex items-center gap-1">
                      <Star className="h-4 w-4 text-yellow-500" />
                      <span>
                        {item.rating} ({item.reviews} reviews)
                      </span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Download className="h-4 w-4" />
                      <span>{item.sales} sales</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="text-xl font-bold">${item.price}</div>
                    <Button>
                      <ShoppingCart className="h-4 w-4 mr-2" />
                      Add to Cart
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="flex items-center justify-center mt-8">
            <Button variant="outline" className="mr-2">
              Previous
            </Button>
            <Button variant="outline" className="mx-1">
              1
            </Button>
            <Button className="mx-1 bg-accent-purple text-white">2</Button>
            <Button variant="outline" className="mx-1">
              3
            </Button>
            <Button variant="outline" className="ml-2">
              Next
            </Button>
          </div>

          <Card className="mt-8">
            <CardHeader>
              <CardTitle className="text-xl">Sell on Marketplace</CardTitle>
              <CardDescription>Share your templates, components, and packages with the community</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col md:flex-row items-center gap-6">
              <div className="flex-1">
                <p className="mb-4">
                  Join thousands of developers selling their work on DevProfile Marketplace. Earn money while helping
                  others build better applications.
                </p>
                <ul className="space-y-2 mb-4">
                  <li className="flex items-center gap-2">
                    <div className="w-5 h-5 rounded-full bg-green-500 flex items-center justify-center">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="h-3 w-3 text-white"
                      >
                        <polyline points="20 6 9 17 4 12"></polyline>
                      </svg>
                    </div>
                    <span>Reach thousands of developers</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-5 h-5 rounded-full bg-green-500 flex items-center justify-center">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="h-3 w-3 text-white"
                      >
                        <polyline points="20 6 9 17 4 12"></polyline>
                      </svg>
                    </div>
                    <span>Keep 80% of every sale</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-5 h-5 rounded-full bg-green-500 flex items-center justify-center">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="h-3 w-3 text-white"
                      >
                        <polyline points="20 6 9 17 4 12"></polyline>
                      </svg>
                    </div>
                    <span>Get paid via PayPal or Stripe</span>
                  </li>
                </ul>
                <Button className="button-primary">Become a Seller</Button>
              </div>
              <div className="w-full md:w-1/3">
                <div className="bg-card p-6 rounded-lg border border-border">
                  <div className="text-center mb-4">
                    <BookOpen className="h-12 w-12 mx-auto mb-2 text-accent-purple" />
                    <h3 className="font-bold text-lg">Seller Resources</h3>
                  </div>
                  <ul className="space-y-2">
                    <li>
                      <a href="#" className="text-accent-blue hover:underline flex items-center">
                        <Tag className="h-4 w-4 mr-2" />
                        Seller Guidelines
                      </a>
                    </li>
                    <li>
                      <a href="#" className="text-accent-blue hover:underline flex items-center">
                        <Tag className="h-4 w-4 mr-2" />
                        Product Requirements
                      </a>
                    </li>
                    <li>
                      <a href="#" className="text-accent-blue hover:underline flex items-center">
                        <Tag className="h-4 w-4 mr-2" />
                        Pricing Strategies
                      </a>
                    </li>
                    <li>
                      <a href="#" className="text-accent-blue hover:underline flex items-center">
                        <Tag className="h-4 w-4 mr-2" />
                        Marketing Tips
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
