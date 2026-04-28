import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowUpRight, ArrowRight, ArrowDownRight, TrendingUp, Calendar } from "lucide-react"

export function ProfileVelocityTracker() {
  const platforms = [
    {
      name: "GitHub",
      growth: "+120 commits",
      streak: "14 days",
      trend: "up",
      trendValue: 23,
      color: "bg-[#2b3137]",
      textColor: "text-[#2b3137]",
      icon: "/placeholder.svg?height=20&width=20",
    },
    {
      name: "LeetCode",
      growth: "+45 problems",
      streak: "7 days",
      trend: "up-strong",
      trendValue: 42,
      color: "bg-[#ffa116]",
      textColor: "text-[#ffa116]",
      icon: "/placeholder.svg?height=20&width=20",
    },
    {
      name: "Medium",
      growth: "3 new blogs",
      streak: "-",
      trend: "neutral",
      trendValue: 0,
      color: "bg-black",
      textColor: "text-black",
      icon: "/placeholder.svg?height=20&width=20",
    },
    {
      name: "Stack Overflow",
      growth: "+12 answers",
      streak: "5 days",
      trend: "up",
      trendValue: 18,
      color: "bg-[#f48024]",
      textColor: "text-[#f48024]",
      icon: "/placeholder.svg?height=20&width=20",
    },
    {
      name: "Hashnode",
      growth: "2 new blogs",
      streak: "-",
      trend: "up",
      trendValue: 15,
      color: "bg-[#2962ff]",
      textColor: "text-[#2962ff]",
      icon: "/placeholder.svg?height=20&width=20",
    },
    {
      name: "Product Hunt",
      growth: "1 new launch",
      streak: "-",
      trend: "up-strong",
      trendValue: 50,
      color: "bg-[#da552f]",
      textColor: "text-[#da552f]",
      icon: "/placeholder.svg?height=20&width=20",
    },
    {
      name: "Kaggle",
      growth: "2 new notebooks",
      streak: "3 days",
      trend: "down",
      trendValue: -10,
      color: "bg-[#20beff]",
      textColor: "text-[#20beff]",
      icon: "/placeholder.svg?height=20&width=20",
    },
  ]

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case "up":
        return <ArrowUpRight className="h-4 w-4 text-green-500" />
      case "up-strong":
        return <TrendingUp className="h-4 w-4 text-green-600" />
      case "neutral":
        return <ArrowRight className="h-4 w-4 text-gray-500" />
      case "down":
        return <ArrowDownRight className="h-4 w-4 text-red-500" />
      default:
        return <ArrowRight className="h-4 w-4 text-gray-500" />
    }
  }

  const getTrendColor = (trend: string) => {
    switch (trend) {
      case "up":
        return "text-green-500"
      case "up-strong":
        return "text-green-600"
      case "neutral":
        return "text-gray-500"
      case "down":
        return "text-red-500"
      default:
        return "text-gray-500"
    }
  }

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle className="flex items-center text-2xl font-bold">
          Platform Velocity Tracker
          <Badge variant="outline" className="ml-2 bg-purple-50 text-purple-700 hover:bg-purple-100">
            Last 30 Days
          </Badge>
        </CardTitle>
        <CardDescription>Track your growth velocity across different platforms</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          <div className="grid grid-cols-4 gap-4 text-sm font-medium text-muted-foreground">
            <div>Platform</div>
            <div>Growth</div>
            <div>Streak</div>
            <div>Trend</div>
          </div>
          <div className="divide-y">
            {platforms.map((platform) => (
              <div key={platform.name} className="grid grid-cols-4 gap-4 py-4 items-center">
                <div className="flex items-center gap-2">
                  <div className={`w-2 h-8 rounded-full ${platform.color}`}></div>
                  <span className="font-medium">{platform.name}</span>
                </div>
                <div className={`font-semibold ${platform.textColor}`}>{platform.growth}</div>
                <div className="flex items-center">
                  {platform.streak !== "-" ? (
                    <>
                      <Calendar className="h-4 w-4 mr-1 text-orange-500" />
                      <span>{platform.streak}</span>
                    </>
                  ) : (
                    <span>-</span>
                  )}
                </div>
                <div className="flex items-center gap-2">
                  {getTrendIcon(platform.trend)}
                  <span className={`font-medium ${getTrendColor(platform.trend)}`}>
                    {platform.trendValue > 0
                      ? `+${platform.trendValue}%`
                      : platform.trendValue < 0
                        ? `${platform.trendValue}%`
                        : "0%"}
                  </span>
                  <div className="ml-auto h-2 w-16 rounded-full bg-gray-100 overflow-hidden">
                    <div
                      className={`h-full ${
                        platform.trend.includes("up")
                          ? "bg-green-500"
                          : platform.trend === "neutral"
                            ? "bg-gray-400"
                            : "bg-red-500"
                      }`}
                      style={{
                        width: `${Math.abs(platform.trendValue)}%`,
                        maxWidth: "100%",
                      }}
                    ></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
