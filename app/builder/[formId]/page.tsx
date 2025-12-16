"use client"

import { useEffect, use } from "react"
import { BuilderHeader } from "@/components/builder/builder-header"
import { ComponentsPanel } from "@/components/builder/components-panel"
import { FormCanvas } from "@/components/builder/form-canvas"
import { FieldSettingsPanel } from "@/components/builder/field-settings-panel"
import { useFormBuilderStore } from "@/store/form-builder-store"
import { mockForms } from "@/lib/mock-data"

export default function EditFormPage({ params }: { params: Promise<{ formId: string }> }) {
  const { formId } = use(params)
  const { loadForm } = useFormBuilderStore()

  useEffect(() => {
    // Load form data
    const form = mockForms.find((f) => f.id === formId)
    if (form) {
      loadForm({
        id: form.id,
        name: form.name,
        description: form.description,
        fields: form.fields,
        pages: form.pages,
        theme: form.theme,
        settings: form.settings,
      })
    }
  }, [formId, loadForm])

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
