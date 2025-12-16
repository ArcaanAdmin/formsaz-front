"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Search, ChevronDown, ChevronRight } from "lucide-react"
import { Input } from "@/components/ui/input"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import { fieldComponents, type FieldComponent } from "./field-components"
import { useFormBuilderStore } from "@/store/form-builder-store"

const categories = [
  { id: "basic", label: "Basic Fields", defaultOpen: true },
  { id: "choice", label: "Choice Fields", defaultOpen: true },
  { id: "advanced", label: "Advanced Fields", defaultOpen: false },
  { id: "layout", label: "Layout Elements", defaultOpen: false },
] as const

export function ComponentsPanel() {
  const [searchQuery, setSearchQuery] = useState("")
  const [openCategories, setOpenCategories] = useState<string[]>(
    categories.filter((c) => c.defaultOpen).map((c) => c.id),
  )
  const { addField, currentPageIndex } = useFormBuilderStore()

  const filteredComponents = fieldComponents.filter((component) =>
    component.label.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  const toggleCategory = (categoryId: string) => {
    setOpenCategories((prev) =>
      prev.includes(categoryId) ? prev.filter((id) => id !== categoryId) : [...prev, categoryId],
    )
  }

  const handleAddField = (component: FieldComponent) => {
    const fieldName = `${component.type}_${Date.now()}`
    addField({
      type: component.type,
      label: component.defaultProps.label,
      name: fieldName,
      placeholder: component.defaultProps.placeholder,
      description: component.defaultProps.description,
      required: component.defaultProps.required,
      disabled: false,
      hidden: false,
      options: component.defaultProps.options,
      properties: component.defaultProps.properties as Record<string, unknown>,
      pageIndex: currentPageIndex,
    })
  }

  return (
    <div className="flex h-full flex-col border-r bg-card">
      {/* Header */}
      <div className="border-b p-4">
        <h2 className="text-sm font-semibold text-foreground mb-3">Components</h2>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search components..."
            className="pl-10 h-9"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      {/* Components List */}
      <ScrollArea className="flex-1">
        <div className="p-3 space-y-2">
          {categories.map((category) => {
            const categoryComponents = filteredComponents.filter((c) => c.category === category.id)
            if (categoryComponents.length === 0) return null

            return (
              <Collapsible
                key={category.id}
                open={openCategories.includes(category.id)}
                onOpenChange={() => toggleCategory(category.id)}
              >
                <CollapsibleTrigger className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-sm font-medium hover:bg-accent transition-colors">
                  <span>{category.label}</span>
                  {openCategories.includes(category.id) ? (
                    <ChevronDown className="h-4 w-4" />
                  ) : (
                    <ChevronRight className="h-4 w-4" />
                  )}
                </CollapsibleTrigger>
                <CollapsibleContent>
                  <div className="grid grid-cols-2 gap-2 p-2">
                    {categoryComponents.map((component) => (
                      <motion.button
                        key={component.type}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => handleAddField(component)}
                        className="flex flex-col items-center gap-2 rounded-lg border border-dashed border-border bg-background p-3 text-center transition-colors hover:border-primary hover:bg-primary/5 cursor-grab active:cursor-grabbing"
                        draggable
                        onDragStart={(e) => {
                          e.dataTransfer.setData("fieldType", component.type)
                        }}
                      >
                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-muted">
                          <component.icon className="h-5 w-5 text-muted-foreground" />
                        </div>
                        <span className="text-xs font-medium text-foreground line-clamp-1">{component.label}</span>
                      </motion.button>
                    ))}
                  </div>
                </CollapsibleContent>
              </Collapsible>
            )
          })}
        </div>
      </ScrollArea>
    </div>
  )
}
