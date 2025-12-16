"use client"

import { motion } from "framer-motion"
import { X, Plus, Trash2, GripVertical, Settings, GitBranch } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Textarea } from "@/components/ui/textarea"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Separator } from "@/components/ui/separator"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { useFormBuilderStore } from "@/store/form-builder-store"
import { getFieldComponent } from "./field-components"

export function FieldSettingsPanel() {
  const { fields, selectedFieldId, selectField, updateField } = useFormBuilderStore()
  const selectedField = fields.find((f) => f.id === selectedFieldId)
  const fieldComponent = selectedField ? getFieldComponent(selectedField.type) : null

  if (!selectedField) {
    return (
      <div className="flex h-full flex-col border-l bg-card">
        <div className="border-b p-4">
          <h2 className="text-sm font-semibold text-foreground">Field Settings</h2>
        </div>
        <div className="flex flex-1 items-center justify-center p-6 text-center">
          <div className="space-y-2">
            <Settings className="h-10 w-10 text-muted-foreground/50 mx-auto" />
            <p className="text-sm text-muted-foreground">Select a field to configure its settings</p>
          </div>
        </div>
      </div>
    )
  }

  const hasOptions = ["select", "multi-select", "radio", "checkbox"].includes(selectedField.type)
  const isLayoutElement = ["divider", "page-break"].includes(selectedField.type)

  const handleOptionChange = (index: number, key: "label" | "value", value: string) => {
    const newOptions = [...(selectedField.options || [])]
    newOptions[index] = { ...newOptions[index], [key]: value }
    updateField(selectedField.id, { options: newOptions })
  }

  const handleAddOption = () => {
    const newOptions = [
      ...(selectedField.options || []),
      {
        label: `Option ${(selectedField.options?.length || 0) + 1}`,
        value: `option${(selectedField.options?.length || 0) + 1}`,
      },
    ]
    updateField(selectedField.id, { options: newOptions })
  }

  const handleRemoveOption = (index: number) => {
    const newOptions = selectedField.options?.filter((_, i) => i !== index)
    updateField(selectedField.id, { options: newOptions })
  }

  return (
    <div className="flex h-full flex-col border-l bg-card w-80">
      {/* Header */}
      <div className="flex items-center justify-between border-b p-4">
        <div className="flex items-center gap-2">
          {fieldComponent?.icon && (
            <div className="flex h-7 w-7 items-center justify-center rounded-md bg-primary/10">
              <fieldComponent.icon className="h-4 w-4 text-primary" />
            </div>
          )}
          <div>
            <h2 className="text-sm font-semibold text-foreground">{fieldComponent?.label}</h2>
            <p className="text-xs text-muted-foreground">Configure field</p>
          </div>
        </div>
        <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => selectField(null)}>
          <X className="h-4 w-4" />
        </Button>
      </div>

      {/* Settings Tabs */}
      <Tabs defaultValue="general" className="flex-1 flex flex-col">
        <TabsList className="w-full justify-start rounded-none border-b bg-transparent p-0 h-auto">
          <TabsTrigger
            value="general"
            className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent px-4 py-2"
          >
            General
          </TabsTrigger>
          {!isLayoutElement && (
            <>
              <TabsTrigger
                value="validation"
                className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent px-4 py-2"
              >
                Validation
              </TabsTrigger>
              <TabsTrigger
                value="logic"
                className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent px-4 py-2"
              >
                Logic
              </TabsTrigger>
            </>
          )}
        </TabsList>

        <ScrollArea className="flex-1">
          {/* General Settings */}
          <TabsContent value="general" className="m-0 p-4 space-y-4">
            {!isLayoutElement && (
              <>
                {/* Label */}
                <div className="space-y-2">
                  <Label htmlFor="label">Label</Label>
                  <Input
                    id="label"
                    value={selectedField.label}
                    onChange={(e) => updateField(selectedField.id, { label: e.target.value })}
                  />
                </div>

                {/* Field Name */}
                <div className="space-y-2">
                  <Label htmlFor="name">Field Name</Label>
                  <Input
                    id="name"
                    value={selectedField.name}
                    onChange={(e) => updateField(selectedField.id, { name: e.target.value })}
                    className="font-mono text-sm"
                  />
                  <p className="text-xs text-muted-foreground">Used as the key in form submissions</p>
                </div>

                {/* Placeholder */}
                {!["radio", "checkbox", "toggle", "file", "signature", "rating"].includes(selectedField.type) && (
                  <div className="space-y-2">
                    <Label htmlFor="placeholder">Placeholder</Label>
                    <Input
                      id="placeholder"
                      value={selectedField.placeholder || ""}
                      onChange={(e) => updateField(selectedField.id, { placeholder: e.target.value })}
                    />
                  </div>
                )}

                {/* Description */}
                <div className="space-y-2">
                  <Label htmlFor="description">Description</Label>
                  <Textarea
                    id="description"
                    value={selectedField.description || ""}
                    onChange={(e) => updateField(selectedField.id, { description: e.target.value })}
                    rows={2}
                    placeholder="Help text for this field"
                  />
                </div>

                <Separator />

                {/* Options for choice fields */}
                {hasOptions && (
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <Label>Options</Label>
                      <Button
                        variant="outline"
                        size="sm"
                        className="h-7 text-xs gap-1 bg-transparent"
                        onClick={handleAddOption}
                      >
                        <Plus className="h-3 w-3" />
                        Add
                      </Button>
                    </div>
                    <div className="space-y-2">
                      {selectedField.options?.map((option, index) => (
                        <motion.div
                          key={index}
                          initial={{ opacity: 0, y: -10 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="flex items-center gap-2"
                        >
                          <GripVertical className="h-4 w-4 text-muted-foreground cursor-grab" />
                          <Input
                            value={option.label}
                            onChange={(e) => handleOptionChange(index, "label", e.target.value)}
                            placeholder="Label"
                            className="h-8"
                          />
                          <Input
                            value={option.value}
                            onChange={(e) => handleOptionChange(index, "value", e.target.value)}
                            placeholder="Value"
                            className="h-8 w-24 font-mono text-xs"
                          />
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8 text-muted-foreground hover:text-destructive"
                            onClick={() => handleRemoveOption(index)}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                )}

                <Separator />

                {/* Toggles */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label>Required</Label>
                      <p className="text-xs text-muted-foreground">Field must be filled</p>
                    </div>
                    <Switch
                      checked={selectedField.required}
                      onCheckedChange={(checked) => updateField(selectedField.id, { required: checked })}
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label>Disabled</Label>
                      <p className="text-xs text-muted-foreground">Field is read-only</p>
                    </div>
                    <Switch
                      checked={selectedField.disabled}
                      onCheckedChange={(checked) => updateField(selectedField.id, { disabled: checked })}
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label>Hidden</Label>
                      <p className="text-xs text-muted-foreground">Field is not visible</p>
                    </div>
                    <Switch
                      checked={selectedField.hidden}
                      onCheckedChange={(checked) => updateField(selectedField.id, { hidden: checked })}
                    />
                  </div>
                </div>
              </>
            )}

            {/* Layout element settings */}
            {selectedField.type === "heading" && (
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="headingText">Heading Text</Label>
                  <Input
                    id="headingText"
                    value={selectedField.label}
                    onChange={(e) => updateField(selectedField.id, { label: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="headingDesc">Description</Label>
                  <Textarea
                    id="headingDesc"
                    value={selectedField.description || ""}
                    onChange={(e) => updateField(selectedField.id, { description: e.target.value })}
                    rows={2}
                  />
                </div>
              </div>
            )}

            {selectedField.type === "paragraph" && (
              <div className="space-y-2">
                <Label htmlFor="paragraphText">Paragraph Text</Label>
                <Textarea
                  id="paragraphText"
                  value={selectedField.description || ""}
                  onChange={(e) => updateField(selectedField.id, { description: e.target.value })}
                  rows={4}
                />
              </div>
            )}
          </TabsContent>

          {/* Validation Settings */}
          <TabsContent value="validation" className="m-0 p-4 space-y-4">
            <Accordion type="single" collapsible className="w-full">
              <AccordionItem value="length">
                <AccordionTrigger className="text-sm">Text Length</AccordionTrigger>
                <AccordionContent className="space-y-3 pt-2">
                  <div className="grid grid-cols-2 gap-2">
                    <div className="space-y-1">
                      <Label className="text-xs">Min Length</Label>
                      <Input type="number" placeholder="0" className="h-8" />
                    </div>
                    <div className="space-y-1">
                      <Label className="text-xs">Max Length</Label>
                      <Input type="number" placeholder="∞" className="h-8" />
                    </div>
                  </div>
                </AccordionContent>
              </AccordionItem>

              {selectedField.type === "number" && (
                <AccordionItem value="number">
                  <AccordionTrigger className="text-sm">Number Range</AccordionTrigger>
                  <AccordionContent className="space-y-3 pt-2">
                    <div className="grid grid-cols-2 gap-2">
                      <div className="space-y-1">
                        <Label className="text-xs">Minimum</Label>
                        <Input type="number" placeholder="-∞" className="h-8" />
                      </div>
                      <div className="space-y-1">
                        <Label className="text-xs">Maximum</Label>
                        <Input type="number" placeholder="∞" className="h-8" />
                      </div>
                    </div>
                  </AccordionContent>
                </AccordionItem>
              )}

              <AccordionItem value="pattern">
                <AccordionTrigger className="text-sm">Pattern (Regex)</AccordionTrigger>
                <AccordionContent className="space-y-3 pt-2">
                  <div className="space-y-1">
                    <Label className="text-xs">Pattern</Label>
                    <Input placeholder="^[a-zA-Z]+$" className="h-8 font-mono text-xs" />
                  </div>
                  <div className="space-y-1">
                    <Label className="text-xs">Error Message</Label>
                    <Input placeholder="Invalid format" className="h-8" />
                  </div>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="custom">
                <AccordionTrigger className="text-sm">Custom Validation</AccordionTrigger>
                <AccordionContent className="space-y-3 pt-2">
                  <div className="space-y-1">
                    <Label className="text-xs">Custom Error Message</Label>
                    <Textarea placeholder="Please enter a valid value" rows={2} />
                  </div>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </TabsContent>

          {/* Conditional Logic */}
          <TabsContent value="logic" className="m-0 p-4 space-y-4">
            <div className="flex items-center justify-center p-6 text-center">
              <div className="space-y-2">
                <GitBranch className="h-8 w-8 text-muted-foreground/50 mx-auto" />
                <h4 className="font-medium">Conditional Logic</h4>
                <p className="text-sm text-muted-foreground">
                  Show, hide, or modify this field based on other field values
                </p>
                <Button variant="outline" size="sm" className="mt-2 bg-transparent">
                  Add Condition
                </Button>
              </div>
            </div>
          </TabsContent>
        </ScrollArea>
      </Tabs>
    </div>
  )
}
