"use client"

import { motion } from "framer-motion"
import { GripVertical, Copy, Trash2, Star } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Checkbox } from "@/components/ui/checkbox"
import { Select, SelectTrigger, SelectValue } from "@/components/ui/select"
import { cn } from "@/lib/utils"
import { useFormBuilderStore } from "@/store/form-builder-store"
import { getFieldComponent } from "./field-components"
import type { FormField } from "@/types/form"

interface CanvasFieldProps {
  field: FormField
  index: number
  isSelected: boolean
  onSelect: () => void
  onDragStart?: () => void
  onDragEnd?: () => void
}

export function CanvasField({ field, index, isSelected, onSelect, onDragStart, onDragEnd }: CanvasFieldProps) {
  const { duplicateField, removeField, selectField } = useFormBuilderStore()
  const fieldComponent = getFieldComponent(field.type)
  const Icon = fieldComponent?.icon

  const renderFieldPreview = () => {
    switch (field.type) {
      case "text":
      case "email":
      case "number":
      case "phone":
        return <Input placeholder={field.placeholder} disabled className="pointer-events-none" />

      case "textarea":
        return (
          <Textarea placeholder={field.placeholder} disabled className="pointer-events-none resize-none" rows={3} />
        )

      case "select":
        return (
          <Select disabled>
            <SelectTrigger className="pointer-events-none">
              <SelectValue placeholder={field.placeholder || "Select an option"} />
            </SelectTrigger>
          </Select>
        )

      case "multi-select":
        return (
          <div className="space-y-2">
            {field.options?.map((option) => (
              <div key={option.value} className="flex items-center space-x-2">
                <Checkbox disabled />
                <Label className="text-sm font-normal text-muted-foreground">{option.label}</Label>
              </div>
            ))}
          </div>
        )

      case "radio":
        return (
          <RadioGroup disabled className="space-y-2">
            {field.options?.map((option) => (
              <div key={option.value} className="flex items-center space-x-2">
                <RadioGroupItem value={option.value} disabled />
                <Label className="text-sm font-normal text-muted-foreground">{option.label}</Label>
              </div>
            ))}
          </RadioGroup>
        )

      case "checkbox":
        return (
          <div className="space-y-2">
            {field.options?.map((option) => (
              <div key={option.value} className="flex items-center space-x-2">
                <Checkbox disabled />
                <Label className="text-sm font-normal text-muted-foreground">{option.label}</Label>
              </div>
            ))}
          </div>
        )

      case "date":
      case "time":
      case "datetime":
        return <Input type={field.type === "time" ? "time" : "date"} disabled className="pointer-events-none" />

      case "rating":
        const maxRating = (field.properties?.maxRating as number) || 5
        return (
          <div className="flex gap-1">
            {Array.from({ length: maxRating }).map((_, i) => (
              <Star key={i} className="h-6 w-6 text-muted-foreground/30 fill-muted-foreground/10" />
            ))}
          </div>
        )

      case "toggle":
        return (
          <div className="flex items-center space-x-2">
            <Switch disabled />
            <span className="text-sm text-muted-foreground">Off</span>
          </div>
        )

      case "file":
        return (
          <div className="flex items-center justify-center rounded-lg border-2 border-dashed border-muted-foreground/25 p-6 text-center">
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">Drag and drop or click to upload</p>
              <p className="text-xs text-muted-foreground/70">{field.description}</p>
            </div>
          </div>
        )

      case "signature":
        return (
          <div className="flex items-center justify-center rounded-lg border-2 border-dashed border-muted-foreground/25 p-8 bg-muted/30">
            <p className="text-sm text-muted-foreground">Sign here</p>
          </div>
        )

      case "divider":
        return <hr className="border-border" />

      case "heading":
        return <h3 className="text-lg font-semibold text-foreground">{field.label}</h3>

      case "paragraph":
        return <p className="text-sm text-muted-foreground">{field.description}</p>

      case "section":
        return (
          <div className="rounded-lg border border-dashed border-muted-foreground/25 p-4 bg-muted/20">
            <p className="text-sm text-muted-foreground text-center">Section: {field.label}</p>
          </div>
        )

      case "page-break":
        return (
          <div className="flex items-center gap-2 py-2">
            <div className="flex-1 border-t border-dashed border-muted-foreground/25" />
            <span className="text-xs text-muted-foreground px-2">Page Break</span>
            <div className="flex-1 border-t border-dashed border-muted-foreground/25" />
          </div>
        )

      case "repeater":
        return (
          <div className="rounded-lg border border-dashed border-muted-foreground/25 p-4 bg-muted/20">
            <p className="text-sm text-muted-foreground text-center">Repeater: {field.label}</p>
          </div>
        )

      default:
        return null
    }
  }

  const isLayoutElement = ["divider", "heading", "paragraph", "section", "page-break", "repeater"].includes(field.type)

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.2 }}
      onClick={onSelect}
      className={cn(
        "group relative rounded-lg border bg-card p-4 transition-all cursor-pointer",
        isSelected
          ? "border-primary ring-2 ring-primary/20 shadow-md"
          : "border-border hover:border-primary/50 hover:shadow-sm",
      )}
      draggable
      onDragStart={onDragStart}
      onDragEnd={onDragEnd}
    >
      {/* Drag Handle & Actions */}
      <div className="absolute -left-3 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity">
        <div className="flex h-8 w-6 items-center justify-center rounded-md bg-muted border shadow-sm cursor-grab active:cursor-grabbing">
          <GripVertical className="h-4 w-4 text-muted-foreground" />
        </div>
      </div>

      <div className="absolute -right-2 -top-2 flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
        <Button
          variant="secondary"
          size="icon"
          className="h-7 w-7 shadow-sm"
          onClick={(e) => {
            e.stopPropagation()
            duplicateField(field.id)
          }}
        >
          <Copy className="h-3.5 w-3.5" />
        </Button>
        <Button
          variant="secondary"
          size="icon"
          className="h-7 w-7 shadow-sm text-destructive hover:bg-destructive hover:text-destructive-foreground"
          onClick={(e) => {
            e.stopPropagation()
            removeField(field.id)
          }}
        >
          <Trash2 className="h-3.5 w-3.5" />
        </Button>
      </div>

      {/* Field Content */}
      <div className="space-y-3">
        {/* Label */}
        {!isLayoutElement && (
          <div className="flex items-start gap-2">
            {Icon && (
              <div className="flex h-6 w-6 items-center justify-center rounded bg-muted shrink-0">
                <Icon className="h-3.5 w-3.5 text-muted-foreground" />
              </div>
            )}
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <span className="font-medium text-foreground">{field.label}</span>
                {field.required && <span className="text-destructive">*</span>}
              </div>
              {field.description && <p className="text-xs text-muted-foreground mt-0.5">{field.description}</p>}
            </div>
          </div>
        )}

        {/* Field Preview */}
        <div className={cn(!isLayoutElement && "pl-8")}>{renderFieldPreview()}</div>
      </div>
    </motion.div>
  )
}
