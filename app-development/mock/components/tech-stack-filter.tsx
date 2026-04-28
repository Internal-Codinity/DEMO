"use client"

import { useState } from "react"
import { Check, ChevronDown, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"
import type { TechStack } from "../data/tech-stacks"

interface TechStackFilterProps {
  techStacks: TechStack[]
  selectedTechStacks: string[]
  onSelectTechStack: (techStackId: string) => void
  onRemoveTechStack: (techStackId: string) => void
  onClearTechStacks: () => void
  variant?: "default" | "compact"
}

export default function TechStackFilter({
  techStacks,
  selectedTechStacks,
  onSelectTechStack,
  onRemoveTechStack,
  onClearTechStacks,
  variant = "default",
}: TechStackFilterProps) {
  const [open, setOpen] = useState(false)
  const [searchValue, setSearchValue] = useState("")

  const selectedTechStacksData = techStacks.filter((tech) => selectedTechStacks.includes(tech.id))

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
            <Button variant="ghost" size="sm" onClick={onClearTechStacks} className="ml-2">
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
                onClick={() =>
                  selectedTechStacks.includes(tech.id) ? onRemoveTechStack(tech.id) : onSelectTechStack(tech.id)
                }
              >
                {tech.name}
                {selectedTechStacks.includes(tech.id) && <X className="ml-1 h-3 w-3" />}
              </Badge>
            ))}
        </div>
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
            {selectedTechStacks.length > 0 ? `${selectedTechStacks.length} selected` : "Select technologies..."}
            <ChevronDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-full md:w-[250px] p-0">
          <Command>
            <CommandInput placeholder="Search technologies..." className="h-9" />
            <CommandList>
              <CommandEmpty>No technology found.</CommandEmpty>
              <CommandGroup className="max-h-[300px] overflow-auto">
                {techStacks.map((tech) => (
                  <CommandItem
                    key={tech.id}
                    value={tech.name}
                    onSelect={() => {
                      if (selectedTechStacks.includes(tech.id)) {
                        onRemoveTechStack(tech.id)
                      } else {
                        onSelectTechStack(tech.id)
                      }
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
            <Button variant="ghost" size="sm" onClick={onClearTechStacks}>
              Clear all
            </Button>
          </div>
          <div className="flex flex-wrap gap-1">
            {selectedTechStacksData.map((tech) => (
              <Badge key={tech.id} className="flex items-center gap-1 py-1">
                {tech.name}
                <X className="h-3 w-3 cursor-pointer" onClick={() => onRemoveTechStack(tech.id)} />
              </Badge>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
