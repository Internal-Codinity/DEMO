"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Slider } from "@/components/ui/slider"
import {
  Palette,
  Sun,
  Moon,
  Monitor,
  Download,
  Upload,
  RotateCcw,
  Save,
  Eye,
  Paintbrush,
  Type,
  Layout,
} from "lucide-react"
import { toast } from "@/hooks/use-toast"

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

const presetThemes = [
  {
    name: "Default",
    config: defaultTheme,
  },
  {
    name: "Dark Blue",
    config: {
      ...defaultTheme,
      mode: "dark" as const,
      primaryColor: "#1e40af",
      backgroundColor: "#0f172a",
      textColor: "#f8fafc",
    },
  },
  {
    name: "Green Nature",
    config: {
      ...defaultTheme,
      primaryColor: "#059669",
      accentColor: "#34d399",
      secondaryColor: "#6b7280",
    },
  },
  {
    name: "Purple Gradient",
    config: {
      ...defaultTheme,
      primaryColor: "#7c3aed",
      accentColor: "#a855f7",
      gradients: true,
    },
  },
]

const fontOptions = [
  "Inter",
  "Roboto",
  "Open Sans",
  "Lato",
  "Montserrat",
  "Source Sans Pro",
  "Poppins",
  "Nunito",
  "Raleway",
  "Ubuntu",
]

