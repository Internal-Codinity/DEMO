"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  BarChart3,
  Code2,
  FileCode2,
  GitBranch,
  GitPullRequest,
  Layers,
  LayoutDashboard,
  Plus,
  Rocket,
  Settings,
  Terminal,
  TestTube,
} from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { NewProjectDialog } from "@/components/projects/new-project-dialog"

export function SidebarNav() {
  const pathname = usePathname()

  return (
    <div className="group flex h-full w-16 flex-col border-r bg-background pt-4 md:w-60">
      <div className="flex flex-col gap-2 px-2">
        <TooltipProvider delayDuration={300}>
          <Button
            variant="ghost"
            className={cn(
              "flex h-10 justify-start gap-2 px-2 md:px-4 transition-all duration-200 hover:bg-primary/10",
              pathname === "/" ? "bg-primary/10 text-primary" : "",
            )}
            asChild
          >
            <Link href="/">
              <LayoutDashboard className="h-5 w-5" />
              <span className="hidden md:inline-flex">Dashboard</span>
            </Link>
          </Button>

          <div className="flex items-center justify-center my-2">
            <NewProjectDialog>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button className="w-full gap-2 bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70">
                    <Plus className="h-4 w-4" />
                    <span className="hidden md:inline-flex">New Project</span>
                  </Button>
                </TooltipTrigger>
                <TooltipContent side="right" className="md:hidden">
                  New Project
                </TooltipContent>
              </Tooltip>
            </NewProjectDialog>
          </div>

          <Button
            variant="ghost"
            className={cn(
              "flex h-10 justify-start gap-2 px-2 md:px-4 transition-all duration-200 hover:bg-primary/10",
              pathname?.startsWith("/projects") ? "bg-primary/10 text-primary" : "",
            )}
            asChild
          >
            <Link href="/projects">
              <FileCode2 className="h-5 w-5" />
              <span className="hidden md:inline-flex">Projects</span>
            </Link>
          </Button>

          <Button
            variant="ghost"
            className={cn(
              "flex h-10 justify-start gap-2 px-2 md:px-4 transition-all duration-200 hover:bg-primary/10",
              pathname?.startsWith("/tasks") ? "bg-primary/10 text-primary" : "",
            )}
            asChild
          >
            <Link href="/tasks">
              <Layers className="h-5 w-5" />
              <span className="hidden md:inline-flex">Tasks</span>
            </Link>
          </Button>

          <Button
            variant="ghost"
            className={cn(
              "flex h-10 justify-start gap-2 px-2 md:px-4 transition-all duration-200 hover:bg-primary/10",
              pathname?.startsWith("/code-quality") ? "bg-primary/10 text-primary" : "",
            )}
            asChild
          >
            <Link href="/code-quality">
              <Code2 className="h-5 w-5" />
              <span className="hidden md:inline-flex">Code Quality</span>
            </Link>
          </Button>

          <Button
            variant="ghost"
            className={cn(
              "flex h-10 justify-start gap-2 px-2 md:px-4 transition-all duration-200 hover:bg-primary/10",
              pathname?.startsWith("/deployments") ? "bg-primary/10 text-primary" : "",
            )}
            asChild
          >
            <Link href="/deployments">
              <Rocket className="h-5 w-5" />
              <span className="hidden md:inline-flex">Deployments</span>
            </Link>
          </Button>
        </TooltipProvider>
      </div>

      <div className="mt-8 px-3 text-xs font-semibold text-muted-foreground md:block hidden">DEVELOPMENT</div>
      <div className="flex flex-col gap-2 px-2 mt-2">
        <TooltipProvider delayDuration={300}>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                variant="ghost"
                className={cn(
                  "flex h-10 justify-start gap-2 px-2 md:px-4 transition-all duration-200 hover:bg-primary/10",
                  pathname?.startsWith("/git") ? "bg-primary/10 text-primary" : "",
                )}
                asChild
              >
                <Link href="/git">
                  <GitBranch className="h-5 w-5" />
                  <span className="hidden md:inline-flex">Git</span>
                </Link>
              </Button>
            </TooltipTrigger>
            <TooltipContent side="right" className="md:hidden">
              Git
            </TooltipContent>
          </Tooltip>

          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                variant="ghost"
                className={cn(
                  "flex h-10 justify-start gap-2 px-2 md:px-4 transition-all duration-200 hover:bg-primary/10",
                  pathname?.startsWith("/pull-requests") ? "bg-primary/10 text-primary" : "",
                )}
                asChild
              >
                <Link href="/pull-requests">
                  <GitPullRequest className="h-5 w-5" />
                  <span className="hidden md:inline-flex">Pull Requests</span>
                </Link>
              </Button>
            </TooltipTrigger>
            <TooltipContent side="right" className="md:hidden">
              Pull Requests
            </TooltipContent>
          </Tooltip>

          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                variant="ghost"
                className={cn(
                  "flex h-10 justify-start gap-2 px-2 md:px-4 transition-all duration-200 hover:bg-primary/10",
                  pathname?.startsWith("/testing") ? "bg-primary/10 text-primary" : "",
                )}
                asChild
              >
                <Link href="/testing">
                  <TestTube className="h-5 w-5" />
                  <span className="hidden md:inline-flex">Testing</span>
                </Link>
              </Button>
            </TooltipTrigger>
            <TooltipContent side="right" className="md:hidden">
              Testing
            </TooltipContent>
          </Tooltip>

          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                variant="ghost"
                className={cn(
                  "flex h-10 justify-start gap-2 px-2 md:px-4 transition-all duration-200 hover:bg-primary/10",
                  pathname?.startsWith("/terminal") ? "bg-primary/10 text-primary" : "",
                )}
                asChild
              >
                <Link href="/terminal">
                  <Terminal className="h-5 w-5" />
                  <span className="hidden md:inline-flex">Terminal</span>
                </Link>
              </Button>
            </TooltipTrigger>
            <TooltipContent side="right" className="md:hidden">
              Terminal
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
      </div>

      <div className="mt-8 px-3 text-xs font-semibold text-muted-foreground md:block hidden">ANALYTICS</div>
      <div className="flex flex-col gap-2 px-2 mt-2">
        <TooltipProvider delayDuration={300}>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                variant="ghost"
                className={cn(
                  "flex h-10 justify-start gap-2 px-2 md:px-4 transition-all duration-200 hover:bg-primary/10",
                  pathname?.startsWith("/metrics") ? "bg-primary/10 text-primary" : "",
                )}
                asChild
              >
                <Link href="/metrics">
                  <BarChart3 className="h-5 w-5" />
                  <span className="hidden md:inline-flex">Metrics</span>
                </Link>
              </Button>
            </TooltipTrigger>
            <TooltipContent side="right" className="md:hidden">
              Metrics
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
      </div>

      <div className="mt-auto mb-4 flex flex-col gap-2 px-2">
        <TooltipProvider delayDuration={300}>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                variant="ghost"
                className={cn(
                  "flex h-10 justify-start gap-2 px-2 md:px-4 transition-all duration-200 hover:bg-primary/10",
                  pathname?.startsWith("/settings") ? "bg-primary/10 text-primary" : "",
                )}
                asChild
              >
                <Link href="/settings">
                  <Settings className="h-5 w-5" />
                  <span className="hidden md:inline-flex">Settings</span>
                </Link>
              </Button>
            </TooltipTrigger>
            <TooltipContent side="right" className="md:hidden">
              Settings
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
      </div>
    </div>
  )
}
