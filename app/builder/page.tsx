"use client"

import { useEffect } from "react"
import { BuilderHeader } from "@/components/builder/builder-header"
import { ComponentsPanel } from "@/components/builder/components-panel"
import { FormCanvas } from "@/components/builder/form-canvas"
import { FieldSettingsPanel } from "@/components/builder/field-settings-panel"
import { useFormBuilderStore } from "@/store/form-builder-store"

export default function BuilderPage() {
  const { resetForm } = useFormBuilderStore()

  useEffect(() => {
    // Reset form state when creating a new form
    resetForm()
  }, [resetForm])

  return (
    <div className="flex h-screen flex-col bg-background">
      <BuilderHeader />
      <div className="flex flex-1 overflow-hidden">
        {/* Left Panel - Components */}
        <div className="w-64 shrink-0">
          <ComponentsPanel />
        </div>

        {/* Center - Canvas */}
        <div className="flex-1">
          <FormCanvas />
        </div>

        {/* Right Panel - Settings */}
        <FieldSettingsPanel />
      </div>
    </div>
  )
}
