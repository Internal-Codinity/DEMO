import type { Metadata } from "next"
import PageHeader from "@/components/ui/page-header"
import { Card, CardContent } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { AlertCircle, Download, Trash2 } from "lucide-react"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"

export const metadata: Metadata = {
  title: "Data Requests | DevBits",
  description: "Request to access, export, or delete your data from DevBits.",
}

export default function DataRequestsPage() {
  return (
    <div className="container max-w-4xl py-10 animate-fade-in">
      <PageHeader title="Data Requests" description="Access, export, or delete your personal data" className="mb-8" />

      <Alert className="mb-8">
        <AlertCircle className="h-4 w-4" />
        <AlertTitle>Important Information</AlertTitle>
        <AlertDescription>
          For security reasons, we will verify your identity before processing any data requests. You will receive a
          confirmation email with further instructions.
        </AlertDescription>
      </Alert>

      <Card>
        <CardContent className="p-6 sm:p-8">
          <Tabs defaultValue="export" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="export">Export Data</TabsTrigger>
              <TabsTrigger value="access">Access Data</TabsTrigger>
              <TabsTrigger value="delete">Delete Data</TabsTrigger>
            </TabsList>

            <TabsContent value="export" className="mt-6">
              <div className="space-y-6">
                <div>
                  <h2 className="text-2xl font-bold mb-2 text-primary">Export Your Data</h2>
                  <p className="text-muted-foreground">
                    Request a copy of your personal data in a machine-readable format. This includes your profile
                    information, bits, comments, and other content you've created.
                  </p>
                </div>

                <Separator />

                <form className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="export-email">Email Address</Label>
                    <Input id="export-email" type="email" placeholder="your-email@example.com" required />
                  </div>

                  <div className="space-y-2">
                    <Label>Data to Export</Label>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="flex items-center space-x-2">
                        <input type="checkbox" id="export-profile" className="rounded text-primary" defaultChecked />
                        <Label htmlFor="export-profile" className="cursor-pointer">
                          Profile Information
                        </Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <input type="checkbox" id="export-bits" className="rounded text-primary" defaultChecked />
                        <Label htmlFor="export-bits" className="cursor-pointer">
                          Bits & Comments
                        </Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <input type="checkbox" id="export-activity" className="rounded text-primary" defaultChecked />
                        <Label htmlFor="export-activity" className="cursor-pointer">
                          Activity History
                        </Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <input
                          type="checkbox"
                          id="export-connections"
                          className="rounded text-primary"
                          defaultChecked
                        />
                        <Label htmlFor="export-connections" className="cursor-pointer">
                          Connections & Following
                        </Label>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="export-format">Export Format</Label>
                    <select
                      id="export-format"
                      className="w-full rounded-md border border-input bg-background px-3 py-2"
                    >
                      <option value="json">JSON</option>
                      <option value="csv">CSV</option>
                      <option value="html">HTML</option>
                    </select>
                  </div>

                  <Button type="submit" className="w-full sm:w-auto flex items-center gap-2">
                    <Download className="h-4 w-4" />
                    Request Data Export
                  </Button>
                </form>
              </div>
            </TabsContent>

            <TabsContent value="access" className="mt-6">
              <div className="space-y-6">
                <div>
                  <h2 className="text-2xl font-bold mb-2 text-primary">Access Your Data</h2>
                  <p className="text-muted-foreground">
                    Request information about what personal data we have collected and how it's being used.
                  </p>
                </div>

                <Separator />

                <form className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="access-email">Email Address</Label>
                    <Input id="access-email" type="email" placeholder="your-email@example.com" required />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="access-reason">Reason for Request (Optional)</Label>
                    <Textarea
                      id="access-reason"
                      placeholder="Please let us know why you're requesting access to your data..."
                    />
                  </div>

                  <div className="space-y-2">
                    <Label>Information Requested</Label>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="flex items-center space-x-2">
                        <input type="checkbox" id="access-collected" className="rounded text-primary" defaultChecked />
                        <Label htmlFor="access-collected" className="cursor-pointer">
                          Data Collected
                        </Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <input type="checkbox" id="access-usage" className="rounded text-primary" defaultChecked />
                        <Label htmlFor="access-usage" className="cursor-pointer">
                          Data Usage
                        </Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <input type="checkbox" id="access-sharing" className="rounded text-primary" defaultChecked />
                        <Label htmlFor="access-sharing" className="cursor-pointer">
                          Data Sharing
                        </Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <input type="checkbox" id="access-retention" className="rounded text-primary" defaultChecked />
                        <Label htmlFor="access-retention" className="cursor-pointer">
                          Retention Periods
                        </Label>
                      </div>
                    </div>
                  </div>

                  <Button type="submit" className="w-full sm:w-auto">
                    Submit Access Request
                  </Button>
                </form>
              </div>
            </TabsContent>

            <TabsContent value="delete" className="mt-6">
              <div className="space-y-6">
                <div>
                  <h2 className="text-2xl font-bold mb-2 text-primary">Delete Your Data</h2>
                  <p className="text-muted-foreground">
                    Request the deletion of your personal data from our systems. This action cannot be undone.
                  </p>
                </div>

                <Alert variant="destructive">
                  <AlertCircle className="h-4 w-4" />
                  <AlertTitle>Warning</AlertTitle>
                  <AlertDescription>
                    Deleting your data will permanently remove your account and all associated content. This action
                    cannot be reversed.
                  </AlertDescription>
                </Alert>

                <Separator />

                <form className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="delete-email">Email Address</Label>
                    <Input id="delete-email" type="email" placeholder="your-email@example.com" required />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="delete-reason">Reason for Deletion (Optional)</Label>
                    <Textarea id="delete-reason" placeholder="Please let us know why you're deleting your data..." />
                  </div>

                  <div className="space-y-2">
                    <Label>Deletion Options</Label>
                    <div className="space-y-2">
                      <div className="flex items-center space-x-2">
                        <input
                          type="radio"
                          id="delete-all"
                          name="delete-option"
                          className="text-primary"
                          defaultChecked
                        />
                        <Label htmlFor="delete-all" className="cursor-pointer">
                          Delete all my data and close my account
                        </Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <input type="radio" id="delete-partial" name="delete-option" className="text-primary" />
                        <Label htmlFor="delete-partial" className="cursor-pointer">
                          Delete specific data but keep my account
                        </Label>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center space-x-2">
                      <input type="checkbox" id="delete-confirm" className="rounded text-primary" required />
                      <Label htmlFor="delete-confirm" className="cursor-pointer">
                        I understand that this action cannot be undone
                      </Label>
                    </div>
                  </div>

                  <Button type="submit" variant="destructive" className="w-full sm:w-auto flex items-center gap-2">
                    <Trash2 className="h-4 w-4" />
                    Request Data Deletion
                  </Button>
                </form>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  )
}
