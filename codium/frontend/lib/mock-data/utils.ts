// Mock data utilities for the DevBits application

// Current user
export function getCurrentUser() {
  return {
    name: "Alex Johnson",
    username: "alexj",
    avatar: "/placeholder.svg?height=128&width=128",
    bio: "Full Stack Developer passionate about React, Node.js, and building great user experiences. Sharing my coding journey and learning in public.",
    location: "San Francisco, CA",
    joinDate: "January 2023",
    website: "https://alexjohnson.dev",
    social: {
      twitter: "alexjdev",
      github: "alexjdev",
      linkedin: "alexjohnson",
    },
    stats: {
      bits: 42,
      followers: 156,
      following: 89,
      streak: 7,
    },
    skills: ["JavaScript", "React", "Node.js", "TypeScript", "GraphQL", "AWS"],
  }
}

// Bits for the timeline
export function getBits() {
  return [
    {
      id: "1",
      title: "Completed Advanced React Course",
      content:
        "Just finished Kent C. Dodds' Epic React course. Learned a ton about advanced patterns, performance optimization, and testing strategies. Highly recommend it to anyone looking to level up their React skills!",
      category: "Course",
      date: "2 hours ago",
      likes: 24,
      comments: 5,
      author: {
        name: "Alex Johnson",
        avatar: "/placeholder.svg?height=40&width=40",
      },
      tags: ["react", "javascript", "frontend", "learning"],
    },
    {
      id: "2",
      title: "Solved LeetCode Hard: Median of Two Sorted Arrays",
      content:
        "Finally cracked this one after several attempts. The key insight was using binary search to find the correct partition. Time complexity: O(log(min(m,n))). Check out my solution in the comments!",
      category: "LeetCode",
      date: "Yesterday",
      likes: 42,
      comments: 8,
      author: {
        name: "Alex Johnson",
        avatar: "/placeholder.svg?height=40&width=40",
      },
      tags: ["algorithms", "binary-search", "problem-solving"],
    },
    {
      id: "3",
      title: "Fixed Memory Leak in React App",
      content:
        "Discovered and fixed a memory leak in our production app caused by improper cleanup in useEffect hooks. Always remember to return a cleanup function when subscribing to external events or timers!",
      category: "Bug",
      date: "2 days ago",
      likes: 37,
      comments: 6,
      author: {
        name: "Alex Johnson",
        avatar: "/placeholder.svg?height=40&width=40",
      },
      tags: ["react", "debugging", "performance", "memory-management"],
    },
    {
      id: "4",
      title: "Launched My Personal Portfolio Website",
      content:
        "After weeks of work, I've finally launched my personal portfolio website! Built with Next.js, TypeScript, and Tailwind CSS. Features include dark mode, responsive design, and a custom blog. Check it out!",
      category: "Project",
      date: "1 week ago",
      likes: 89,
      comments: 12,
      author: {
        name: "Alex Johnson",
        avatar: "/placeholder.svg?height=40&width=40",
      },
      tags: ["portfolio", "next.js", "tailwind", "typescript"],
    },
    {
      id: "5",
      title: "Earned AWS Certified Developer Associate",
      content:
        "Passed the AWS Certified Developer Associate exam today! Studied for about 2 months using A Cloud Guru courses and hands-on practice. The exam was challenging but fair. Happy to share study resources if anyone's interested.",
      category: "Certification",
      date: "2 weeks ago",
      likes: 65,
      comments: 9,
      author: {
        name: "Alex Johnson",
        avatar: "/placeholder.svg?height=40&width=40",
      },
      tags: ["aws", "certification", "cloud", "career"],
    },
  ]
}

