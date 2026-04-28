"use client"

import { useState, createContext, useContext, type ReactNode } from "react"
import { ChevronRight, ChevronDown } from "lucide-react"
import { cn } from "@/lib/utils"

interface TreeContextType {
  expandedItems: Record<string, boolean>
  toggleItem: (id: string) => void
}

const TreeContext = createContext<TreeContextType>({
  expandedItems: {},
  toggleItem: () => {},
})

interface TreeViewProps {
  children: ReactNode
  className?: string
}

export function TreeView({ children, className }: TreeViewProps) {
  const [expandedItems, setExpandedItems] = useState<Record<string, boolean>>({})

  const toggleItem = (id: string) => {
    setExpandedItems((prev) => ({
      ...prev,
      [id]: !prev[id],
    }))
  }

  return (
    <TreeContext.Provider value={{ expandedItems, toggleItem }}>
      <div className={cn("text-sm", className)}>{children}</div>
    </TreeContext.Provider>
  )
}

interface TreeItemProps {
  id: string
  label: string
  children?: ReactNode
  icon?: ReactNode
  defaultExpanded?: boolean
  onClick?: () => void
}

export function TreeItem({ id, label, children, icon, defaultExpanded = false, onClick }: TreeItemProps) {
  const { expandedItems, toggleItem } = useContext(TreeContext)
  const isExpanded = expandedItems[id] === undefined ? defaultExpanded : expandedItems[id]
  const hasChildren = Boolean(children)

  return (
    <div>
      <div
        className={cn("flex items-center rounded-md px-2 py-1 hover:bg-secondary", onClick && "cursor-pointer")}
        onClick={() => {
          if (hasChildren) {
            toggleItem(id)
          }
          onClick?.()
        }}
      >
        {hasChildren ? (
          isExpanded ? (
            <ChevronDown className="mr-1 h-3.5 w-3.5 text-muted-foreground" />
          ) : (
            <ChevronRight className="mr-1 h-3.5 w-3.5 text-muted-foreground" />
          )
        ) : (
          <span className="mr-1 w-3.5" />
        )}
        {icon && <span className="mr-1.5">{icon}</span>}
        <span className="truncate">{label}</span>
      </div>
      {hasChildren && isExpanded && <div className="ml-4">{children}</div>}
    </div>
  )
}
