"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useTheme } from "next-themes"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Search, User, Settings, HelpCircle, LogOut, X, Code, FileCode, Filter, Moon, Sun, Monitor } from "lucide-react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Separator } from "@/components/ui/separator"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { NotificationsDialog } from "@/components/notifications-dialog"
import { MessagesPopover } from "@/components/messages-popover"
import { showNotification } from "@/lib/utils/notifications"

export default function Header() {
  const pathname = usePathname()
  const [searchOpen, setSearchOpen] = useState(false)
  const [advancedSearchOpen, setAdvancedSearchOpen] = useState(false)
  const [notificationsOpen, setNotificationsOpen] = useState(false)
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  // After mounting, we can safely show the UI that depends on the theme
  useEffect(() => {
    setMounted(true)
  }, [])

  // Handle keyboard shortcut for search
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Windows/Command + K shortcut
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault()
        setAdvancedSearchOpen(true)
      }
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [])

  // Get page title based on pathname
  const getPageTitle = () => {
    if (pathname === "/" || pathname === "/home") return "Home"

    const segments = pathname.split("/").filter(Boolean)
    if (segments.length === 0) return "Home"

    // Handle nested routes
    if (segments.length > 1) {
      // For legal pages
      if (segments[0] === "legal") {
        const legalPageTitles: Record<string, string> = {
          privacy: "Privacy Policy",
          terms: "Terms & Conditions",
          cookies: "Cookie Policy",
          "data-requests": "Data Requests",
        }
        return legalPageTitles[segments[1]] || segments[1].charAt(0).toUpperCase() + segments[1].slice(1)
      }

      // For other nested routes
      return segments[segments.length - 1].charAt(0).toUpperCase() + segments[segments.length - 1].slice(1)
    }

    return segments[0].charAt(0).toUpperCase() + segments[0].slice(1)
  }

  const handleThemeChange = (newTheme: string) => {
    setTheme(newTheme)
    showNotification({
      title: "Theme Changed",
      description: `Theme has been changed to ${newTheme.charAt(0).toUpperCase() + newTheme.slice(1)} mode.`,
      type: "info",
    })
  }

  return (
    <header className="sticky top-0 z-30 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        <div className="hidden md:block">
          <h1 className="text-xl font-semibold">{getPageTitle()}</h1>
        </div>

        <div className="flex md:hidden items-center">
          <Link href="/home" className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-md bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
              <code className="text-white font-bold">{"</>"}</code>
            </div>
            <span className="font-bold text-xl">DevBits</span>
          </Link>
        </div>

        <div className="flex items-center gap-4">
          {/* Advanced Search Dialog */}
          <Dialog open={advancedSearchOpen} onOpenChange={setAdvancedSearchOpen}>
            <DialogContent className="sm:max-w-[600px]">
              <DialogHeader>
                <DialogTitle>Advanced Search</DialogTitle>
              </DialogHeader>
              <div className="mt-4 space-y-4">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input placeholder="Search DevBits..." className="pl-10 pr-20" autoFocus />
                  <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-1">
                    <kbd className="pointer-events-none inline-flex h-5 select-none items-center gap-1 rounded border bg-muted px-1.5 font-mono text-[10px] font-medium text-muted-foreground">
                      <span className="text-xs">⌘</span>K
                    </kbd>
                  </div>
                </div>

                <Tabs defaultValue="syntax" className="w-full">
                  <TabsList className="grid w-full grid-cols-4">
                    <TabsTrigger value="syntax">Syntax</TabsTrigger>
                    <TabsTrigger value="filters">Filters</TabsTrigger>
                    <TabsTrigger value="saved">Saved</TabsTrigger>
                    <TabsTrigger value="history">History</TabsTrigger>
                  </TabsList>
                </Tabs>

                <Separator />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h3 className="text-sm font-medium mb-2 flex items-center gap-2">
                      <Code className="h-4 w-4" />
                      Search Syntax
                    </h3>
                    <div className="space-y-2 text-sm">
                      <p>
                        <code className="bg-muted px-1 py-0.5 rounded">in:title</code> Search in titles only
                      </p>
                      <p>
                        <code className="bg-muted px-1 py-0.5 rounded">author:username</code> Filter by author
                      </p>
                      <p>
                        <code className="bg-muted px-1 py-0.5 rounded">category:course</code> Filter by category
                      </p>
                      <p>
                        <code className="bg-muted px-1 py-0.5 rounded">tag:react</code> Filter by tag
                      </p>
                      <p>
                        <code className="bg-muted px-1 py-0.5 rounded">created:&gt;2023-01-01</code> By creation date
                      </p>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-sm font-medium mb-2 flex items-center gap-2">
                      <Filter className="h-4 w-4" />
                      Quick Filters
                    </h3>
                    <div className="space-y-2">
                      <div className="flex items-center space-x-2">
                        <Checkbox id="filter-bits" />
                        <Label htmlFor="filter-bits" className="text-sm">
                          Bits
                        </Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Checkbox id="filter-users" />
                        <Label htmlFor="filter-users" className="text-sm">
                          Users
                        </Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Checkbox id="filter-tags" />
                        <Label htmlFor="filter-tags" className="text-sm">
                          Tags
                        </Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Checkbox id="filter-my-content" />
                        <Label htmlFor="filter-my-content" className="text-sm">
                          My Content Only
                        </Label>
                      </div>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-sm font-medium mb-2 flex items-center gap-2">
                    <FileCode className="h-4 w-4" />
                    Example Searches
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm">
                    <Button variant="outline" size="sm" className="justify-start">
                      <code>{"author:alexj tag:react"}</code>
                    </Button>
                    <Button variant="outline" size="sm" className="justify-start">
                      <code>{"category:leetcode in:title sort:likes"}</code>
                    </Button>
                    <Button variant="outline" size="sm" className="justify-start">
                      <code>{"created:>2023-06-01 tag:typescript"}</code>
                    </Button>
                    <Button variant="outline" size="sm" className="justify-start">
                      <code>{"is:popular category:project"}</code>
                    </Button>
                  </div>
                </div>

                <div className="flex justify-between items-center text-xs text-muted-foreground pt-2">
                  <div className="flex items-center gap-4">
                    <Link href="/search/syntax" className="hover:underline">
                      Search syntax
                    </Link>
                    <Link href="/search/advanced" className="hover:underline">
                      Advanced tips
                    </Link>
                  </div>
                  <p>Press Enter to search</p>
                </div>
              </div>
            </DialogContent>
          </Dialog>

          {/* Simple Search */}
          {searchOpen ? (
            <div className="relative animate-fade-in">
              <Input
                type="search"
                placeholder="Search..."
                className="w-full md:w-[300px] pl-10"
                autoFocus
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    // Handle search submission
                    setSearchOpen(false)
                  }
                }}
              />
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Button
                variant="ghost"
                size="icon"
                className="absolute right-1 top-1/2 -translate-y-1/2"
                onClick={() => setSearchOpen(false)}
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
          ) : (
            <Button
              variant="outline"
              className="hidden md:flex items-center gap-2 text-muted-foreground"
              onClick={() => setSearchOpen(true)}
            >
              <Search className="h-4 w-4" />
              <span>Search...</span>
              <div className="hidden md:flex items-center gap-1 ml-2">
                <kbd className="pointer-events-none inline-flex h-5 select-none items-center gap-1 rounded border bg-muted px-1.5 font-mono text-[10px] font-medium text-muted-foreground">
                  <span className="text-xs">⌘</span>K
                </kbd>
              </div>
            </Button>
          )}

          {/* Notifications */}
          <NotificationsDialog />

          {/* Messages */}
          <MessagesPopover />

          {/* Theme Toggle */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="relative">
                {mounted && theme === "light" && <Sun className="h-5 w-5 transition-all" />}
                {mounted && theme === "dark" && <Moon className="h-5 w-5 transition-all" />}
                {mounted && theme === "system" && <Monitor className="h-5 w-5 transition-all" />}
                {!mounted && <Sun className="h-5 w-5" />}
                <span className="sr-only">Toggle theme</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={() => handleThemeChange("light")} className="cursor-pointer">
                <Sun className="mr-2 h-4 w-4" />
                <span>Light</span>
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => handleThemeChange("dark")} className="cursor-pointer">
                <Moon className="mr-2 h-4 w-4" />
                <span>Dark</span>
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => handleThemeChange("system")} className="cursor-pointer">
                <Monitor className="mr-2 h-4 w-4" />
                <span>System</span>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          {/* User Menu */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="rounded-full">
                <Avatar className="h-8 w-8">
                  <AvatarImage src="/placeholder.svg?height=32&width=32" />
                  <AvatarFallback>AJ</AvatarFallback>
                </Avatar>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel>My Account</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuGroup>
                <DropdownMenuItem asChild>
                  <Link href="/profile" className="cursor-pointer">
                    <User className="mr-2 h-4 w-4" />
                    <span>Profile</span>
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/settings" className="cursor-pointer">
                    <Settings className="mr-2 h-4 w-4" />
                    <span>Settings</span>
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/support" className="cursor-pointer">
                    <HelpCircle className="mr-2 h-4 w-4" />
                    <span>Support</span>
                  </Link>
                </DropdownMenuItem>
              </DropdownMenuGroup>
              <DropdownMenuSeparator />
              <DropdownMenuItem asChild>
                <Link href="/auth/logout" className="cursor-pointer">
                  <LogOut className="mr-2 h-4 w-4" />
                  <span>Log out</span>
                </Link>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  )
}
