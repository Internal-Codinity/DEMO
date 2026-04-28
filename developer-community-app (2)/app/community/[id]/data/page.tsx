import type { Metadata } from "next"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { DataManager } from "@/components/community/data-manager"

export const metadata: Metadata = {
  title: "Community Data Management",
  description: "Import and export community data",
}

interface CommunityDataPageProps {
  params: {
    id: string
  }
}

export default function CommunityDataPage({ params }: CommunityDataPageProps) {
  const communityId = params.id

  return (
    <div className="container max-w-5xl py-10">
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Community Data Management</h1>
          <p className="text-muted-foreground">Import, export, and manage your community data.</p>
        </div>

        <Tabs defaultValue="export">
          <TabsList className="grid w-full grid-cols-3 mb-8">
            <TabsTrigger value="export">Export Data</TabsTrigger>
            <TabsTrigger value="import">Import Data</TabsTrigger>
            <TabsTrigger value="backup">Backup & Restore</TabsTrigger>
          </TabsList>

          <TabsContent value="export">
            <Card>
              <CardHeader>
                <CardTitle>Export Community Data</CardTitle>
                <CardDescription>
                  Export your community data in various formats for backup or migration.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <DataManager communityId={communityId} mode="export" />
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="import">
            <Card>
              <CardHeader>
                <CardTitle>Import Community Data</CardTitle>
                <CardDescription>Import data from other platforms or restore from a backup.</CardDescription>
              </CardHeader>
              <CardContent>
                <DataManager communityId={communityId} mode="import" />
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="backup">
            <Card>
              <CardHeader>
                <CardTitle>Backup & Restore</CardTitle>
                <CardDescription>Configure automatic backups and restore from previous backups.</CardDescription>
              </CardHeader>
              <CardContent>
                <DataManager communityId={communityId} mode="backup" />
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
