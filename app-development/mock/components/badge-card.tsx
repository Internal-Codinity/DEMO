import { Card, CardContent } from "@/components/ui/card"
import type { Badge as BadgeType } from "../data/badges"

interface BadgeCardProps {
  badge: BadgeType
  isEarned?: boolean
  variant?: "default" | "compact"
}

export default function BadgeCard({ badge, isEarned = true, variant = "default" }: BadgeCardProps) {
  // Get rarity color
  const getRarityColor = (rarity: string) => {
    switch (rarity) {
      case "common":
        return "border-gray-400"
      case "uncommon":
        return "border-green-400"
      case "rare":
        return "border-blue-400"
      case "epic":
        return "border-purple-400"
      case "legendary":
        return "border-orange-400"
      default:
        return "border-gray-400"
    }
  }

  // Get category icon
  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "teaching":
        return "🎓"
      case "learning":
        return "📚"
      case "community":
        return "👥"
      case "achievement":
        return "🏆"
      default:
        return "🔰"
    }
  }

  if (variant === "compact") {
    return (
      <div className="flex items-center p-2">
        <div
          className={`w-10 h-10 rounded-full flex items-center justify-center ${getRarityColor(badge.rarity)} border-2 ${isEarned ? "opacity-100" : "opacity-40"}`}
        >
          <img src={badge.icon || "/placeholder.svg"} alt={badge.name} className="w-6 h-6" />
        </div>
        <div className="ml-3">
          <h4 className={`text-sm font-medium ${isEarned ? "text-foreground" : "text-muted"}`}>{badge.name}</h4>
          <p className="text-xs text-muted">{badge.rarity.charAt(0).toUpperCase() + badge.rarity.slice(1)}</p>
        </div>
      </div>
    )
  }

  return (
    <Card className={`overflow-hidden transition-all hover:shadow-md ${!isEarned ? "opacity-60" : ""}`}>
      <CardContent className="p-4 flex flex-col items-center text-center">
        <div
          className={`w-16 h-16 rounded-full flex items-center justify-center ${getRarityColor(badge.rarity)} border-2 mb-3`}
        >
          <img src={badge.icon || "/placeholder.svg"} alt={badge.name} className="w-10 h-10" />
        </div>
        <h3 className="font-semibold text-foreground">{badge.name}</h3>
        <div className="flex items-center mt-1 mb-2">
          <span className="text-xs mr-1">{getCategoryIcon(badge.category)}</span>
          <span className="text-xs text-muted capitalize">{badge.category}</span>
          <span className="mx-1 text-muted">•</span>
          <span className="text-xs text-muted capitalize">{badge.rarity}</span>
        </div>
        <p className="text-muted text-sm">{badge.description}</p>
        {!isEarned && (
          <div className="mt-3 text-xs text-muted border-t border-border pt-2 w-full">
            <strong>To earn:</strong> {badge.criteria}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
