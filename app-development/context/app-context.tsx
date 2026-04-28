"use client"

import { createContext, useContext, useState, type ReactNode } from "react"

interface AppContextType {
  // Theme
  isDarkMode: boolean
  toggleDarkMode: () => void

  // Notifications
  hasUnreadNotifications: boolean
  notificationCount: number
  markNotificationsAsRead: () => void

  // Search
  searchQuery: string
  setSearchQuery: (query: string) => void
  isSearchModalOpen: boolean
  setSearchModalOpen: (open: boolean) => void

  // Auth
  isLoggedIn: boolean
  setIsLoggedIn: (loggedIn: boolean) => void
  isLoginModalOpen: boolean
  setLoginModalOpen: (open: boolean) => void
  isSignupModalOpen: boolean
  setSignupModalOpen: (open: boolean) => void

  // Tech Stacks
  selectedTechStacks: string[]
  toggleTechStack: (techStackId: string) => void
  clearTechStacks: () => void

  // Livestream
  isGoingLive: boolean
  setGoingLive: (live: boolean) => void
}

const AppContext = createContext<AppContextType | undefined>(undefined)

export function AppProvider({ children }: { children: ReactNode }) {
  // Theme
  const [isDarkMode, setIsDarkMode] = useState(false)

  // Notifications
  const [hasUnreadNotifications, setHasUnreadNotifications] = useState(true)
  const [notificationCount, setNotificationCount] = useState(5)

  // Search
  const [searchQuery, setSearchQuery] = useState("")
  const [isSearchModalOpen, setSearchModalOpen] = useState(false)

  // Auth
  const [isLoggedIn, setIsLoggedIn] = useState(true)
  const [isLoginModalOpen, setLoginModalOpen] = useState(false)
  const [isSignupModalOpen, setSignupModalOpen] = useState(false)

  // Tech Stacks
  const [selectedTechStacks, setSelectedTechStacks] = useState<string[]>([])

  // Livestream
  const [isGoingLive, setGoingLive] = useState(false)

  const toggleDarkMode = () => {
    setIsDarkMode((prev) => !prev)
    // Toggle the class on the document element
    if (typeof document !== "undefined") {
      document.documentElement.classList.toggle("dark")
    }
  }

  const markNotificationsAsRead = () => {
    setHasUnreadNotifications(false)
    setNotificationCount(0)
  }

  const toggleTechStack = (techStackId: string) => {
    setSelectedTechStacks((prev) =>
      prev.includes(techStackId) ? prev.filter((id) => id !== techStackId) : [...prev, techStackId],
    )
  }

  const clearTechStacks = () => {
    setSelectedTechStacks([])
  }

  return (
    <AppContext.Provider
      value={{
        // Theme
        isDarkMode,
        toggleDarkMode,

        // Notifications
        hasUnreadNotifications,
        notificationCount,
        markNotificationsAsRead,

        // Search
        searchQuery,
        setSearchQuery,
        isSearchModalOpen,
        setSearchModalOpen,

        // Auth
        isLoggedIn,
        setIsLoggedIn,
        isLoginModalOpen,
        setLoginModalOpen,
        isSignupModalOpen,
        setSignupModalOpen,

        // Tech Stacks
        selectedTechStacks,
        toggleTechStack,
        clearTechStacks,

        // Livestream
        isGoingLive,
        setGoingLive,
      }}
    >
      {children}
    </AppContext.Provider>
  )
}

// Add the missing useAppContext hook
export function useAppContext() {
  const context = useContext(AppContext)
  if (context === undefined) {
    throw new Error("useAppContext must be used within an AppProvider")
  }
  return context
}
