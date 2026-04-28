import { Badge } from "@/components/ui/badge"
import { Flame } from "lucide-react"

interface StreakCounterProps {
  days: number
}

export function StreakCounter({ days }: StreakCounterProps) {
  return (
    <Badge variant="outline" className="px-3 py-1 flex items-center gap-1">
      <Flame className="h-4 w-4 text-orange-500" />
      <span className="font-medium">{days} day streak</span>
    </Badge>
  )
}
