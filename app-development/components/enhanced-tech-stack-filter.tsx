"use client"

import { useState, useEffect } from "react"
import { Check, ChevronDown, X, Filter, Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog"
import { useAppContext } from "@/context/app-context"
import type { TechStack } from "@/mock/data/tech-stacks"

interface EnhancedTechStackFilterProps {
  techStacks: TechStack[]
  variant?: "default" | "compact" | "inline"
  showCreateOption?: boolean
  onChange?: (selectedIds: string[]) => void
}

export default function EnhancedTechStackFilter({
  techStacks,
  variant = "default",
  showCreateOption = false,
  onChange,
}: EnhancedTechStackFilterProps) {
  const { selectedTechStacks, toggleTechStack, clearTechStacks } = useAppContext()
  const [open, setOpen] = useState(false)
  const [searchValue, setSearchValue] = useState("")
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false)
  const [newTechName, setNewTechName] = useState("")
  const [newTechColor, setNewTechColor] = useState("#6366f1")
  const [newTechCategories, setNewTechCategories] = useState("")

  // Sync with parent component if onChange is provided
  useEffect(() => {
    if (onChange) {
      onChange(selectedTechStacks)
    }
  }, [selectedTechStacks, onChange])

  const selectedTechStacksData = techStacks.filter((tech) => selectedTechStacks.includes(tech.id))

  const handleCreateTechStack = () => {
    // In a real app, this would make an API call
    console.log("Creating new tech stack:", {
      name: newTechName,
      color: newTechColor,
      categories: newTechCategories.split(",").map((cat) => cat.trim()),
    })

    // Reset form and close dialog
    setNewTechName("")
    setNewTechColor("#6366f1")
    setNewTechCategories("")
    setIsCreateDialogOpen(false)
  }

  if (variant === "compact") {
    return (
      <div className="flex flex-col space-y-2">
        <div className="flex items-center">
          <Input
            placeholder="Search technologies..."
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
            className="h-9"
          />
          {selectedTechStacks.length > 0 && (
            <Button variant="ghost" size="sm" onClick={clearTechStacks} className="ml-2">
              Clear
            </Button>
          )}
        </div>
        <div className="flex flex-wrap gap-1">
          {techStacks
            .filter(
              (tech) =>
                tech.name.toLowerCase().includes(searchValue.toLowerCase()) ||
                tech.categories.some((cat) => cat.toLowerCase().includes(searchValue.toLowerCase())),
            )
            .slice(0, 10)
            .map((tech) => (
              <Badge
                key={tech.id}
                variant={selectedTechStacks.includes(tech.id) ? "default" : "outline"}
                className="cursor-pointer"
                onClick={() => toggleTechStack(tech.id)}
              >
                {tech.name}
                {selectedTechStacks.includes(tech.id) && <X className="ml-1 h-3 w-3" />}
              </Badge>
            ))}

          {showCreateOption && (
            <Badge
              variant="outline"
              className="cursor-pointer border-dashed"
              onClick={() => setIsCreateDialogOpen(true)}
            >
              <Plus className="mr-1 h-3 w-3" />
              Add New
            </Badge>
          )}
        </div>

        {/* Create Tech Stack Dialog */}
        <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Create New Technology</DialogTitle>
              <DialogDescription>Add a new technology to the platform</DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <label htmlFor="tech-name" className="text-sm font-medium">
                  Name
                </label>
                <Input
                  id="tech-name"
                  value={newTechName}
                  onChange={(e) => setNewTechName(e.target.value)}
                  placeholder="e.g., Svelte, Rust, AWS Lambda"
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="tech-color" className="text-sm font-medium">
                  Brand Color
                </label>
                <div className="flex items-center space-x-2">
                  <Input
                    id="tech-color"
                    type="color"
                    value={newTechColor}
                    onChange={(e) => setNewTechColor(e.target.value)}
                    className="w-12 h-9 p-1"
                  />
                  <div
                    className="w-8 h-8 rounded-full border border-border"
                    style={{ backgroundColor: newTechColor }}
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label htmlFor="tech-categories" className="text-sm font-medium">
                  Categories
                </label>
                <Input
                  id="tech-categories"
                  value={newTechCategories}
                  onChange={(e) => setNewTechCategories(e.target.value)}
                  placeholder="frontend, backend, cloud (comma separated)"
                />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsCreateDialogOpen(false)}>
                Cancel
              </Button>
              <Button onClick={handleCreateTechStack}>Create</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    )
  }

  if (variant === "inline") {
    return (
      <div className="flex flex-wrap gap-1">
        {techStacks.slice(0, 8).map((tech) => (
          <Badge
            key={tech.id}
            variant={selectedTechStacks.includes(tech.id) ? "default" : "outline"}
            className="cursor-pointer"
            style={{
              backgroundColor: selectedTechStacks.includes(tech.id) ? tech.color : "transparent",
              borderColor: tech.color,
              color: selectedTechStacks.includes(tech.id) ? "white" : undefined,
            }}
            onClick={() => toggleTechStack(tech.id)}
          >
            {tech.name}
          </Badge>
        ))}
        {techStacks.length > 8 && (
          <Popover>
            <PopoverTrigger asChild>
              <Badge variant="outline" className="cursor-pointer">
                +{techStacks.length - 8} more
              </Badge>
            </PopoverTrigger>
            <PopoverContent className="w-64 p-2">
              <div className="flex flex-wrap gap-1">
                {techStacks.slice(8).map((tech) => (
                  <Badge
                    key={tech.id}
                    variant={selectedTechStacks.includes(tech.id) ? "default" : "outline"}
                    className="cursor-pointer"
                    style={{
                      backgroundColor: selectedTechStacks.includes(tech.id) ? tech.color : "transparent",
                      borderColor: tech.color,
                      color: selectedTechStacks.includes(tech.id) ? "white" : undefined,
                    }}
                    onClick={() => toggleTechStack(tech.id)}
                  >
                    {tech.name}
                  </Badge>
                ))}
              </div>
            </PopoverContent>
          </Popover>
        )}
      </div>
    )
  }

  return (
    <div className="flex flex-col space-y-4">
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button
            variant="outline"
            role="combobox"
            aria-expanded={open}
            className="justify-between w-full md:w-[250px]"
          >
            <div className="flex items-center">
              <Filter className="mr-2 h-4 w-4" />
              {selectedTechStacks.length > 0 ? `${selectedTechStacks.length} selected` : "Select technologies..."}
            </div>
            <ChevronDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-full md:w-[250px] p-0">
          <Command>
            <CommandInput placeholder="Search technologies..." className="h-9" />
            <CommandList>
              <CommandEmpty>
                <div className="py-3 px-4 text-sm text-center">
                  <p>No technology found.</p>
                  {showCreateOption && (
                    <Button
                      variant="link"
                      className="mt-1 h-auto p-0"
                      onClick={() => {
                        setOpen(false)
                        setIsCreateDialogOpen(true)
                      }}
                    >
                      Create new technology
                    </Button>
                  )}
                </div>
              </CommandEmpty>
              <CommandGroup className="max-h-[300px] overflow-auto">
                {techStacks.map((tech) => (
                  <CommandItem
                    key={tech.id}
                    value={tech.name}
                    onSelect={() => {
                      toggleTechStack(tech.id)
                    }}
                  >
                    <div className="mr-2 h-4 w-4 rounded-full" style={{ backgroundColor: tech.color }}></div>
                    {tech.name}
                    <Check
                      className={cn(
                        "ml-auto h-4 w-4",
                        selectedTechStacks.includes(tech.id) ? "opacity-100" : "opacity-0",
                      )}
                    />
                  </CommandItem>
                ))}
              </CommandGroup>
            </CommandList>
          </Command>
        </PopoverContent>
      </Popover>

      {selectedTechStacksData.length > 0 && (
        <div>
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-sm font-medium">Selected Technologies</h3>
            <Button variant="ghost" size="sm" onClick={clearTechStacks}>
              Clear all
            </Button>
          </div>
          <div className="flex flex-wrap gap-1">
            {selectedTechStacksData.map((tech) => (
              <Badge key={tech.id} className="flex items-center gap-1 py-1" style={{ backgroundColor: tech.color }}>
                {tech.name}
                <X className="h-3 w-3 cursor-pointer" onClick={() => toggleTechStack(tech.id)} />
              </Badge>
            ))}
          </div>
        </div>
      )}

      {/* Create Tech Stack Dialog */}
      <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Create New Technology</DialogTitle>
            <DialogDescription>Add a new technology to the platform</DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <label htmlFor="tech-name" className="text-sm font-medium">
                Name
              </label>
              <Input
                id="tech-name"
                value={newTechName}
                onChange={(e) => setNewTechName(e.target.value)}
                placeholder="e.g., Svelte, Rust, AWS Lambda"
              />
            </div>
            <div className="space-y-2">
              <label htmlFor="tech-color" className="text-sm font-medium">
                Brand Color
              </label>
              <div className="flex items-center space-x-2">
                <Input
                  id="tech-color"
                  type="color"
                  value={newTechColor}
                  onChange={(e) => setNewTechColor(e.target.value)}
                  className="w-12 h-9 p-1"
                />
                <div className="w-8 h-8 rounded-full border border-border" style={{ backgroundColor: newTechColor }} />
              </div>
            </div>
            <div className="space-y-2">
              <label htmlFor="tech-categories" className="text-sm font-medium">
                Categories
              </label>
              <Input
                id="tech-categories"
                value={newTechCategories}
                onChange={(e) => setNewTechCategories(e.target.value)}
                placeholder="frontend, backend, cloud (comma separated)"
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsCreateDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleCreateTechStack}>Create</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
