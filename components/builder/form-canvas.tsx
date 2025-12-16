"use client"

import type React from "react"

import { useState, useCallback } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Plus, Eye, Smartphone, Monitor, Tablet } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { cn } from "@/lib/utils"
import { useFormBuilderStore } from "@/store/form-builder-store"
import { CanvasField } from "./canvas-field"
import { fieldComponents } from "./field-components"

type DevicePreview = "desktop" | "tablet" | "mobile"

export function FormCanvas() {
  const {
    fields,
    pages,
    currentPageIndex,
    selectedFieldId,
    selectField,
    previewMode,
    setPreviewMode,
    addField,
    reorderFields,
  } = useFormBuilderStore()

  const [devicePreview, setDevicePreview] = useState<DevicePreview>("desktop")
  const [isDraggingOver, setIsDraggingOver] = useState(false)

  const currentPageFields = fields.filter((f) => f.pageIndex === currentPageIndex).sort((a, b) => a.order - b.order)

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDraggingOver(true)
  }, [])

  const handleDragLeave = useCallback(() => {
    setIsDraggingOver(false)
  }, [])

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault()
      setIsDraggingOver(false)

      const fieldType = e.dataTransfer.getData("fieldType")
      if (!fieldType) return

      const component = fieldComponents.find((f) => f.type === fieldType)
      if (!component) return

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
    },
    [addField, currentPageIndex],
  )

  const deviceWidths = {
    desktop: "100%",
    tablet: "768px",
    mobile: "375px",
  }

  return (
    <div className="flex h-full flex-col bg-muted/30">
      {/* Canvas Header */}
      <div className="flex items-center justify-between border-b bg-background px-4 py-2">
        {/* Page Tabs */}
        <Tabs value={currentPageIndex.toString()} className="w-auto">
          <TabsList className="h-8">
            {pages.map((page, index) => (
              <TabsTrigger
                key={page.id}
                value={index.toString()}
                onClick={() => useFormBuilderStore.getState().setCurrentPage(index)}
                className="text-xs px-3"
              >
                {page.title}
              </TabsTrigger>
            ))}
            <Button
              variant="ghost"
              size="sm"
              className="h-6 w-6 p-0 ml-1"
              onClick={() => useFormBuilderStore.getState().addPage()}
            >
              <Plus className="h-3.5 w-3.5" />
            </Button>
          </TabsList>
        </Tabs>

        <div className="flex items-center gap-2">
          {/* Device Preview */}
          <div className="flex items-center rounded-lg border bg-muted p-0.5">
            <Button
              variant="ghost"
              size="sm"
              className={cn("h-7 px-2", devicePreview === "desktop" && "bg-background shadow-sm")}
              onClick={() => setDevicePreview("desktop")}
            >
              <Monitor className="h-4 w-4" />
            </Button>
            <Button
              variant="ghost"
              size="sm"
              className={cn("h-7 px-2", devicePreview === "tablet" && "bg-background shadow-sm")}
              onClick={() => setDevicePreview("tablet")}
            >
              <Tablet className="h-4 w-4" />
            </Button>
            <Button
              variant="ghost"
              size="sm"
              className={cn("h-7 px-2", devicePreview === "mobile" && "bg-background shadow-sm")}
              onClick={() => setDevicePreview("mobile")}
            >
              <Smartphone className="h-4 w-4" />
            </Button>
          </div>

          {/* Preview Toggle */}
          <Button
            variant={previewMode ? "default" : "outline"}
            size="sm"
            className="gap-2"
            onClick={() => setPreviewMode(!previewMode)}
          >
            <Eye className="h-4 w-4" />
            Preview
          </Button>
        </div>
      </div>

      {/* Canvas Area */}
      <ScrollArea className="flex-1">
        <div className="flex justify-center p-6">
          <motion.div
            animate={{ width: deviceWidths[devicePreview] }}
            transition={{ duration: 0.2 }}
            className="min-h-[600px] w-full max-w-[900px] rounded-xl border bg-background shadow-sm"
          >
            <div
              className={cn(
                "min-h-[600px] p-6 transition-colors",
                isDraggingOver && "bg-primary/5 border-2 border-dashed border-primary/30 rounded-xl",
              )}
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              onClick={() => selectField(null)}
            >
              {currentPageFields.length === 0 ? (
                <div className="flex h-full min-h-[500px] flex-col items-center justify-center text-center">
                  <div className="rounded-full bg-muted p-6 mb-4">
                    <Plus className="h-8 w-8 text-muted-foreground" />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">Start building your form</h3>
                  <p className="text-muted-foreground max-w-sm mb-4">
                    Drag and drop components from the left panel, or click on them to add fields to your form.
                  </p>
                </div>
              ) : (
                <AnimatePresence mode="popLayout">
                  <div className="space-y-4">
                    {currentPageFields.map((field, index) => (
                      <CanvasField
                        key={field.id}
                        field={field}
                        index={index}
                        isSelected={selectedFieldId === field.id}
                        onSelect={() => selectField(field.id)}
                      />
                    ))}
                  </div>
                </AnimatePresence>
              )}
            </div>
          </motion.div>
        </div>
      </ScrollArea>
    </div>
  )
}
