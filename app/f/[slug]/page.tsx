"use client"

import { useEffect, useState } from "react"
import { notFound } from "next/navigation"
import { motion } from "framer-motion"
import { FormViewer } from "@/components/public-form/form-viewer"
import { mockForms } from "@/lib/mock-data"
import type { Form } from "@/types/form"
import { Loader2 } from "lucide-react"

interface PublicFormPageProps {
  params: Promise<{ slug: string }>
}

export default function PublicFormPage({ params }: PublicFormPageProps) {
  const [form, setForm] = useState<Form | null>(null)
  const [loading, setLoading] = useState(true)
  const [slug, setSlug] = useState<string | null>(null)

  useEffect(() => {
    params.then((p) => setSlug(p.slug))
  }, [params])

  useEffect(() => {
    if (!slug) return

    const fetchForm = async () => {
      await new Promise((resolve) => setTimeout(resolve, 500))
      const foundForm = mockForms.find((f) => f.slug === slug)
      if (foundForm && foundForm.status === "published") {
        setForm(foundForm)
      }
      setLoading(false)
    }

    fetchForm()
  }, [slug])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ backgroundColor: "#f8fafc" }}>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col items-center gap-4">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
          <p className="text-muted-foreground">Loading form...</p>
        </motion.div>
      </div>
    )
  }

  if (!form) {
    notFound()
  }

  const handleSubmit = async (data: Record<string, unknown>) => {
    console.log("Form submitted:", data)
    await new Promise((resolve) => setTimeout(resolve, 1500))
  }

  return (
    <div className="min-h-screen py-8 px-4" style={{ backgroundColor: form.theme.backgroundColor }}>
      <FormViewer form={form} onSubmit={handleSubmit} />
    </div>
  )
}
