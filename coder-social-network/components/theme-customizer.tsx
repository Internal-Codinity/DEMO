"use client"

import { useState, useEffect } from "react"
import { useTheme } from "next-themes"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { Separator } from "@/components/ui/separator"
import { Badge } from "@/components/ui/badge"
import { Palette, Sun, Moon, Monitor, Type, Zap, Contrast, Accessibility, Paintbrush, Settings } from "lucide-react"
import { showNotification } from "@/lib/utils/notifications"

const colorPresets = [
  { name: "Purple", value: "purple", color: "hsl(262, 83%, 58%)" },
  { name: "Blue", value: "blue", color: "hsl(221, 83%, 53%)" },
  { name: "Green", value: "green", color: "hsl(142, 76%, 36%)" },
  { name: "Orange", value: "orange", color: "hsl(25, 95%, 53%)" },
  { name: "Red", value: "red", color: "hsl(0, 84%, 60%)" },
  { name: "Pink", value: "pink", color: "hsl(336, 75%, 40%)" },
  { name: "Indigo", value: "indigo", color: "hsl(239, 84%, 67%)" },
  { name: "Teal", value: "teal", color: "hsl(173, 80%, 40%)" },
]

const fontSizes = [
  { name: "Small", value: "small", scale: 0.875 },
  { name: "Medium", value: "medium", scale: 1 },
  { name: "Large", value: "large", scale: 1.125 },
  { name: "Extra Large", value: "xl", scale: 1.25 },
]

const animations = [
  { name: "None", value: "none", description: "No animations" },
  { name: "Reduced", value: "reduced", description: "Minimal animations" },
  { name: "Normal", value: "normal", description: "Standard animations" },
  { name: "Enhanced", value: "enhanced", description: "Rich animations" },
]

