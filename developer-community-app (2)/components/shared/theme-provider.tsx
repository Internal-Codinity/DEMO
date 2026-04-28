"use client"

import type React from "react"

import { createContext, useContext, useEffect, useState } from "react"

interface ThemeConfig {
  mode: "light" | "dark" | "system"
  primaryColor: string
  secondaryColor: string
  accentColor: string
  backgroundColor: string
  textColor: string
  borderRadius: number
  fontSize: number
  fontFamily: string
  spacing: number
  animations: boolean
  shadows: boolean
  gradients: boolean
}

interface ThemeContextType {
  theme: ThemeConfig
  setTheme: (theme: ThemeConfig) => void
  applyTheme: (theme: ThemeConfig) => void
}

const defaultTheme: ThemeConfig = {
  mode: "system",
  primaryColor: "#3b82f6",
  secondaryColor: "#64748b",
  accentColor: "#10b981",
  backgroundColor: "#ffffff",
  textColor: "#0f172a",
  borderRadius: 8,
  fontSize: 14,
  fontFamily: "Inter",
  spacing: 16,
  animations: true,
  shadows: true,
  gradients: false,
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined)

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<ThemeConfig>(defaultTheme)

  const applyTheme = (themeConfig: ThemeConfig) => {
    const root = document.documentElement
    root.style.setProperty("--primary", themeConfig.primaryColor)
    root.style.setProperty("--secondary", themeConfig.secondaryColor)
    root.style.setProperty("--accent", themeConfig.accentColor)
    root.style.setProperty("--background", themeConfig.backgroundColor)
    root.style.setProperty("--foreground", themeConfig.textColor)
    root.style.setProperty("--radius", `${themeConfig.borderRadius}px`)
    root.style.setProperty("--font-size", `${themeConfig.fontSize}px`)
    root.style.setProperty("--font-family", themeConfig.fontFamily)
    root.style.setProperty("--spacing", `${themeConfig.spacing}px`)

    if (themeConfig.mode === "dark") {
      document.documentElement.classList.add("dark")
    } else if (themeConfig.mode === "light") {
      document.documentElement.classList.remove("dark")
    }
  }

  useEffect(() => {
    const savedTheme = localStorage.getItem("community-theme")
    if (savedTheme) {
      const parsedTheme = JSON.parse(savedTheme)
      setTheme(parsedTheme)
      applyTheme(parsedTheme)
    }
  }, [])

  return <ThemeContext.Provider value={{ theme, setTheme, applyTheme }}>{children}</ThemeContext.Provider>
}

export function useTheme() {
  const context = useContext(ThemeContext)
  if (context === undefined) {
    throw new Error("useTheme must be used within a ThemeProvider")
  }
  return context
}
