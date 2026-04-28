"use client"

export const buildLogs = [
  {
    id: "log1",
    author: {
      name: "Sarah Chen",
      username: "sarahcodes",
      avatar: "/placeholder.svg?height=40&width=40&text=SC",
    },
    date: "15 minutes ago",
    projectName: "CodeCraft",
    title: "Finally fixed that nasty authentication bug! 🎉",
    content:
      "After 3 days of debugging, I found that the JWT token was being incorrectly formatted when sending requests to the API. The solution was simpler than I thought - just needed to add proper encoding.",
    tags: ["debug", "auth", "jwt"],
    image: "/placeholder.svg?height=300&width=600&text=Screenshot",
    codeSnippet: `const token = jwt.sign(
  { userId: user.id },
  process.env.JWT_SECRET,
  { expiresIn: '7d' }
);

// The fix: proper encoding
const authHeader = \`Bearer \${encodeURIComponent(token)}\`;`,
    githubCommit: "https://github.com/example/repo/commit/abc123",
    reactions: {
      likes: 24,
      comments: 7,
      bookmarks: 3,
    },
  },
  {
    id: "log2",
    author: {
      name: "Alex Rivera",
      username: "alexdev",
      avatar: "/placeholder.svg?height=40&width=40&text=AR",
    },
    date: "2 hours ago",
    projectName: "DataViz",
    title: "📊 First milestone reached!",
    content:
      "Just shipped the first version of my data visualization library. It now supports basic chart types with animations. Next up: adding more interactive elements and tooltips.",
    tags: ["milestone", "dataviz", "react"],
    image: "/placeholder.svg?height=300&width=600&text=DataViz+Demo",
    reactions: {
      likes: 47,
      comments: 12,
      bookmarks: 8,
    },
  },
  {
    id: "log3",
    author: {
      name: "Maya Johnson",
      username: "mayacodes",
      avatar: "/placeholder.svg?height=40&width=40&text=MJ",
    },
    date: "Yesterday",
    projectName: "AIAssistant",
    title: "Struggling with prompt engineering 😓",
    content:
      "I've been trying to improve the quality of responses from my AI assistant. The results are inconsistent, and I'm not sure if it's my prompt design or something else. Would appreciate any advice from those who've worked with LLMs!",
    tags: ["aidev", "help", "llm"],
    reactions: {
      likes: 18,
      comments: 22,
      bookmarks: 5,
    },
  },
  {
    id: "log4",
    author: {
      name: "Raj Patel",
      username: "rajdevops",
      avatar: "/placeholder.svg?height=40&width=40&text=RP",
    },
    date: "2 days ago",
    projectName: "CloudDeploy",
    title: "Automated CI/CD pipeline is live! ⚡",
    content:
      "Just finished setting up a fully automated deployment pipeline using GitHub Actions. Now every PR triggers tests, and merges to main automatically deploy to staging. Production deploys still require manual approval.",
    tags: ["devops", "cicd", "github"],
    image: "/placeholder.svg?height=300&width=600&text=Pipeline+Diagram",
    githubCommit: "https://github.com/example/repo/commit/def456",
    reactions: {
      likes: 38,
      comments: 9,
      bookmarks: 14,
    },
  },
  {
    id: "log5",
    author: {
      name: "Eliza Wong",
      username: "elizaui",
      avatar: "/placeholder.svg?height=40&width=40&text=EW",
    },
    date: "3 days ago",
    projectName: "DesignSystem",
    title: "New component: MultiselectDropdown 🎨",
    content:
      "Designed and implemented a new multiselect dropdown component for our design system. It supports keyboard navigation, search, and custom rendering of selected items.",
    tags: ["ui", "design", "component"],
    image: "/placeholder.svg?height=300&width=600&text=Component+Preview",
    codeSnippet: `<MultiselectDropdown
  options={items}
  selected={selectedItems}
  onChange={handleSelectionChange}
  renderItem={item => (
    <ItemCard 
      name={item.name}
      description={item.description}
      icon={item.icon}
    />
  )}
/>`,
    reactions: {
      likes: 56,
      comments: 17,
      bookmarks: 21,
    },
  },
]