export function ThemeCustomizer() {
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)
  const [primaryColor, setPrimaryColor] = useState("purple")
  const [fontSize, setFontSize] = useState("medium")
  const [animationLevel, setAnimationLevel] = useState("normal")
  const [highContrast, setHighContrast] = useState(false)
  const [reducedMotion, setReducedMotion] = useState(false)
  const [compactMode, setCompactMode] = useState(false)
  const [borderRadius, setBorderRadius] = useState([8])
  const [spacing, setSpacing] = useState([16])

  useEffect(() => {
    setMounted(true)
    // Load saved preferences
    const savedPrefs = localStorage.getItem("theme-preferences")
    if (savedPrefs) {
      const prefs = JSON.parse(savedPrefs)
      setPrimaryColor(prefs.primaryColor || "purple")
      setFontSize(prefs.fontSize || "medium")
      setAnimationLevel(prefs.animationLevel || "normal")
      setHighContrast(prefs.highContrast || false)
      setReducedMotion(prefs.reducedMotion || false)
      setCompactMode(prefs.compactMode || false)
      setBorderRadius(prefs.borderRadius || [8])
      setSpacing(prefs.spacing || [16])
    }
  }, [])

  const savePreferences = () => {
    const prefs = {
      primaryColor,
      fontSize,
      animationLevel,
      highContrast,
      reducedMotion,
      compactMode,
      borderRadius,
      spacing,
    }
    localStorage.setItem("theme-preferences", JSON.stringify(prefs))
    applyCustomizations()
    showNotification({
      title: "Theme Updated",
      description: "Your customizations have been applied.",
      type: "success",
    })
  }

  const resetToDefaults = () => {
    setPrimaryColor("purple")
    setFontSize("medium")
    setAnimationLevel("normal")
    setHighContrast(false)
    setReducedMotion(false)
    setCompactMode(false)
    setBorderRadius([8])
    setSpacing([16])
    localStorage.removeItem("theme-preferences")
    applyCustomizations()
    showNotification({
      title: "Reset Complete",
      description: "Theme has been reset to defaults.",
      type: "info",
    })
  }

  const applyCustomizations = () => {
    const root = document.documentElement

    // Apply primary color
    const selectedColor = colorPresets.find((c) => c.value === primaryColor)
    if (selectedColor) {
      root.style.setProperty("--primary", selectedColor.color)
    }

    // Apply font size
    const selectedFontSize = fontSizes.find((f) => f.value === fontSize)
    if (selectedFontSize) {
      root.style.setProperty("--font-scale", selectedFontSize.scale.toString())
    }

    // Apply border radius
    root.style.setProperty("--radius", `${borderRadius[0]}px`)

    // Apply spacing
    root.style.setProperty("--spacing-scale", `${spacing[0] / 16}`)

    // Apply accessibility settings
    if (highContrast) {
      root.classList.add("high-contrast")
    } else {
      root.classList.remove("high-contrast")
    }

    if (reducedMotion) {
      root.classList.add("reduce-motion")
    } else {
      root.classList.remove("reduce-motion")
    }

    if (compactMode) {
      root.classList.add("compact-mode")
    } else {
      root.classList.remove("compact-mode")
    }
  }

  useEffect(() => {
    if (mounted) {
      applyCustomizations()
    }
  }, [mounted, primaryColor, fontSize, borderRadius, spacing, highContrast, reducedMotion, compactMode])

  if (!mounted) return null

  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="outline" size="icon">
          <Palette className="h-4 w-4" />
          <span className="sr-only">Customize theme</span>
        </Button>
      </SheetTrigger>
      <SheetContent className="w-[400px] sm:w-[540px] overflow-y-auto">
        <SheetHeader>
          <SheetTitle className="flex items-center gap-2">
            <Paintbrush className="h-5 w-5" />
            Theme Customizer
          </SheetTitle>
          <SheetDescription>Customize the appearance and behavior of your DevBits experience.</SheetDescription>
        </SheetHeader>

        <div className="mt-6 space-y-6">
          <Tabs defaultValue="appearance" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="appearance">Appearance</TabsTrigger>
              <TabsTrigger value="layout">Layout</TabsTrigger>
              <TabsTrigger value="accessibility">A11y</TabsTrigger>
            </TabsList>

            <TabsContent value="appearance" className="space-y-6">
              {/* Theme Mode */}
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm flex items-center gap-2">
                    <Sun className="h-4 w-4" />
                    Theme Mode
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { name: "Light", value: "light", icon: Sun },
                      { name: "Dark", value: "dark", icon: Moon },
                      { name: "System", value: "system", icon: Monitor },
                    ].map((mode) => (
                      <Button
                        key={mode.value}
                        variant={theme === mode.value ? "default" : "outline"}
                        size="sm"
                        onClick={() => setTheme(mode.value)}
                        className="flex flex-col gap-1 h-auto py-3"
                      >
                        <mode.icon className="h-4 w-4" />
                        <span className="text-xs">{mode.name}</span>
                      </Button>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Primary Color */}
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm flex items-center gap-2">
                    <Palette className="h-4 w-4" />
                    Primary Color
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-4 gap-2">
                    {colorPresets.map((color) => (
                      <Button
                        key={color.value}
                        variant="outline"
                        size="sm"
                        onClick={() => setPrimaryColor(color.value)}
                        className={`h-12 flex flex-col gap-1 ${
                          primaryColor === color.value ? "ring-2 ring-primary" : ""
                        }`}
                      >
                        <div className="w-4 h-4 rounded-full" style={{ backgroundColor: color.color }} />
                        <span className="text-xs">{color.name}</span>
                      </Button>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Typography */}
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm flex items-center gap-2">
                    <Type className="h-4 w-4" />
                    Typography
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="grid grid-cols-2 gap-2">
                    {fontSizes.map((size) => (
                      <Button
                        key={size.value}
                        variant={fontSize === size.value ? "default" : "outline"}
                        size="sm"
                        onClick={() => setFontSize(size.value)}
                        className="justify-start"
                      >
                        {size.name}
                      </Button>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="layout" className="space-y-6">
              {/* Border Radius */}
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm">Border Radius</CardTitle>
                  <CardDescription>Adjust the roundness of UI elements</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-center justify-between">
                    <Label>Radius: {borderRadius[0]}px</Label>
                    <Badge variant="outline">
                      {borderRadius[0] === 0 ? "Sharp" : borderRadius[0] >= 12 ? "Rounded" : "Moderate"}
                    </Badge>
                  </div>
                  <Slider
                    value={borderRadius}
                    onValueChange={setBorderRadius}
                    max={20}
                    min={0}
                    step={1}
                    className="w-full"
                  />
                </CardContent>
              </Card>

              {/* Spacing */}
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm">Spacing Scale</CardTitle>
                  <CardDescription>Adjust the spacing between elements</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-center justify-between">
                    <Label>Scale: {spacing[0]}px</Label>
                    <Badge variant="outline">
                      {spacing[0] <= 12 ? "Compact" : spacing[0] >= 20 ? "Spacious" : "Normal"}
                    </Badge>
                  </div>
                  <Slider value={spacing} onValueChange={setSpacing} max={24} min={8} step={2} className="w-full" />
                </CardContent>
              </Card>

              {/* Layout Options */}
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm">Layout Options</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label>Compact Mode</Label>
                      <p className="text-xs text-muted-foreground">Reduce padding and spacing</p>
                    </div>
                    <Switch checked={compactMode} onCheckedChange={setCompactMode} />
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="accessibility" className="space-y-6">
              {/* Accessibility Options */}
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm flex items-center gap-2">
                    <Accessibility className="h-4 w-4" />
                    Accessibility
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label className="flex items-center gap-2">
                        <Contrast className="h-4 w-4" />
                        High Contrast
                      </Label>
                      <p className="text-xs text-muted-foreground">Increase contrast for better visibility</p>
                    </div>
                    <Switch checked={highContrast} onCheckedChange={setHighContrast} />
                  </div>

                  <Separator />

                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label className="flex items-center gap-2">
                        <Zap className="h-4 w-4" />
                        Reduce Motion
                      </Label>
                      <p className="text-xs text-muted-foreground">Minimize animations and transitions</p>
                    </div>
                    <Switch checked={reducedMotion} onCheckedChange={setReducedMotion} />
                  </div>
                </CardContent>
              </Card>

              {/* Animation Level */}
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm">Animation Level</CardTitle>
                  <CardDescription>Control the intensity of animations</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 gap-2">
                    {animations.map((anim) => (
                      <Button
                        key={anim.value}
                        variant={animationLevel === anim.value ? "default" : "outline"}
                        size="sm"
                        onClick={() => setAnimationLevel(anim.value)}
                        className="justify-start h-auto py-3"
                      >
                        <div className="text-left">
                          <div className="font-medium">{anim.name}</div>
                          <div className="text-xs text-muted-foreground">{anim.description}</div>
                        </div>
                      </Button>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>

          <Separator />

          {/* Action Buttons */}
          <div className="flex gap-2">
            <Button onClick={savePreferences} className="flex-1">
              <Settings className="mr-2 h-4 w-4" />
              Apply Changes
            </Button>
            <Button variant="outline" onClick={resetToDefaults}>
              Reset
            </Button>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  )
}
