import { Checkbox } from "@/components/ui/checkbox"
import type { Goal } from "@/types"

interface GoalsListProps {
  goals: Goal[]
}

export function GoalsList({ goals }: GoalsListProps) {
  return (
    <div className="space-y-3">
      {goals.map((goal) => (
        <div key={goal.id} className="flex items-start gap-2">
          <Checkbox id={`goal-${goal.id}`} checked={goal.status === "completed"} />
          <div className="grid gap-1.5 leading-none">
            <label
              htmlFor={`goal-${goal.id}`}
              className={`text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 ${
                goal.status === "completed" ? "line-through text-muted-foreground" : ""
              }`}
            >
              {goal.text}
            </label>
            {goal.moduleRef && <p className="text-xs text-muted-foreground">From: {goal.moduleRef.title}</p>}
          </div>
        </div>
      ))}

      {goals.length === 0 && (
        <div className="flex items-center justify-center h-24 border rounded-md">
          <p className="text-sm text-muted-foreground">No goals for this period</p>
        </div>
      )}
    </div>
  )
}
