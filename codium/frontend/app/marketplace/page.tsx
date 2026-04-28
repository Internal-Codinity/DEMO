import type { Metadata } from "next"
import PageHeader from "@/components/ui/page-header"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export const metadata: Metadata = {
  title: "Marketplace | DevBits",
  description: "Discover tools, resources, and services for developers.",
}

const MarketplacePage = () => {
  return (
    <div>
      <PageHeader title="Marketplace" description="Discover tools, resources, and services for developers." />
      <Card>
        <CardContent>
          <Button>
            Explore <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}

export default MarketplacePage
