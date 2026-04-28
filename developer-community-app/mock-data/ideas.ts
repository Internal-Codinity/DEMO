export const ideas = [
  {
    id: "idea1",
    title: "Code Review AI Assistant",
    problem:
      "Code reviews are time-consuming and often focus on basic issues rather than architecture and design concerns.",
    solution:
      "An AI assistant that integrates with GitHub PRs to automatically review code for common issues, style violations, and potential bugs, while letting human reviewers focus on higher-level concerns.",
    author: {
      name: "Maya Johnson",
      username: "mayacodes",
      avatar: "/placeholder.svg?height=40&width=40&text=MJ",
    },
    datePosted: "3 days ago",
    status: "exploring",
    votes: {
      upvotes: 128,
      wouldUse: 87,
      wouldContribute: 34,
    },
    tags: ["ai", "developer-tools", "github"],
    collaborators: [],
    comments: [
      {
        id: "comment1",
        author: {
          name: "Alex Rivera",
          username: "alexdev",
          avatar: "/placeholder.svg?height=40&width=40&text=AR",
        },
        content:
          "This would be amazing! I'd suggest adding support for custom rules that teams can define for their specific needs.",
        datePosted: "2 days ago",
      },
      {
        id: "comment2",
        author: {
          name: "Raj Patel",
          username: "rajdevops",
          avatar: "/placeholder.svg?height=40&width=40&text=RP",
        },
        content: "Have you looked at GitHub Copilot and how it might evolve to cover this use case?",
        datePosted: "1 day ago",
      },
    ],
  },
  {
    id: "idea2",
    title: "DevStreaks - Developer Accountability App",
    problem: "Developers often struggle with consistency when working on side projects or learning new skills.",
    solution:
      "A simple app that tracks daily coding streaks, integrates with GitHub, provides accountability partners, and offers periodic challenges to maintain motivation.",
    author: {
      name: "Jamal Thompson",
      username: "jamaldev",
      avatar: "/placeholder.svg?height=40&width=40&text=JT",
    },
    datePosted: "1 week ago",
    status: "building",
    votes: {
      upvotes: 95,
      wouldUse: 72,
      wouldContribute: 28,
    },
    tags: ["productivity", "motivation", "github"],
    collaborators: [
      {
        name: "Sarah Chen",
        username: "sarahcodes",
        avatar: "/placeholder.svg?height=40&width=40&text=SC",
      },
    ],
    comments: [
      {
        id: "comment3",
        author: {
          name: "Eliza Wong",
          username: "elizaui",
          avatar: "/placeholder.svg?height=40&width=40&text=EW",
        },
        content: "I'd love to see social aspects like team challenges for hackathons or study groups!",
        datePosted: "5 days ago",
      },
    ],
  },
  {
    id: "idea3",
    title: "APIScribe - Documentation Generator",
    problem: "API documentation is often outdated, incomplete, or missing entirely.",
    solution:
      "A tool that automatically generates and maintains API documentation by analyzing API usage, test cases, and code comments, with a focus on keeping examples up-to-date.",
    author: {
      name: "Sophia Martinez",
      username: "sophiatech",
      avatar: "/placeholder.svg?height=40&width=40&text=SM",
    },
    datePosted: "2 weeks ago",
    status: "exploring",
    votes: {
      upvotes: 87,
      wouldUse: 64,
      wouldContribute: 22,
    },
    tags: ["documentation", "api", "developer-tools"],
    collaborators: [],
    comments: [
      {
        id: "comment4",
        author: {
          name: "David Kim",
          username: "daviddev",
          avatar: "/placeholder.svg?height=40&width=40&text=DK",
        },
        content:
          "This would be a game-changer for teams that struggle with documentation. I'd suggest also adding support for generating Postman collections automatically.",
        datePosted: "1 week ago",
      },
    ],
  },
  {
    id: "idea4",
    title: "DevBooth - Coding Portfolio Builder",
    problem:
      "Creating a professional developer portfolio is time-consuming and requires design skills many developers lack.",
    solution:
      "A specialized portfolio builder for developers that automatically imports projects from GitHub, highlights skills based on code analysis, and creates interactive demos without requiring manual setup.",
    author: {
      name: "Eliza Wong",
      username: "elizaui",
      avatar: "/placeholder.svg?height=40&width=40&text=EW",
    },
    datePosted: "1 month ago",
    status: "shipped",
    votes: {
      upvotes: 156,
      wouldUse: 112,
      wouldContribute: 45,
    },
    tags: ["portfolio", "career", "showcase"],
    collaborators: [
      {
        name: "David Kim",
        username: "daviddev",
        avatar: "/placeholder.svg?height=40&width=40&text=DK",
      },
      {
        name: "Alex Rivera",
        username: "alexdev",
        avatar: "/placeholder.svg?height=40&width=40&text=AR",
      },
    ],
    comments: [
      {
        id: "comment5",
        author: {
          name: "Priya Sharma",
          username: "priyaai",
          avatar: "/placeholder.svg?height=40&width=40&text=PS",
        },
        content:
          "This looks amazing! I'd love to see templates specialized for different roles like frontend, backend, data science, etc.",
        datePosted: "3 weeks ago",
      },
    ],
  },
]
