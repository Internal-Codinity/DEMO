import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { activityData } from "@/mock-data/activity-data"

interface OverviewProps {
  className?: string
}

export function Overview({ className }: OverviewProps) {
  return (
    <Card className={className}>
      <CardHeader>
        <CardTitle>Overview</CardTitle>
        <CardDescription>Project activity and metrics overview</CardDescription>
      </CardHeader>
      <CardContent className="pl-2">
        <div className="space-y-8">
          {activityData.map((item, index) => (
            <div className="flex items-center" key={index}>
              <div className="space-y-1">
                <p className="text-sm font-medium leading-none">{item.title}</p>
                <p className="text-sm text-muted-foreground">{item.description}</p>
              </div>
              <div className="ml-auto font-medium">{item.value}</div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
