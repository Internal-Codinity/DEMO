import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Lightbulb, ArrowRight, Trophy, TrendingUp, Calendar, Zap } from "lucide-react"

export function ProfileAiCoach() {
  const insights = [
    {
      id: 1,
      type: "suggestion",
      title: "Your blog cadence has slowed",
      description: "You haven't published in 3 weeks. Need topic suggestions?",
      action: "Get Ideas",
      icon: <Lightbulb className="h-5 w-5 text-amber-500" />,
      color: "bg-amber-50 border-amber-200",
    },
    {
      id: 2,
      type: "achievement",
      title: "Close to Gold on Codeforces",
      description: "You're just 50 points away! Contest tomorrow at 8PM.",
      action: "Set Reminder",
      icon: <Trophy className="h-5 w-5 text-yellow-500" />,
      color: "bg-yellow-50 border-yellow-200",
    },
    {
      id: 3,
      type: "trend",
      title: "This week's GitHub trend",
      description: "Devs are building GPT wrappers. Want to join?",
      action: "Explore Trend",
      icon: <TrendingUp className="h-5 w-5 text-blue-500" />,
      color: "bg-blue-50 border-blue-200",
    },
  ]

  return (
    <Card>
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <Zap className="mr-2 h-5 w-5 text-purple-500" />
            <CardTitle className="text-xl font-bold">AI Coach</CardTitle>
          </div>
          <Badge variant="outline" className="bg-purple-50 text-purple-700 hover:bg-purple-100">
            Personalized
          </Badge>
        </div>
        <CardDescription>Smart insights to boost your developer journey</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {insights.map((insight) => (
            <div
              key={insight.id}
              className={`p-3 rounded-lg border ${insight.color} transition-all duration-300 hover:shadow-md`}
            >
              <div className="flex items-start gap-3">
                <div className="mt-1">{insight.icon}</div>
                <div className="flex-1">
                  <h4 className="font-medium text-sm">{insight.title}</h4>
                  <p className="text-sm text-muted-foreground mt-1">{insight.description}</p>
                  <div className="flex justify-between items-center mt-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-purple-600 hover:text-purple-800 hover:bg-purple-50 px-2 py-1 h-auto"
                    >
                      {insight.action}
                      <ArrowRight className="ml-1 h-3 w-3" />
                    </Button>
                    {insight.type === "achievement" && (
                      <div className="flex items-center text-xs text-muted-foreground">
                        <Calendar className="mr-1 h-3 w-3" />
                        Tomorrow
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
