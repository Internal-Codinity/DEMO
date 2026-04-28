"use client"

import { useState } from "react"
import { ShoppingBag, Coins } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

interface RewardItem {
  id: string
  name: string
  description: string
  cost: number
  type: "cosmetic" | "boost" | "unlock"
  rarity: "common" | "rare" | "epic"
  icon: string
}

export default function RewardMarketplace() {
  const [userCoins] = useState(1250)
  const [items] = useState<RewardItem[]>([
    {
      id: "1",
      name: "Golden Crown",
      description: "Show off your achievements",
      cost: 500,
      type: "cosmetic",
      rarity: "epic",
      icon: "👑",
    },
    {
      id: "2",
      name: "XP Boost",
      description: "Double XP for 24 hours",
      cost: 200,
      type: "boost",
      rarity: "rare",
      icon: "⚡",
    },
    {
      id: "3",
      name: "Pet Food",
      description: "Keep your pet happy",
      cost: 50,
      type: "cosmetic",
      rarity: "common",
      icon: "🍖",
    },
  ])

  const getRarityColor = (rarity: RewardItem["rarity"]) => {
    switch (rarity) {
      case "common":
        return "border-gray-300"
      case "rare":
        return "border-blue-300"
      case "epic":
        return "border-purple-300"
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <ShoppingBag className="h-6 w-6 text-green-600" />
          Reward Marketplace
        </CardTitle>
        <div className="flex items-center gap-2">
          <Coins className="h-5 w-5 text-yellow-500" />
          <span className="font-bold">{userCoins} Coins</span>
        </div>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {items.map((item) => (
            <Card key={item.id} className={`border-2 ${getRarityColor(item.rarity)}`}>
              <CardContent className="p-4">
                <div className="text-center mb-3">
                  <div className="text-3xl mb-2">{item.icon}</div>
                  <h3 className="font-medium">{item.name}</h3>
                  <p className="text-sm text-gray-600">{item.description}</p>
                </div>

                <div className="flex items-center justify-between mb-3">
                  <Badge variant="outline">{item.rarity}</Badge>
                  <div className="flex items-center gap-1">
                    <Coins className="h-4 w-4 text-yellow-500" />
                    <span className="font-bold">{item.cost}</span>
                  </div>
                </div>

                <Button className="w-full" disabled={userCoins < item.cost} size="sm">
                  {userCoins >= item.cost ? "Purchase" : "Not enough coins"}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
