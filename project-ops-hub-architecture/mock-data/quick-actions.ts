import { GitBranch, GitPullRequest, Plus, Rocket, Terminal } from "lucide-react"

export const quickActions = [
  {
    title: "New Project",
    description: "Create a new project",
    icon: <Plus className="h-4 w-4" />,
  },
  {
    title: "Create Pull Request",
    description: "Open a new PR for review",
    icon: <GitPullRequest className="h-4 w-4" />,
  },
  {
    title: "New Branch",
    description: "Create a new branch",
    icon: <GitBranch className="h-4 w-4" />,
  },
  {
    title: "Deploy Project",
    description: "Deploy to production",
    icon: <Rocket className="h-4 w-4" />,
  },
  {
    title: "Terminal",
    description: "Open integrated terminal",
    icon: <Terminal className="h-4 w-4" />,
  },
]