// Bits for the explore feed
export function getExploreBits() {
  return [
    {
      id: "e1",
      title: "Built a Real-time Collaborative Editor with WebSockets",
      content:
        "Just finished building a real-time collaborative code editor using WebSockets, React, and Node.js. Learned a lot about operational transforms and conflict resolution. Code is now open-source on GitHub!",
      category: "Project",
      date: "3 hours ago",
      likes: 128,
      comments: 23,
      trending: 95,
      author: {
        name: "Sarah Chen",
        avatar: "/placeholder.svg?height=40&width=40",
      },
      tags: ["websockets", "react", "node.js", "real-time"],
    },
    {
      id: "e2",
      title: "Optimized MongoDB Queries: 10x Performance Improvement",
      content:
        "Spent the weekend optimizing our MongoDB queries and achieved a 10x performance improvement! Key techniques: proper indexing, query restructuring, and using aggregation pipeline instead of multiple queries.",
      category: "Performance",
      date: "1 day ago",
      likes: 87,
      comments: 14,
      trending: 82,
      author: {
        name: "Michael Rodriguez",
        avatar: "/placeholder.svg?height=40&width=40",
      },
      tags: ["mongodb", "database", "performance", "optimization"],
    },
    {
      id: "e3",
      title: "Created a Custom React Hook for Form Validation",
      content:
        "Just published a new npm package with a custom React hook for form validation. It supports async validation, conditional fields, and has zero dependencies. Already has 500+ downloads in the first week!",
      category: "Open Source",
      date: "2 days ago",
      likes: 156,
      comments: 31,
      trending: 90,
      author: {
        name: "Emily Taylor",
        avatar: "/placeholder.svg?height=40&width=40",
      },
      tags: ["react", "hooks", "form-validation", "npm"],
    },
    {
      id: "e4",
      title: "Implemented CI/CD Pipeline with GitHub Actions",
      content:
        "Set up a complete CI/CD pipeline using GitHub Actions for our team's project. Now we have automated testing, linting, and deployment to staging and production environments. Huge time-saver!",
      category: "DevOps",
      date: "3 days ago",
      likes: 92,
      comments: 17,
      trending: 75,
      author: {
        name: "David Kim",
        avatar: "/placeholder.svg?height=40&width=40",
      },
      tags: ["ci-cd", "github-actions", "devops", "automation"],
    },
    {
      id: "e5",
      title: "Solved Project Euler Problem #67: Maximum Path Sum II",
      content:
        "Finally solved Project Euler Problem #67 using dynamic programming. The key insight was to work from the bottom up, calculating the maximum possible sum at each position. Solution runs in O(n) time!",
      category: "Algorithm",
      date: "4 days ago",
      likes: 73,
      comments: 12,
      trending: 65,
      author: {
        name: "Priya Patel",
        avatar: "/placeholder.svg?height=40&width=40",
      },
      tags: ["algorithms", "dynamic-programming", "project-euler", "problem-solving"],
    },
    {
      id: "e6",
      title: "Built a Neural Network from Scratch in Python",
      content:
        "Just completed building a neural network from scratch in Python using only NumPy. Implemented backpropagation, various activation functions, and trained it on the MNIST dataset with 97% accuracy!",
      category: "Machine Learning",
      date: "5 days ago",
      likes: 215,
      comments: 42,
      trending: 98,
      author: {
        name: "James Wilson",
        avatar: "/placeholder.svg?height=40&width=40",
      },
      tags: ["machine-learning", "neural-networks", "python", "numpy"],
    },
  ]
}

// Stats for the bit graph
export function getBitStats() {
  return {
    totalBits: 42,
    totalLikes: 1247,
    currentStreak: 7,
    longestStreak: 14,
    bitGrowth: 23,
    likeGrowth: 35,
    categoryDistribution: {
      Course: 12,
      LeetCode: 15,
      Project: 8,
      Bug: 5,
      Article: 2,
    },
    topTags: [
      { name: "javascript", count: 18 },
      { name: "react", count: 15 },
      { name: "algorithms", count: 12 },
      { name: "node.js", count: 8 },
      { name: "typescript", count: 7 },
    ],
  }
}
