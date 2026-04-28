export const streakData = [
  {
    id: "streak1",
    userId: "user1",
    username: "sarahcodes",
    currentStreak: 28,
    longestStreak: 42,
    totalDays: 78,
    lastActiveDate: "2024-05-13",
    calendar: [
      { date: "2024-05-13", status: "active", logCount: 2 },
      { date: "2024-05-12", status: "active", logCount: 1 },
      { date: "2024-05-11", status: "active", logCount: 3 },
      { date: "2024-05-10", status: "active", logCount: 1 },
      { date: "2024-05-09", status: "active", logCount: 2 },
      { date: "2024-05-08", status: "active", logCount: 1 },
      { date: "2024-05-07", status: "active", logCount: 4 },
      // Last 30 days would continue here
    ],
    streakHistory: [
      { startDate: "2024-04-16", endDate: "2024-05-13", duration: 28 },
      { startDate: "2024-02-15", endDate: "2024-03-28", duration: 42 },
      { startDate: "2024-01-03", endDate: "2024-01-10", duration: 8 },
    ],
    challenges: [
      {
        id: "challenge1",
        name: "30 Days of Coding",
        progress: 28,
        target: 30,
        startDate: "2024-04-16",
        endDate: "2024-05-15",
      },
      {
        id: "challenge2",
        name: "100 Days of Open Source",
        progress: 45,
        target: 100,
        startDate: "2024-03-01",
        endDate: "2024-06-08",
      },
    ],
    partners: [
      {
        userId: "user2",
        username: "alexdev",
        avatar: "/placeholder.svg?height=40&width=40&text=AR",
        currentStreak: 15,
      },
      {
        userId: "user3",
        username: "mayacodes",
        avatar: "/placeholder.svg?height=40&width=40&text=MJ",
        currentStreak: 22,
      },
    ],
  },
  {
    id: "streak2",
    userId: "user2",
    username: "alexdev",
    currentStreak: 15,
    longestStreak: 30,
    totalDays: 52,
    lastActiveDate: "2024-05-13",
    calendar: [
      { date: "2024-05-13", status: "active", logCount: 1 },
      { date: "2024-05-12", status: "active", logCount: 2 },
      { date: "2024-05-11", status: "active", logCount: 1 },
      { date: "2024-05-10", status: "active", logCount: 3 },
      { date: "2024-05-09", status: "active", logCount: 1 },
      { date: "2024-05-08", status: "active", logCount: 2 },
      { date: "2024-05-07", status: "active", logCount: 1 },
      // Last 30 days would continue here
    ],
    streakHistory: [
      { startDate: "2024-04-29", endDate: "2024-05-13", duration: 15 },
      { startDate: "2024-03-01", endDate: "2024-03-30", duration: 30 },
      { startDate: "2024-01-15", endDate: "2024-01-22", duration: 7 },
    ],
    challenges: [
      {
        id: "challenge3",
        name: "60 Days of UI Design",
        progress: 15,
        target: 60,
        startDate: "2024-04-29",
        endDate: "2024-06-27",
      },
    ],
    partners: [
      {
        userId: "user1",
        username: "sarahcodes",
        avatar: "/placeholder.svg?height=40&width=40&text=SC",
        currentStreak: 28,
      },
    ],
  },
]
