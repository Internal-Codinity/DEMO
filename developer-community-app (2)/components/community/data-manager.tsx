"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Progress } from "@/components/ui/progress"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Calendar, Download, FileUp, RotateCcw, Save } from "lucide-react"
import { exportCommunityData, importCommunityData, scheduleBackup, restoreFromBackup } from "@/lib/data-export"
import { toast } from "@/components/ui/use-toast"

interface DataManagerProps {
  communityId: string
  mode: "export" | "import" | "backup"
}

export function DataManager({ communityId, mode }: DataManagerProps) {
  const [exportFormat, setExportFormat] = useState("json")
  const [exportOptions, setExportOptions] = useState({
    members: true,
    posts: true,
    comments: true,
    events: true,
    settings: true,
    media: false,
  })

  const [importFile, setImportFile] = useState<File | null>(null)
  const [importSource, setImportSource] = useState("file")
  const [importProgress, setImportProgress] = useState(0)
  const [isProcessing, setIsProcessing] = useState(false)

  const [backupFrequency, setBackupFrequency] = useState("weekly")
  const [backupRetention, setBackupRetention] = useState("30")
  const [backupList, setBackupList] = useState([
    { id: "backup-1", date: "2023-05-15", size: "2.4 MB" },
    { id: "backup-2", date: "2023-05-08", size: "2.3 MB" },
    { id: "backup-3", date: "2023-05-01", size: "2.2 MB" },
  ])

  const handleExport = async () => {
    setIsProcessing(true)

    try {
      const result = await exportCommunityData(communityId, exportFormat, exportOptions)

      toast({
        title: "Export successful",
        description: `Your data has been exported as ${exportFormat.toUpperCase()}.`,
      })

      // Trigger download
      const url = window.URL.createObjectURL(new Blob([result.data]))
      const link = document.createElement("a")
      link.href = url
      link.setAttribute("download", `community-${communityId}-export.${exportFormat}`)
      document.body.appendChild(link)
      link.click()
      link.remove()
    } catch (error) {
      toast({
        title: "Export failed",
        description: "There was an error exporting your data. Please try again.",
        variant: "destructive",
      })
    } finally {
      setIsProcessing(false)
    }
  }

  const handleImport = async () => {
    if (!importFile && importSource === "file") {
      toast({
        title: "No file selected",
        description: "Please select a file to import.",
        variant: "destructive",
      })
      return
    }

    setIsProcessing(true)
    setImportProgress(0)

    const progressCallback = (progress: number) => {
      setImportProgress(progress)
    }

    try {
      await importCommunityData(communityId, importFile, importSource, progressCallback)

      toast({
        title: "Import successful",
        description: "Your data has been imported successfully.",
      })
    } catch (error) {
      toast({
        title: "Import failed",
        description: "There was an error importing your data. Please try again.",
        variant: "destructive",
      })
    } finally {
      setIsProcessing(false)
    }
  }

  const handleScheduleBackup = async () => {
    setIsProcessing(true)

    try {
      await scheduleBackup(communityId, backupFrequency, Number.parseInt(backupRetention))

      toast({
        title: "Backup scheduled",
        description: `Your community data will be backed up ${backupFrequency}.`,
      })
    } catch (error) {
      toast({
        title: "Scheduling failed",
        description: "There was an error scheduling your backup. Please try again.",
        variant: "destructive",
      })
    } finally {
      setIsProcessing(false)
    }
  }

  const handleRestore = async (backupId: string) => {
    setIsProcessing(true)

    try {
      await restoreFromBackup(communityId, backupId)

      toast({
        title: "Restore successful",
        description: "Your community data has been restored successfully.",
      })
    } catch (error) {
      toast({
        title: "Restore failed",
        description: "There was an error restoring your data. Please try again.",
        variant: "destructive",
      })
    } finally {
      setIsProcessing(false)
    }
  }

  if (mode === "export") {
    return (
      <div className="space-y-6">
        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="export-format">Export Format</Label>
            <Select value={exportFormat} onValueChange={setExportFormat}>
              <SelectTrigger id="export-format">
                <SelectValue placeholder="Select format" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="json">JSON</SelectItem>
                <SelectItem value="csv">CSV</SelectItem>
                <SelectItem value="xml">XML</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label>Data to Export</Label>
            <div className="grid grid-cols-2 gap-4">
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="members"
                  checked={exportOptions.members}
                  onCheckedChange={(checked) => setExportOptions({ ...exportOptions, members: checked === true })}
                />
                <Label htmlFor="members">Members</Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="posts"
                  checked={exportOptions.posts}
                  onCheckedChange={(checked) => setExportOptions({ ...exportOptions, posts: checked === true })}
                />
                <Label htmlFor="posts">Posts</Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="comments"
                  checked={exportOptions.comments}
                  onCheckedChange={(checked) => setExportOptions({ ...exportOptions, comments: checked === true })}
                />
                <Label htmlFor="comments">Comments</Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="events"
                  checked={exportOptions.events}
                  onCheckedChange={(checked) => setExportOptions({ ...exportOptions, events: checked === true })}
                />
                <Label htmlFor="events">Events</Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="settings"
                  checked={exportOptions.settings}
                  onCheckedChange={(checked) => setExportOptions({ ...exportOptions, settings: checked === true })}
                />
                <Label htmlFor="settings">Settings</Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="media"
                  checked={exportOptions.media}
                  onCheckedChange={(checked) => setExportOptions({ ...exportOptions, media: checked === true })}
                />
                <Label htmlFor="media">Media Files</Label>
              </div>
            </div>
          </div>
        </div>

        <Alert>
          <AlertTitle>Privacy Notice</AlertTitle>
          <AlertDescription>
            Exported data may contain personal information. Ensure you handle it in accordance with your privacy policy
            and applicable data protection laws.
          </AlertDescription>
        </Alert>

        <Button onClick={handleExport} disabled={isProcessing} className="w-full">
          {isProcessing ? "Processing..." : "Export Data"}
          <Download className="ml-2 h-4 w-4" />
        </Button>
      </div>
    )
  }

  if (mode === "import") {
    return (
      <div className="space-y-6">
        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="import-source">Import Source</Label>
            <RadioGroup value={importSource} onValueChange={setImportSource} className="flex flex-col space-y-2">
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="file" id="file" />
                <Label htmlFor="file">File Upload</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="url" id="url" />
                <Label htmlFor="url">From URL</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="platform" id="platform" />
                <Label htmlFor="platform">From Another Platform</Label>
              </div>
            </RadioGroup>
          </div>

          {importSource === "file" && (
            <div className="space-y-2">
              <Label htmlFor="import-file">Select File</Label>
              <Input
                id="import-file"
                type="file"
                accept=".json,.csv,.xml"
                onChange={(e) => {
                  if (e.target.files && e.target.files.length > 0) {
                    setImportFile(e.target.files[0])
                  }
                }}
              />
              {importFile && (
                <p className="text-sm text-muted-foreground">
                  Selected file: {importFile.name} ({Math.round(importFile.size / 1024)} KB)
                </p>
              )}
            </div>
          )}

          {importSource === "url" && (
            <div className="space-y-2">
              <Label htmlFor="import-url">URL</Label>
              <Input id="import-url" type="url" placeholder="https://example.com/export.json" />
            </div>
          )}

          {importSource === "platform" && (
            <div className="space-y-2">
              <Label htmlFor="import-platform">Platform</Label>
              <Select>
                <SelectTrigger id="import-platform">
                  <SelectValue placeholder="Select platform" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="discourse">Discourse</SelectItem>
                  <SelectItem value="slack">Slack</SelectItem>
                  <SelectItem value="discord">Discord</SelectItem>
                  <SelectItem value="github">GitHub</SelectItem>
                </SelectContent>
              </Select>

              <div className="pt-4">
                <Label htmlFor="platform-credentials">API Credentials</Label>
                <Input id="platform-credentials" type="password" placeholder="API Key or Token" />
              </div>
            </div>
          )}
        </div>

        {isProcessing && (
          <div className="space-y-2">
            <Label>Import Progress</Label>
            <Progress value={importProgress} className="h-2" />
            <p className="text-sm text-muted-foreground text-center">{importProgress}% Complete</p>
          </div>
        )}

        <Alert>
          <AlertTitle>Warning</AlertTitle>
          <AlertDescription>
            Importing data will merge with or replace existing data. This action cannot be undone. We recommend creating
            a backup before proceeding.
          </AlertDescription>
        </Alert>

        <Button onClick={handleImport} disabled={isProcessing} className="w-full">
          {isProcessing ? "Importing..." : "Import Data"}
          <FileUp className="ml-2 h-4 w-4" />
        </Button>
      </div>
    )
  }

  // Backup mode
  return (
    <div className="space-y-6">
      <div className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="backup-frequency">Backup Frequency</Label>
          <Select value={backupFrequency} onValueChange={setBackupFrequency}>
            <SelectTrigger id="backup-frequency">
              <SelectValue placeholder="Select frequency" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="daily">Daily</SelectItem>
              <SelectItem value="weekly">Weekly</SelectItem>
              <SelectItem value="monthly">Monthly</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="backup-retention">Backup Retention (days)</Label>
          <Select value={backupRetention} onValueChange={setBackupRetention}>
            <SelectTrigger id="backup-retention">
              <SelectValue placeholder="Select retention period" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="7">7 days</SelectItem>
              <SelectItem value="30">30 days</SelectItem>
              <SelectItem value="90">90 days</SelectItem>
              <SelectItem value="365">365 days</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <Button onClick={handleScheduleBackup} disabled={isProcessing} variant="outline" className="w-full">
          <Calendar className="mr-2 h-4 w-4" />
          Schedule Automatic Backups
        </Button>

        <div className="pt-4">
          <Label>Manual Backup</Label>
          <Button onClick={handleExport} disabled={isProcessing} className="w-full mt-2">
            <Save className="mr-2 h-4 w-4" />
            Create Backup Now
          </Button>
        </div>
      </div>

      <div className="space-y-2 pt-4">
        <Label>Previous Backups</Label>
        <div className="border rounded-md divide-y">
          {backupList.map((backup) => (
            <div key={backup.id} className="p-4 flex items-center justify-between">
              <div>
                <p className="font-medium">{backup.date}</p>
                <p className="text-sm text-muted-foreground">{backup.size}</p>
              </div>
              <div className="flex space-x-2">
                <Button variant="outline" size="sm" onClick={() => handleExport()}>
                  <Download className="h-4 w-4" />
                  <span className="sr-only">Download</span>
                </Button>
                <Button variant="outline" size="sm" onClick={() => handleRestore(backup.id)}>
                  <RotateCcw className="h-4 w-4" />
                  <span className="sr-only">Restore</span>
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <Alert>
        <AlertTitle>Important</AlertTitle>
        <AlertDescription>
          Restoring from a backup will replace all current data. This action cannot be undone.
        </AlertDescription>
      </Alert>
    </div>
  )
}
