import type { Metadata } from "next"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { TerminalEmulator } from "@/components/terminal/terminal-emulator"
import { CommandPalette } from "@/components/terminal/command-palette"
import { ScriptRunner } from "@/components/terminal/script-runner"

export const metadata: Metadata = {
  title: "Terminal",
  description: "Terminal emulator and command palette",
}

export default function TerminalPage() {
  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <div className="flex items-center justify-between space-y-2">
        <h2 className="text-3xl font-bold tracking-tight">Terminal</h2>
      </div>

      <Tabs defaultValue="terminal" className="space-y-4">
        <TabsList>
          <TabsTrigger value="terminal">Terminal</TabsTrigger>
          <TabsTrigger value="commands">Commands</TabsTrigger>
          <TabsTrigger value="scripts">Scripts</TabsTrigger>
        </TabsList>

        <TabsContent value="terminal" className="space-y-4">
          <div className="h-[600px] rounded-md border">
            <TerminalEmulator />
          </div>
        </TabsContent>

        <TabsContent value="commands" className="space-y-4">
          <div className="h-[600px] rounded-md border">
            <CommandPalette />
          </div>
        </TabsContent>

        <TabsContent value="scripts" className="space-y-4">
          <div className="h-[600px] rounded-md border">
            <ScriptRunner />
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
