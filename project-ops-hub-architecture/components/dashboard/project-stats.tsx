import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { projectStats } from "@/mock-data/project-stats"

export function ProjectStats() {
  return (
    <>
      {projectStats.map((stat, index) => (
        <Card key={index}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
            {stat.icon}
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stat.value}</div>
            <p className="text-xs text-muted-foreground">{stat.change}</p>
          </CardContent>
        </Card>
      ))}
    </>
  )
}
