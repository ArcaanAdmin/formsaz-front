"use client"

import type React from "react"

import { useState, useRef } from "react"
import { motion } from "framer-motion"
import { Star, Upload, X } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Separator } from "@/components/ui/separator"
import { cn } from "@/lib/utils"
import type { FormField } from "@/types/form"

interface FormFieldRendererProps {
  field: FormField
  value: unknown
  onChange: (value: unknown) => void
  error?: string
  primaryColor?: string
}

export function FormFieldRenderer({ field, value, onChange, error, primaryColor = "#6366f1" }: FormFieldRendererProps) {
  const [isDragging, setIsDragging] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const renderField = () => {
    switch (field.type) {
      case "text":
      case "email":
      case "phone":
        return (
          <Input
            type={field.type === "email" ? "email" : field.type === "phone" ? "tel" : "text"}
            placeholder={field.placeholder}
            value={(value as string) || ""}
            onChange={(e) => onChange(e.target.value)}
            className={cn("transition-all focus:ring-2", error && "border-destructive")}
            style={{ "--tw-ring-color": primaryColor } as React.CSSProperties}
          />
        )

      case "number":
        return (
          <Input
            type="number"
            placeholder={field.placeholder}
            value={(value as string) || ""}
            onChange={(e) => onChange(e.target.value)}
            className={cn(error && "border-destructive")}
          />
        )

      case "textarea":
        return (
          <Textarea
            placeholder={field.placeholder}
            value={(value as string) || ""}
            onChange={(e) => onChange(e.target.value)}
            rows={(field.properties?.rows as number) || 4}
            className={cn(error && "border-destructive")}
          />
        )

      case "select":
        return (
          <Select value={(value as string) || ""} onValueChange={onChange}>
            <SelectTrigger className={cn(error && "border-destructive")}>
              <SelectValue placeholder={field.placeholder || "Select an option"} />
            </SelectTrigger>
            <SelectContent>
              {field.options?.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        )

      case "multi-select":
        const selectedValues = (value as string[]) || []
        return (
          <div className="space-y-2">
            {field.options?.map((option) => (
              <div key={option.value} className="flex items-center space-x-2">
                <Checkbox
                  id={`${field.id}-${option.value}`}
                  checked={selectedValues.includes(option.value)}
                  onCheckedChange={(checked) => {
                    if (checked) {
                      onChange([...selectedValues, option.value])
                    } else {
                      onChange(selectedValues.filter((v) => v !== option.value))
                    }
                  }}
                />
                <Label htmlFor={`${field.id}-${option.value}`} className="text-sm font-normal cursor-pointer">
                  {option.label}
                </Label>
              </div>
            ))}
          </div>
        )

      case "radio":
        return (
          <RadioGroup value={(value as string) || ""} onValueChange={onChange} className="space-y-2">
            {field.options?.map((option) => (
              <div key={option.value} className="flex items-center space-x-2">
                <RadioGroupItem value={option.value} id={`${field.id}-${option.value}`} />
                <Label htmlFor={`${field.id}-${option.value}`} className="text-sm font-normal cursor-pointer">
                  {option.label}
                </Label>
              </div>
            ))}
          </RadioGroup>
        )

      case "checkbox":
        if (!field.options || field.options.length === 0) {
          return (
            <div className="flex items-center space-x-2">
              <Checkbox id={field.id} checked={(value as boolean) || false} onCheckedChange={onChange} />
              <Label htmlFor={field.id} className="text-sm font-normal cursor-pointer">
                {field.description || "I agree"}
              </Label>
            </div>
          )
        }
        const checkedValues = (value as string[]) || []
        return (
          <div className="space-y-2">
            {field.options.map((option) => (
              <div key={option.value} className="flex items-center space-x-2">
                <Checkbox
                  id={`${field.id}-${option.value}`}
                  checked={checkedValues.includes(option.value)}
                  onCheckedChange={(checked) => {
                    if (checked) {
                      onChange([...checkedValues, option.value])
                    } else {
                      onChange(checkedValues.filter((v) => v !== option.value))
                    }
                  }}
                />
                <Label htmlFor={`${field.id}-${option.value}`} className="text-sm font-normal cursor-pointer">
                  {option.label}
                </Label>
              </div>
            ))}
          </div>
        )

      case "date":
        return (
          <Input
            type="date"
            value={(value as string) || ""}
            onChange={(e) => onChange(e.target.value)}
            className={cn(error && "border-destructive")}
          />
        )

      case "time":
        return (
          <Input
            type="time"
            value={(value as string) || ""}
            onChange={(e) => onChange(e.target.value)}
            className={cn(error && "border-destructive")}
          />
        )

      case "datetime":
        return (
          <Input
            type="datetime-local"
            value={(value as string) || ""}
            onChange={(e) => onChange(e.target.value)}
            className={cn(error && "border-destructive")}
          />
        )

      case "rating":
        const maxRating = (field.properties?.maxRating as number) || 5
        const currentRating = (value as number) || 0
        return (
          <div className="flex items-center gap-1">
            {Array.from({ length: maxRating }, (_, i) => (
              <motion.button
                key={i}
                type="button"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => onChange(i + 1)}
                className="focus:outline-none"
              >
                <Star
                  className={cn(
                    "h-8 w-8 transition-colors",
                    i < currentRating ? "fill-yellow-400 text-yellow-400" : "text-muted-foreground/30",
                  )}
                />
              </motion.button>
            ))}
          </div>
        )

      case "toggle":
        return (
          <div className="flex items-center space-x-3">
            <Switch checked={(value as boolean) || false} onCheckedChange={onChange} />
            {field.description && <span className="text-sm text-muted-foreground">{field.description}</span>}
          </div>
        )

      case "file":
        const files = (value as File[]) || []
        return (
          <div className="space-y-3">
            <div
              className={cn(
                "border-2 border-dashed rounded-lg p-6 text-center transition-colors cursor-pointer",
                isDragging ? "border-primary bg-primary/5" : "border-muted-foreground/25 hover:border-primary/50",
              )}
              onDragOver={(e) => {
                e.preventDefault()
                setIsDragging(true)
              }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={(e) => {
                e.preventDefault()
                setIsDragging(false)
                const droppedFiles = Array.from(e.dataTransfer.files)
                onChange([...files, ...droppedFiles])
              }}
              onClick={() => fileInputRef.current?.click()}
            >
              <Upload className="h-8 w-8 mx-auto text-muted-foreground mb-2" />
              <p className="text-sm text-muted-foreground">Drag & drop files here, or click to browse</p>
              {field.description && <p className="text-xs text-muted-foreground/70 mt-1">{field.description}</p>}
              <input
                ref={fileInputRef}
                type="file"
                className="hidden"
                multiple={field.properties?.multiple as boolean}
                accept={field.properties?.accept as string}
                onChange={(e) => {
                  const selectedFiles = Array.from(e.target.files || [])
                  onChange([...files, ...selectedFiles])
                }}
              />
            </div>
            {files.length > 0 && (
              <div className="space-y-2">
                {files.map((file, i) => (
                  <div key={i} className="flex items-center justify-between p-2 rounded-lg bg-muted">
                    <span className="text-sm truncate">{file.name}</span>
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      className="h-6 w-6"
                      onClick={() => {
                        onChange(files.filter((_, index) => index !== i))
                      }}
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                ))}
              </div>
            )}
          </div>
        )

      case "signature":
        return (
          <div className="border rounded-lg p-4 min-h-[150px] flex items-center justify-center bg-muted/30">
            <p className="text-sm text-muted-foreground">Signature pad - Click and draw your signature</p>
          </div>
        )

      case "divider":
        return <Separator className="my-2" />

      case "heading":
        const level = (field.properties?.level as number) || 2
        const HeadingContent = (
          <div className="space-y-1">
            {level === 1 && <h1 className="text-2xl font-bold">{field.label}</h1>}
            {level === 2 && <h2 className="text-xl font-semibold">{field.label}</h2>}
            {level === 3 && <h3 className="text-lg font-semibold">{field.label}</h3>}
            {level === 4 && <h4 className="text-base font-semibold">{field.label}</h4>}
            {level === 5 && <h5 className="text-sm font-semibold">{field.label}</h5>}
            {level === 6 && <h6 className="text-sm font-medium">{field.label}</h6>}
            {field.description && <p className="text-sm text-muted-foreground">{field.description}</p>}
          </div>
        )
        return HeadingContent

      case "paragraph":
        return (
          <div className="prose prose-sm dark:prose-invert">
            <p className="text-muted-foreground">{field.description}</p>
          </div>
        )

      case "section":
        return (
          <div className="rounded-lg border bg-muted/30 p-4">
            <h3 className="font-medium mb-1">{field.label}</h3>
            {field.description && <p className="text-sm text-muted-foreground">{field.description}</p>}
          </div>
        )

      default:
        return (
          <Input
            placeholder={field.placeholder}
            value={(value as string) || ""}
            onChange={(e) => onChange(e.target.value)}
          />
        )
    }
  }

  const isLayoutField = ["divider", "heading", "paragraph", "section", "page-break"].includes(field.type)

  if (isLayoutField) {
    return <div className="py-2">{renderField()}</div>
  }

  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-2">
      <Label htmlFor={field.id} className="text-sm font-medium">
        {field.label}
        {field.required && <span className="text-destructive ml-1">*</span>}
      </Label>
      {field.description && !["toggle", "checkbox"].includes(field.type) && (
        <p className="text-xs text-muted-foreground">{field.description}</p>
      )}
      {renderField()}
      {error && (
        <motion.p
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          className="text-xs text-destructive"
        >
          {error}
        </motion.p>
      )}
    </motion.div>
  )
}
