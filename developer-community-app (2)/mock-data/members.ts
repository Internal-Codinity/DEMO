export interface Member {
  id: string
  name: string
  avatar: string
  role: string
  joinedDate: string
  isAdmin: boolean
  isModerator: boolean
}

const rustMembers: Member[] = [
  {
    id: "user1",
    name: "Alice Chen",
    avatar: "/placeholder.svg?height=40&width=40",
    role: "Rust Developer",
    joinedDate: "Jan 15, 2023",
    isAdmin: true,
    isModerator: false,
  },
  {
    id: "user2",
    name: "Bob Smith",
    avatar: "/placeholder.svg?height=40&width=40",
    role: "Graphics Engineer",
    joinedDate: "Feb 3, 2023",
    isAdmin: false,
    isModerator: true,
  },
  {
    id: "user3",
    name: "Charlie Davis",
    avatar: "/placeholder.svg?height=40&width=40",
    role: "Systems Programmer",
    joinedDate: "Mar 22, 2023",
    isAdmin: false,
    isModerator: false,
  },
  {
    id: "user10",
    name: "Diana Lee",
    avatar: "/placeholder.svg?height=40&width=40",
    role: "Rust Enthusiast",
    joinedDate: "Apr 10, 2023",
    isAdmin: false,
    isModerator: false,
  },
  {
    id: "user11",
    name: "Ethan Wilson",
    avatar: "/placeholder.svg?height=40&width=40",
    role: "Game Developer",
    joinedDate: "May 5, 2023",
    isAdmin: false,
    isModerator: false,
  },
]

const cliMembers: Member[] = [
  {
    id: "user4",
    name: "David Wang",
    avatar: "/placeholder.svg?height=40&width=40",
    role: "DevOps Engineer",
    joinedDate: "Dec 10, 2022",
    isAdmin: true,
    isModerator: false,
  },
  {
    id: "user5",
    name: "Eva Rodriguez",
    avatar: "/placeholder.svg?height=40&width=40",
    role: "Linux Administrator",
    joinedDate: "Jan 20, 2023",
    isAdmin: false,
    isModerator: true,
  },
  {
    id: "user6",
    name: "Frank Johnson",
    avatar: "/placeholder.svg?height=40&width=40",
    role: "Shell Scripting Expert",
    joinedDate: "Feb 15, 2023",
    isAdmin: false,
    isModerator: false,
  },
  {
    id: "user12",
    name: "Grace Taylor",
    avatar: "/placeholder.svg?height=40&width=40",
    role: "Automation Engineer",
    joinedDate: "Mar 3, 2023",
    isAdmin: false,
    isModerator: false,
  },
  {
    id: "user13",
    name: "Henry Brown",
    avatar: "/placeholder.svg?height=40&width=40",
    role: "CLI Enthusiast",
    joinedDate: "Apr 22, 2023",
    isAdmin: false,
    isModerator: false,
  },
]

const cpMembers: Member[] = [
  {
    id: "user7",
    name: "Grace Kim",
    avatar: "/placeholder.svg?height=40&width=40",
    role: "Competitive Programmer",
    joinedDate: "Nov 5, 2022",
    isAdmin: true,
    isModerator: false,
  },
  {
    id: "user8",
    name: "Henry Patel",
    avatar: "/placeholder.svg?height=40&width=40",
    role: "Algorithm Specialist",
    joinedDate: "Dec 15, 2022",
    isAdmin: false,
    isModerator: true,
  },
  {
    id: "user9",
    name: "Ivy Zhang",
    avatar: "/placeholder.svg?height=40&width=40",
    role: "Data Structures Expert",
    joinedDate: "Jan 10, 2023",
    isAdmin: false,
    isModerator: false,
  },
  {
    id: "user14",
    name: "Jack Miller",
    avatar: "/placeholder.svg?height=40&width=40",
    role: "Problem Solver",
    joinedDate: "Feb 28, 2023",
    isAdmin: false,
    isModerator: false,
  },
  {
    id: "user15",
    name: "Karen Thomas",
    avatar: "/placeholder.svg?height=40&width=40",
    role: "CP Enthusiast",
    joinedDate: "Mar 15, 2023",
    isAdmin: false,
    isModerator: false,
  },
]

const membersByCommunity: Record<string, Member[]> = {
  "rust-visualizations": rustMembers,
  "daily-cli-coding": cliMembers,
  "cp-hard-questions": cpMembers,
}

export function getCommunityMembers(communityId: string): Member[] {
  return membersByCommunity[communityId] || []
}
