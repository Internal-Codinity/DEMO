export interface Message {
  id: string
  content: string
  timestamp: string
  user: {
    id: string
    name: string
    avatar: string
  }
}

const rustMessages: Message[] = [
  {
    id: "msg1",
    content: "Has anyone tried implementing the ownership visualizer we discussed last week?",
    timestamp: "Today at 9:30 AM",
    user: {
      id: "user1",
      name: "Alice Chen",
      avatar: "/placeholder.svg?height=32&width=32",
    },
  },
  {
    id: "msg2",
    content:
      "I've started working on it! The borrow checker visualization is tricky, but I think I've got a good approach using animated lifetimes.",
    timestamp: "Today at 9:45 AM",
    user: {
      id: "user2",
      name: "Bob Smith",
      avatar: "/placeholder.svg?height=32&width=32",
    },
  },
  {
    id: "msg3",
    content:
      "That sounds awesome! Would you mind sharing your code? I'd love to see how you're handling the lifetime animations.",
    timestamp: "Today at 10:02 AM",
    user: {
      id: "user3",
      name: "Charlie Davis",
      avatar: "/placeholder.svg?height=32&width=32",
    },
  },
  {
    id: "msg4",
    content:
      "Sure thing! Here's a snippet of how I'm tracking the references:\n```rust\nfn visualize_borrows<'a>(references: &'a Vec<&'a str>) {\n    // Animation logic here\n}```",
    timestamp: "Today at 10:15 AM",
    user: {
      id: "user2",
      name: "Bob Smith",
      avatar: "/placeholder.svg?height=32&width=32",
    },
  },
  {
    id: "msg5",
    content: "I'm planning to host a workshop on Rust memory visualization next Friday. Anyone interested?",
    timestamp: "Today at 10:30 AM",
    user: {
      id: "user1",
      name: "Alice Chen",
      avatar: "/placeholder.svg?height=32&width=32",
    },
  },
]

const cliMessages: Message[] = [
  {
    id: "msg1",
    content:
      "Today's challenge: Write a bash script that finds all files modified in the last 24 hours and creates a backup.",
    timestamp: "Today at 8:00 AM",
    user: {
      id: "user4",
      name: "David Wang",
      avatar: "/placeholder.svg?height=32&width=32",
    },
  },
  {
    id: "msg2",
    content: "Here's my solution:\n```bash\n#!/bin/bash\nfind . -type f -mtime -1 -exec cp {} {}.backup \\;\n```",
    timestamp: "Today at 8:30 AM",
    user: {
      id: "user5",
      name: "Eva Rodriguez",
      avatar: "/placeholder.svg?height=32&width=32",
    },
  },
  {
    id: "msg3",
    content: "Nice! But you might want to add a timestamp to avoid overwriting previous backups.",
    timestamp: "Today at 8:45 AM",
    user: {
      id: "user6",
      name: "Frank Johnson",
      avatar: "/placeholder.svg?height=32&width=32",
    },
  },
  {
    id: "msg4",
    content:
      "Good point! Updated version:\n```bash\n#!/bin/bash\nTIMESTAMP=$(date +%Y%m%d_%H%M%S)\nfind . -type f -mtime -1 -exec cp {} {}.backup_$TIMESTAMP \\;\n```",
    timestamp: "Today at 9:00 AM",
    user: {
      id: "user5",
      name: "Eva Rodriguez",
      avatar: "/placeholder.svg?height=32&width=32",
    },
  },
  {
    id: "msg5",
    content: "Perfect! Don't forget to submit your solution to the leaderboard before midnight.",
    timestamp: "Today at 9:15 AM",
    user: {
      id: "user4",
      name: "David Wang",
      avatar: "/placeholder.svg?height=32&width=32",
    },
  },
]

const cpMessages: Message[] = [
  {
    id: "msg1",
    content:
      "This week's hard problem: Given an array of integers, find the longest subsequence such that the difference between adjacent elements is either 0 or 1.",
    timestamp: "Yesterday at 3:00 PM",
    user: {
      id: "user7",
      name: "Grace Kim",
      avatar: "/placeholder.svg?height=32&width=32",
    },
  },
  {
    id: "msg2",
    content:
      "I think we can solve this with dynamic programming. Let dp[i] be the length of the longest valid subsequence ending at index i.",
    timestamp: "Yesterday at 3:30 PM",
    user: {
      id: "user8",
      name: "Henry Patel",
      avatar: "/placeholder.svg?height=32&width=32",
    },
  },
  {
    id: "msg3",
    content:
      "That's a good approach. For each element, we need to check all previous elements and update dp[i] if the difference is 0 or 1.",
    timestamp: "Yesterday at 4:00 PM",
    user: {
      id: "user9",
      name: "Ivy Zhang",
      avatar: "/placeholder.svg?height=32&width=32",
    },
  },
  {
    id: "msg4",
    content: "Time complexity would be O(n²) with this approach. I wonder if we can optimize it further?",
    timestamp: "Yesterday at 4:15 PM",
    user: {
      id: "user8",
      name: "Henry Patel",
      avatar: "/placeholder.svg?height=32&width=32",
    },
  },
  {
    id: "msg5",
    content:
      "Actually, I think we can use a map to store the longest subsequence ending with each value. That would give us O(n) time complexity.",
    timestamp: "Yesterday at 4:30 PM",
    user: {
      id: "user7",
      name: "Grace Kim",
      avatar: "/placeholder.svg?height=32&width=32",
    },
  },
]

const messagesByCommunity: Record<string, Message[]> = {
  "rust-visualizations": rustMessages,
  "daily-cli-coding": cliMessages,
  "cp-hard-questions": cpMessages,
}

export function getCommunityMessages(communityId: string): Message[] {
  return messagesByCommunity[communityId] || []
}
