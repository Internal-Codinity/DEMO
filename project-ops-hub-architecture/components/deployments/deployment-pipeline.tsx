import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export function DeploymentPipeline({ pipelines }: { pipelines: any[] }) {
  return (
    <div className="space-y-6">
      {pipelines.map((pipeline, index) => (
        <Card key={index}>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>{pipeline.name}</CardTitle>
                <CardDescription>{pipeline.description}</CardDescription>
              </div>
              <Button>Run Pipeline</Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between mb-4">
              <div className="text-sm text-muted-foreground">Last run: {pipeline.lastRun}</div>
              <div className="text-sm text-muted-foreground">Success rate: {pipeline.successRate}%</div>
            </div>

            <div className="relative">
              <div className="absolute top-1/2 left-0 w-full h-0.5 bg-muted -translate-y-1/2" />
              <div className="relative flex justify-between">
                {pipeline.stages.map((stage: any, stageIndex: number) => (
                  <div key={stageIndex} className="flex flex-col items-center">
                    <div
                      className={`relative z-10 flex items-center justify-center w-10 h-10 rounded-full ${stage.status === "success" ? "bg-green-100 text-green-600 dark:bg-green-900 dark:text-green-300" : stage.status === "failed" ? "bg-red-100 text-red-600 dark:bg-red-900 dark:text-red-300" : stage.status === "in-progress" ? "bg-blue-100 text-blue-600 dark:bg-blue-900 dark:text-blue-300" : "bg-muted text-muted-foreground"}`}
                    >
                      {stageIndex + 1}
                    </div>
                    <div className="mt-2 text-sm font-medium">{stage.name}</div>
                    <div className="mt-1 text-xs text-muted-foreground">{stage.duration}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 rounded-md border">
              <div className="grid grid-cols-12 gap-4 p-4 font-medium border-b">
                <div className="col-span-3">Run</div>
                <div className="col-span-3">Triggered By</div>
                <div className="col-span-2">Date</div>
                <div className="col-span-2">Duration</div>
                <div className="col-span-2">Status</div>
              </div>
              <div className="divide-y">
                {pipeline.runs.map((run: any, runIndex: number) => (
                  <div key={runIndex} className="grid grid-cols-12 gap-4 p-4 items-center">
                    <div className="col-span-3 font-medium">#{run.id}</div>
                    <div className="col-span-3 text-sm">{run.triggeredBy}</div>
                    <div className="col-span-2 text-sm">{run.date}</div>
                    <div className="col-span-2 text-sm">{run.duration}</div>
                    <div className="col-span-2">
                      <div
                        className={`px-2 py-1 text-xs rounded-full inline-block ${run.status === "Success" ? "bg-green-100 text-green-600 dark:bg-green-900 dark:text-green-300" : run.status === "Failed" ? "bg-red-100 text-red-600 dark:bg-red-900 dark:text-red-300" : "bg-blue-100 text-blue-600 dark:bg-blue-900 dark:text-blue-300"}`}
                      >
                        {run.status}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
