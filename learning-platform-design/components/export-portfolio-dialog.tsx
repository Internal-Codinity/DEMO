"use client"

import { useState } from "react"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Download, FileText, ImageIcon, Code, Archive } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

interface ExportPortfolioDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  portfolioData: any
}

export function ExportPortfolioDialog({ open, onOpenChange, portfolioData }: ExportPortfolioDialogProps) {
  const { toast } = useToast()

  const [exportFormat, setExportFormat] = useState("pdf")
  const [exportSections, setExportSections] = useState({
    profile: true,
    projects: true,
    skills: true,
    timeline: true,
    achievements: true,
    contact: true,
  })
  const [exportOptions, setExportOptions] = useState({
    includeImages: true,
    includeLinks: true,
    includeQRCode: false,
    customStyling: true,
    watermark: false,
  })
  const [isExporting, setIsExporting] = useState(false)
  const [exportProgress, setExportProgress] = useState(0)

  const exportFormats = [
    { value: "pdf", label: "PDF Document", icon: FileText, description: "Professional PDF resume" },
    { value: "html", label: "HTML Website", icon: Code, description: "Standalone HTML portfolio" },
    { value: "json", label: "JSON Data", icon: Archive, description: "Raw data export" },
    { value: "png", label: "PNG Image", icon: ImageIcon, description: "Portfolio as image" },
    { value: "docx", label: "Word Document", icon: FileText, description: "Microsoft Word format" },
  ]

  const handleSectionToggle = (section: keyof typeof exportSections) => {
    setExportSections((prev) => ({
      ...prev,
      [section]: !prev[section],
    }))
  }

  const handleOptionToggle = (option: keyof typeof exportOptions) => {
    setExportOptions((prev) => ({
      ...prev,
      [option]: !prev[option],
    }))
  }

  const handleExport = async () => {
    setIsExporting(true)
    setExportProgress(0)

    // Simulate export progress
    const progressInterval = setInterval(() => {
      setExportProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressInterval)
          setIsExporting(false)

          toast({
            title: "Export Complete! 📄",
            description: `Portfolio exported as ${exportFormat.toUpperCase()}`,
          })

          // Simulate file download
          const link = document.createElement("a")
          link.href = "#"
          link.download = `portfolio.${exportFormat}`
          link.click()

          onOpenChange(false)
          return 100
        }
        return prev + 10
      })
    }, 200)
  }

  const selectedFormat = exportFormats.find((f) => f.value === exportFormat)
  const selectedSectionsCount = Object.values(exportSections).filter(Boolean).length

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Download className="h-5 w-5" />
            Export Portfolio
          </DialogTitle>
          <DialogDescription>Export your portfolio in various formats for sharing or backup</DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {/* Export Format */}
          <div className="space-y-3">
            <Label>Export Format</Label>
            <div className="grid gap-3">
              {exportFormats.map((format) => (
                <div
                  key={format.value}
                  className={`p-3 border rounded-lg cursor-pointer transition-colors ${
                    exportFormat === format.value ? "border-primary bg-primary/5" : "hover:bg-muted/50"
                  }`}
                  onClick={() => setExportFormat(format.value)}
                >
                  <div className="flex items-center gap-3">
                    <format.icon className="h-5 w-5" />
                    <div className="flex-1">
                      <div className="font-medium">{format.label}</div>
                      <div className="text-sm text-muted-foreground">{format.description}</div>
                    </div>
                    {exportFormat === format.value && <Badge variant="default">Selected</Badge>}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Sections to Include */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <Label>Sections to Include</Label>
              <Badge variant="outline">{selectedSectionsCount} selected</Badge>
            </div>
            <div className="grid gap-3 md:grid-cols-2">
              {Object.entries(exportSections).map(([section, checked]) => (
                <div key={section} className="flex items-center space-x-2">
                  <Checkbox
                    id={section}
                    checked={checked}
                    onCheckedChange={() => handleSectionToggle(section as keyof typeof exportSections)}
                  />
                  <Label htmlFor={section} className="capitalize">
                    {section === "profile" ? "Profile & Bio" : section}
                  </Label>
                </div>
              ))}
            </div>
          </div>

          {/* Export Options */}
          <div className="space-y-3">
            <Label>Export Options</Label>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <Label htmlFor="include-images">Include Images</Label>
                  <p className="text-sm text-muted-foreground">Include project screenshots and profile photo</p>
                </div>
                <Checkbox
                  id="include-images"
                  checked={exportOptions.includeImages}
                  onCheckedChange={() => handleOptionToggle("includeImages")}
                />
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <Label htmlFor="include-links">Include Links</Label>
                  <p className="text-sm text-muted-foreground">Include clickable links to projects and profiles</p>
                </div>
                <Checkbox
                  id="include-links"
                  checked={exportOptions.includeLinks}
                  onCheckedChange={() => handleOptionToggle("includeLinks")}
                />
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <Label htmlFor="include-qr">Include QR Code</Label>
                  <p className="text-sm text-muted-foreground">Add QR code linking to online portfolio</p>
                </div>
                <Checkbox
                  id="include-qr"
                  checked={exportOptions.includeQRCode}
                  onCheckedChange={() => handleOptionToggle("includeQRCode")}
                />
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <Label htmlFor="custom-styling">Custom Styling</Label>
                  <p className="text-sm text-muted-foreground">Apply your portfolio's custom theme and colors</p>
                </div>
                <Checkbox
                  id="custom-styling"
                  checked={exportOptions.customStyling}
                  onCheckedChange={() => handleOptionToggle("customStyling")}
                />
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <Label htmlFor="watermark">Add Watermark</Label>
                  <p className="text-sm text-muted-foreground">Include "Created with DevPath" watermark</p>
                </div>
                <Checkbox
                  id="watermark"
                  checked={exportOptions.watermark}
                  onCheckedChange={() => handleOptionToggle("watermark")}
                />
              </div>
            </div>
          </div>

          {/* Preview */}
          {selectedFormat && (
            <div className="p-4 bg-muted rounded-lg">
              <h4 className="font-medium mb-2 flex items-center gap-2">
                <selectedFormat.icon className="h-4 w-4" />
                Export Preview
              </h4>
              <div className="text-sm text-muted-foreground space-y-1">
                <p>Format: {selectedFormat.label}</p>
                <p>
                  Sections: {selectedSectionsCount} of {Object.keys(exportSections).length}
                </p>
                <p>
                  Estimated size: {exportFormat === "pdf" ? "2-5 MB" : exportFormat === "html" ? "1-3 MB" : "< 1 MB"}
                </p>
              </div>
            </div>
          )}

          {/* Export Progress */}
          {isExporting && (
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span>Exporting portfolio...</span>
                <span>{exportProgress}%</span>
              </div>
              <Progress value={exportProgress} />
            </div>
          )}

          {/* Actions */}
          <div className="flex justify-end gap-2 pt-4 border-t">
            <Button variant="outline" onClick={() => onOpenChange(false)} disabled={isExporting}>
              Cancel
            </Button>
            <Button onClick={handleExport} disabled={isExporting || selectedSectionsCount === 0} className="gap-2">
              <Download className="h-4 w-4" />
              {isExporting ? "Exporting..." : "Export Portfolio"}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
