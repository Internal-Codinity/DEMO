"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { Search, Moon, Sun, Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useTheme } from "next-themes"
import { cn } from "@/lib/utils"

export function Header() {
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)
  const [isSearchOpen, setIsSearchOpen] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  // Prevent hydration mismatch
  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return (
      <header className="border-b border-primary/10 backdrop-blur-md bg-background/40 py-4 px-6 sticky top-0 z-50">
        <div className="container mx-auto flex items-center justify-between">
          <h1 className="text-2xl font-display bg-clip-text text-transparent bg-gradient-to-r from-primary to-purple-500">
            DevWorld
          </h1>
          <div className="w-10 h-10"></div> {/* Placeholder for theme toggle */}
        </div>
      </header>
    )
  }

  return (
    <header className="border-b border-primary/10 backdrop-blur-md bg-background/40 py-4 px-6 sticky top-0 z-50">
      <div className="container mx-auto flex items-center justify-between">
        <div className="flex items-center gap-2">
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-2xl font-display bg-clip-text text-transparent bg-gradient-to-r from-primary to-purple-500"
          >
            DevWorld
          </motion.h1>
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="hidden md:inline-block text-sm text-muted-foreground italic"
          >
            Explore the Tech Universe
          </motion.span>
        </div>

        <div className="flex items-center gap-4">
          {/* Search bar - desktop */}
          <div
            className={cn(
              "relative max-w-sm hidden md:flex transition-all duration-300 ease-in-out",
              isSearchOpen ? "w-[300px]" : "w-[200px]",
            )}
          >
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Search nodes..."
              className="pl-8 pr-4 bg-background/50 border-primary/20 focus:border-primary/50 transition-all"
              onFocus={() => setIsSearchOpen(true)}
              onBlur={() => setIsSearchOpen(false)}
            />
          </div>

          {/* Search button - mobile */}
          <Button variant="ghost" size="icon" className="md:hidden">
            <Search className="h-5 w-5" />
            <span className="sr-only">Search</span>
          </Button>

          {/* Theme toggle */}
          <motion.div whileTap={{ scale: 0.9 }} whileHover={{ scale: 1.1 }}>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="rounded-full bg-background/50 border border-primary/10 shadow-glow"
            >
              {theme === "dark" ? (
                <Sun className="h-[1.2rem] w-[1.2rem] text-yellow-400" />
              ) : (
                <Moon className="h-[1.2rem] w-[1.2rem] text-slate-900" />
              )}
              <span className="sr-only">Toggle theme</span>
            </Button>
          </motion.div>

          {/* Mobile menu button */}
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            <span className="sr-only">Menu</span>
          </Button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden container mx-auto mt-4 pb-4"
          >
            <div className="relative">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search nodes..."
                className="pl-8 pr-4 bg-background/50 border-primary/20"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}

// Import AnimatePresence for mobile menu animation
import { AnimatePresence } from "framer-motion"
