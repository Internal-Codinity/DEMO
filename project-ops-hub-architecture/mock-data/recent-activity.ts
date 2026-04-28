import { Code, GitBranch, GitCommit, GitPullRequest, Rocket } from "lucide-react"

export const recentActivity = [
  {
    title: "New Pull Request",
    description: "You created a new pull request in Project Alpha",
    timestamp: "2h ago",
    icon: <GitPullRequest className="h-4 w-4" />,
  },
  {
    title: "Code Commit",
    description: "You pushed 5 commits to feature/user-auth",
    timestamp: "3h ago",
    icon: <GitCommit className="h-4 w-4" />,
  },
  {
    title: "Branch Created",
    description: "You created a new branch feature/dashboard",
    timestamp: "5h ago",
    icon: <GitBranch className="h-4 w-4" />,
  },
  {
    title: "Deployment",
    description: "Project Beta was deployed to production",
    timestamp: "1d ago",
    icon: <Rocket className="h-4 w-4" />,
  },
  {
    title: "Code Review",
    description: "You completed a code review for PR #42",
    timestamp: "2d ago",
    icon: <Code className="h-4 w-4" />,
  },
]
