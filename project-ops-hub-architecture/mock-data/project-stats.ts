import { Code, GitBranch, GitPullRequest, Rocket } from "lucide-react"

export const projectStats = [
  {
    title: "Total Projects",
    value: "12",
    icon: <GitBranch className="h-4 w-4 text-muted-foreground" />,
    change: "+2 from last month",
  },
  {
    title: "Active Tasks",
    value: "24",
    icon: <Code className="h-4 w-4 text-muted-foreground" />,
    change: "+5 from yesterday",
  },
  {
    title: "Pull Requests",
    value: "6",
    icon: <GitPullRequest className="h-4 w-4 text-muted-foreground" />,
    change: "+2 from last week",
  },
  {
    title: "Deployments",
    value: "8",
    icon: <Rocket className="h-4 w-4 text-muted-foreground" />,
    change: "+3 from last month",
  },
]
