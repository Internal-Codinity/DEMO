import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"

export function CodeQualityMetrics({ data }: { data: any }) {
  // Add null checks to prevent accessing properties of undefined
  if (!data || !data.complexity || !data.maintainability || !data.codeSmells) {
    return (
      <div className="p-4 text-center">
        <p>No code quality data available.</p>
      </div>
    )
  }

  return (
    <div className="grid gap-4 md:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle>Complexity Metrics</CardTitle>
          <CardDescription>Code complexity analysis</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span>Cyclomatic Complexity</span>
                <span className={data.complexity.cyclomatic.score > 75 ? "text-green-500" : "text-amber-500"}>
                  {data.complexity.cyclomatic.score}/100
                </span>
              </div>
              <Progress value={data.complexity.cyclomatic.score} className="h-2" />
              <p className="text-xs text-muted-foreground">{data.complexity.cyclomatic.description}</p>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span>Cognitive Complexity</span>
                <span className={data.complexity.cognitive.score > 75 ? "text-green-500" : "text-amber-500"}>
                  {data.complexity.cognitive.score}/100
                </span>
              </div>
              <Progress value={data.complexity.cognitive.score} className="h-2" />
              <p className="text-xs text-muted-foreground">{data.complexity.cognitive.description}</p>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span>Method Length</span>
                <span className={data.complexity.methodLength.score > 75 ? "text-green-500" : "text-amber-500"}>
                  {data.complexity.methodLength.score}/100
                </span>
              </div>
              <Progress value={data.complexity.methodLength.score} className="h-2" />
              <p className="text-xs text-muted-foreground">{data.complexity.methodLength.description}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Maintainability Metrics</CardTitle>
          <CardDescription>Code maintainability analysis</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span>Maintainability Index</span>
                <span className={data.maintainability.index.score > 75 ? "text-green-500" : "text-amber-500"}>
                  {data.maintainability.index.score}/100
                </span>
              </div>
              <Progress value={data.maintainability.index.score} className="h-2" />
              <p className="text-xs text-muted-foreground">{data.maintainability.index.description}</p>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span>Code Duplication</span>
                <span className={data.maintainability.duplication.score > 75 ? "text-green-500" : "text-amber-500"}>
                  {data.maintainability.duplication.score}/100
                </span>
              </div>
              <Progress value={data.maintainability.duplication.score} className="h-2" />
              <p className="text-xs text-muted-foreground">{data.maintainability.duplication.description}</p>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span>Documentation</span>
                <span className={data.maintainability.documentation.score > 75 ? "text-green-500" : "text-amber-500"}>
                  {data.maintainability.documentation.score}/100
                </span>
              </div>
              <Progress value={data.maintainability.documentation.score} className="h-2" />
              <p className="text-xs text-muted-foreground">{data.maintainability.documentation.description}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="md:col-span-2">
        <CardHeader>
          <CardTitle>Code Smells</CardTitle>
          <CardDescription>Potential issues in your codebase</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {data.codeSmells.map((smell: any, index: number) => (
                <div key={index} className="rounded-md border p-4">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-medium">{smell.name}</h3>
                    <div
                      className={`px-2 py-1 text-xs rounded-full ${smell.severity === "High" ? "bg-red-100 text-red-500 dark:bg-red-900 dark:text-red-300" : smell.severity === "Medium" ? "bg-amber-100 text-amber-500 dark:bg-amber-900 dark:text-amber-300" : "bg-blue-100 text-blue-500 dark:bg-blue-900 dark:text-blue-300"}`}
                    >
                      {smell.severity}
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground">{smell.description}</p>
                  <div className="mt-2 text-xs text-muted-foreground">{smell.occurrences} occurrences</div>
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