export default function ThemeCustomizationPage() {
  const [theme, setTheme] = useState<ThemeConfig>(defaultTheme)
  const [isPreviewMode, setIsPreviewMode] = useState(false)
  const [isSaving, setIsSaving] = useState(false)

  useEffect(() => {
    // Load saved theme from localStorage
    const savedTheme = localStorage.getItem("community-theme")
    if (savedTheme) {
      setTheme(JSON.parse(savedTheme))
    }
  }, [])

  const updateTheme = (updates: Partial<ThemeConfig>) => {
    const newTheme = { ...theme, ...updates }
    setTheme(newTheme)

    if (isPreviewMode) {
      applyThemeToDocument(newTheme)
    }
  }

  const applyThemeToDocument = (themeConfig: ThemeConfig) => {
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

    // Apply theme mode
    if (themeConfig.mode === "dark") {
      document.documentElement.classList.add("dark")
    } else if (themeConfig.mode === "light") {
      document.documentElement.classList.remove("dark")
    }
  }

  const handleSaveTheme = async () => {
    setIsSaving(true)
    try {
      // Save to localStorage
      localStorage.setItem("community-theme", JSON.stringify(theme))

      // Apply theme
      applyThemeToDocument(theme)

      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000))

      toast({
        title: "Theme Saved",
        description: "Your theme preferences have been saved successfully.",
      })
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to save theme. Please try again.",
        variant: "destructive",
      })
    } finally {
      setIsSaving(false)
    }
  }

  const handleResetTheme = () => {
    setTheme(defaultTheme)
    if (isPreviewMode) {
      applyThemeToDocument(defaultTheme)
    }
  }

  const handleExportTheme = () => {
    const dataStr = JSON.stringify(theme, null, 2)
    const dataBlob = new Blob([dataStr], { type: "application/json" })
    const url = URL.createObjectURL(dataBlob)
    const link = document.createElement("a")
    link.href = url
    link.download = "community-theme.json"
    link.click()
    URL.revokeObjectURL(url)
  }

  const handleImportTheme = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (e) => {
        try {
          const importedTheme = JSON.parse(e.target?.result as string)
          setTheme(importedTheme)
          toast({
            title: "Theme Imported",
            description: "Theme has been imported successfully.",
          })
        } catch (error) {
          toast({
            title: "Import Error",
            description: "Invalid theme file format.",
            variant: "destructive",
          })
        }
      }
      reader.readAsText(file)
    }
  }

  const applyPreset = (preset: (typeof presetThemes)[0]) => {
    setTheme(preset.config)
    if (isPreviewMode) {
      applyThemeToDocument(preset.config)
    }
  }

  return (
    <div className="container mx-auto p-6 space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Theme Customization</h1>
          <p className="text-muted-foreground">Customize the appearance of your community</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => setIsPreviewMode(!isPreviewMode)}>
            <Eye className="w-4 h-4 mr-2" />
            {isPreviewMode ? "Exit Preview" : "Preview"}
          </Button>
          <Button variant="outline" onClick={handleExportTheme}>
            <Download className="w-4 h-4 mr-2" />
            Export
          </Button>
          <label>
            <Button variant="outline" asChild>
              <span>
                <Upload className="w-4 h-4 mr-2" />
                Import
              </span>
            </Button>
            <input type="file" accept=".json" onChange={handleImportTheme} className="hidden" />
          </label>
          <Button onClick={handleSaveTheme} disabled={isSaving}>
            <Save className="w-4 h-4 mr-2" />
            {isSaving ? "Saving..." : "Save"}
          </Button>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-4">
        <div className="lg:col-span-3">
          <Tabs defaultValue="colors" className="space-y-4">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="colors">Colors</TabsTrigger>
              <TabsTrigger value="typography">Typography</TabsTrigger>
              <TabsTrigger value="layout">Layout</TabsTrigger>
              <TabsTrigger value="effects">Effects</TabsTrigger>
            </TabsList>

            <TabsContent value="colors" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Palette className="w-5 h-5" />
                    Color Scheme
                  </CardTitle>
                  <CardDescription>Customize the color palette for your community</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="primary-color">Primary Color</Label>
                      <div className="flex gap-2">
                        <Input
                          id="primary-color"
                          type="color"
                          value={theme.primaryColor}
                          onChange={(e) => updateTheme({ primaryColor: e.target.value })}
                          className="w-16 h-10"
                        />
                        <Input
                          value={theme.primaryColor}
                          onChange={(e) => updateTheme({ primaryColor: e.target.value })}
                          placeholder="#3b82f6"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="secondary-color">Secondary Color</Label>
                      <div className="flex gap-2">
                        <Input
                          id="secondary-color"
                          type="color"
                          value={theme.secondaryColor}
                          onChange={(e) => updateTheme({ secondaryColor: e.target.value })}
                          className="w-16 h-10"
                        />
                        <Input
                          value={theme.secondaryColor}
                          onChange={(e) => updateTheme({ secondaryColor: e.target.value })}
                          placeholder="#64748b"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="accent-color">Accent Color</Label>
                      <div className="flex gap-2">
                        <Input
                          id="accent-color"
                          type="color"
                          value={theme.accentColor}
                          onChange={(e) => updateTheme({ accentColor: e.target.value })}
                          className="w-16 h-10"
                        />
                        <Input
                          value={theme.accentColor}
                          onChange={(e) => updateTheme({ accentColor: e.target.value })}
                          placeholder="#10b981"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="background-color">Background Color</Label>
                      <div className="flex gap-2">
                        <Input
                          id="background-color"
                          type="color"
                          value={theme.backgroundColor}
                          onChange={(e) => updateTheme({ backgroundColor: e.target.value })}
                          className="w-16 h-10"
                        />
                        <Input
                          value={theme.backgroundColor}
                          onChange={(e) => updateTheme({ backgroundColor: e.target.value })}
                          placeholder="#ffffff"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label>Theme Mode</Label>
                    <div className="flex gap-2">
                      <Button
                        variant={theme.mode === "light" ? "default" : "outline"}
                        size="sm"
                        onClick={() => updateTheme({ mode: "light" })}
                      >
                        <Sun className="w-4 h-4 mr-2" />
                        Light
                      </Button>
                      <Button
                        variant={theme.mode === "dark" ? "default" : "outline"}
                        size="sm"
                        onClick={() => updateTheme({ mode: "dark" })}
                      >
                        <Moon className="w-4 h-4 mr-2" />
                        Dark
                      </Button>
                      <Button
                        variant={theme.mode === "system" ? "default" : "outline"}
                        size="sm"
                        onClick={() => updateTheme({ mode: "system" })}
                      >
                        <Monitor className="w-4 h-4 mr-2" />
                        System
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="typography" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Type className="w-5 h-5" />
                    Typography Settings
                  </CardTitle>
                  <CardDescription>Customize fonts and text appearance</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-2">
                    <Label>Font Family</Label>
                    <Select value={theme.fontFamily} onValueChange={(value) => updateTheme({ fontFamily: value })}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {fontOptions.map((font) => (
                          <SelectItem key={font} value={font}>
                            {font}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label>Base Font Size: {theme.fontSize}px</Label>
                    <Slider
                      value={[theme.fontSize]}
                      onValueChange={([value]) => updateTheme({ fontSize: value })}
                      min={12}
                      max={20}
                      step={1}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="text-color">Text Color</Label>
                    <div className="flex gap-2">
                      <Input
                        id="text-color"
                        type="color"
                        value={theme.textColor}
                        onChange={(e) => updateTheme({ textColor: e.target.value })}
                        className="w-16 h-10"
                      />
                      <Input
                        value={theme.textColor}
                        onChange={(e) => updateTheme({ textColor: e.target.value })}
                        placeholder="#0f172a"
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="layout" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Layout className="w-5 h-5" />
                    Layout Settings
                  </CardTitle>
                  <CardDescription>Customize spacing and layout properties</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-2">
                    <Label>Border Radius: {theme.borderRadius}px</Label>
                    <Slider
                      value={[theme.borderRadius]}
                      onValueChange={([value]) => updateTheme({ borderRadius: value })}
                      min={0}
                      max={20}
                      step={1}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label>Base Spacing: {theme.spacing}px</Label>
                    <Slider
                      value={[theme.spacing]}
                      onValueChange={([value]) => updateTheme({ spacing: value })}
                      min={8}
                      max={32}
                      step={2}
                    />
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="effects" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Paintbrush className="w-5 h-5" />
                    Visual Effects
                  </CardTitle>
                  <CardDescription>Enable or disable visual effects and animations</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <Label>Animations</Label>
                      <p className="text-sm text-muted-foreground">Enable smooth transitions and animations</p>
                    </div>
                    <Switch
                      checked={theme.animations}
                      onCheckedChange={(checked) => updateTheme({ animations: checked })}
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <Label>Shadows</Label>
                      <p className="text-sm text-muted-foreground">Add depth with drop shadows</p>
                    </div>
                    <Switch checked={theme.shadows} onCheckedChange={(checked) => updateTheme({ shadows: checked })} />
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <Label>Gradients</Label>
                      <p className="text-sm text-muted-foreground">Use gradient backgrounds and effects</p>
                    </div>
                    <Switch
                      checked={theme.gradients}
                      onCheckedChange={(checked) => updateTheme({ gradients: checked })}
                    />
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>

        <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Theme Presets</CardTitle>
              <CardDescription>Quick theme configurations</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {presetThemes.map((preset) => (
                <Button
                  key={preset.name}
                  variant="outline"
                  className="w-full justify-start"
                  onClick={() => applyPreset(preset)}
                >
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 rounded-full" style={{ backgroundColor: preset.config.primaryColor }} />
                    {preset.name}
                  </div>
                </Button>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Preview</CardTitle>
              <CardDescription>See how your theme looks</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <div
                className="p-4 rounded-lg border"
                style={{
                  backgroundColor: theme.backgroundColor,
                  color: theme.textColor,
                  borderRadius: `${theme.borderRadius}px`,
                  fontFamily: theme.fontFamily,
                  fontSize: `${theme.fontSize}px`,
                }}
              >
                <h3 className="font-semibold mb-2" style={{ color: theme.primaryColor }}>
                  Sample Content
                </h3>
                <p className="text-sm mb-3">This is how your text will appear with the current theme settings.</p>
                <div className="flex gap-2">
                  <div
                    className="px-3 py-1 rounded text-white text-sm"
                    style={{
                      backgroundColor: theme.primaryColor,
                      borderRadius: `${theme.borderRadius}px`,
                    }}
                  >
                    Primary
                  </div>
                  <div
                    className="px-3 py-1 rounded text-white text-sm"
                    style={{
                      backgroundColor: theme.accentColor,
                      borderRadius: `${theme.borderRadius}px`,
                    }}
                  >
                    Accent
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button variant="outline" onClick={handleResetTheme} className="w-full">
                <RotateCcw className="w-4 h-4 mr-2" />
                Reset to Default
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
