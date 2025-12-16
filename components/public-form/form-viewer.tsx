"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { CheckCircle2, ChevronLeft, ChevronRight, Loader2, Send } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { FormFieldRenderer } from "./form-field-renderer"
import type { Form, FormField } from "@/types/form"

interface FormViewerProps {
  form: Form
  onSubmit?: (data: Record<string, unknown>) => Promise<void>
}

export function FormViewer({ form, onSubmit }: FormViewerProps) {
  const [currentPage, setCurrentPage] = useState(0)
  const [formData, setFormData] = useState<Record<string, unknown>>({})
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const totalPages = form.pages.length
  const currentPageData = form.pages[currentPage]
  const currentFields = form.fields.filter((f) => f.pageIndex === currentPage)
  const progress = ((currentPage + 1) / totalPages) * 100

  const validateField = (field: FormField, value: unknown): string | undefined => {
    if (field.required && !value) {
      return `${field.label} is required`
    }

    if (field.type === "email" && value) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
      if (!emailRegex.test(value as string)) {
        return "Please enter a valid email address"
      }
    }

    if (field.validation) {
      for (const rule of field.validation) {
        switch (rule.type) {
          case "minLength":
            if (typeof value === "string" && value.length < (rule.value as number)) {
              return rule.message || `Minimum ${rule.value} characters required`
            }
            break
          case "maxLength":
            if (typeof value === "string" && value.length > (rule.value as number)) {
              return rule.message || `Maximum ${rule.value} characters allowed`
            }
            break
          case "min":
            if (typeof value === "number" && value < (rule.value as number)) {
              return rule.message || `Minimum value is ${rule.value}`
            }
            break
          case "max":
            if (typeof value === "number" && value > (rule.value as number)) {
              return rule.message || `Maximum value is ${rule.value}`
            }
            break
          case "pattern":
            if (typeof value === "string" && !new RegExp(rule.value as string).test(value)) {
              return rule.message || "Invalid format"
            }
            break
        }
      }
    }

    return undefined
  }

  const validateCurrentPage = (): boolean => {
    const newErrors: Record<string, string> = {}
    let isValid = true

    for (const field of currentFields) {
      const error = validateField(field, formData[field.name])
      if (error) {
        newErrors[field.name] = error
        isValid = false
      }
    }

    setErrors(newErrors)
    return isValid
  }

  const handleFieldChange = (fieldName: string, value: unknown) => {
    setFormData((prev) => ({ ...prev, [fieldName]: value }))
    if (errors[fieldName]) {
      setErrors((prev) => {
        const newErrors = { ...prev }
        delete newErrors[fieldName]
        return newErrors
      })
    }
  }

  const handleNext = () => {
    if (validateCurrentPage() && currentPage < totalPages - 1) {
      setCurrentPage((prev) => prev + 1)
    }
  }

  const handlePrev = () => {
    if (currentPage > 0) {
      setCurrentPage((prev) => prev - 1)
    }
  }

  const handleSubmit = async () => {
    if (!validateCurrentPage()) return

    setIsSubmitting(true)
    try {
      if (onSubmit) {
        await onSubmit(formData)
      } else {
        await new Promise((resolve) => setTimeout(resolve, 1500))
      }
      setIsSubmitted(true)
    } catch (error) {
      console.error("Submission error:", error)
    } finally {
      setIsSubmitting(false)
    }
  }

  if (isSubmitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex flex-col items-center justify-center py-12 text-center"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", delay: 0.2 }}
          className="flex h-20 w-20 items-center justify-center rounded-full"
          style={{ backgroundColor: `${form.theme.primaryColor}20` }}
        >
          <CheckCircle2 className="h-10 w-10" style={{ color: form.theme.primaryColor }} />
        </motion.div>
        <motion.h2
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-6 text-2xl font-bold"
        >
          Thank You!
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mt-2 text-muted-foreground max-w-md"
        >
          {form.settings.successMessage}
        </motion.p>
        {form.settings.redirectUrl && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }} className="mt-6">
            <Button
              onClick={() => (window.location.href = form.settings.redirectUrl!)}
              style={{ backgroundColor: form.theme.primaryColor }}
            >
              Continue
            </Button>
          </motion.div>
        )}
      </motion.div>
    )
  }

  return (
    <div className="w-full max-w-2xl mx-auto">
      <Card
        className="overflow-hidden"
        style={{
          borderRadius: form.theme.borderRadius,
        }}
      >
        <CardHeader className="space-y-4">
          {form.theme.logo && (
            <img src={form.theme.logo || "/placeholder.svg"} alt="Logo" className="h-10 w-auto object-contain" />
          )}
          <div>
            <h1 className="text-2xl font-bold">{form.name}</h1>
            {form.description && <p className="text-muted-foreground mt-1">{form.description}</p>}
          </div>
          {totalPages > 1 && (
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">
                  Page {currentPage + 1} of {totalPages}
                </span>
                <span className="font-medium">{Math.round(progress)}%</span>
              </div>
              <Progress value={progress} className="h-2" />
            </div>
          )}
        </CardHeader>

        <CardContent>
          <AnimatePresence mode="wait">
            <motion.div
              key={currentPage}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.2 }}
              className="space-y-6"
            >
              {currentPageData?.title && totalPages > 1 && (
                <div className="pb-2 border-b">
                  <h2 className="font-semibold">{currentPageData.title}</h2>
                  {currentPageData.description && (
                    <p className="text-sm text-muted-foreground">{currentPageData.description}</p>
                  )}
                </div>
              )}

              {currentFields
                .sort((a, b) => a.order - b.order)
                .map((field) => (
                  <FormFieldRenderer
                    key={field.id}
                    field={field}
                    value={formData[field.name]}
                    onChange={(value) => handleFieldChange(field.name, value)}
                    error={errors[field.name]}
                    primaryColor={form.theme.primaryColor}
                  />
                ))}
            </motion.div>
          </AnimatePresence>
        </CardContent>

        <CardFooter className="flex justify-between gap-4 bg-muted/30 border-t">
          {totalPages > 1 && currentPage > 0 ? (
            <Button type="button" variant="outline" onClick={handlePrev} className="gap-2 bg-transparent">
              <ChevronLeft className="h-4 w-4" />
              Previous
            </Button>
          ) : (
            <div />
          )}

          {currentPage < totalPages - 1 ? (
            <Button
              type="button"
              onClick={handleNext}
              className="gap-2"
              style={{ backgroundColor: form.theme.primaryColor }}
            >
              Next
              <ChevronRight className="h-4 w-4" />
            </Button>
          ) : (
            <Button
              type="button"
              onClick={handleSubmit}
              disabled={isSubmitting}
              className="gap-2"
              style={{ backgroundColor: form.theme.primaryColor }}
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Submitting...
                </>
              ) : (
                <>
                  <Send className="h-4 w-4" />
                  {form.settings.submitButtonText}
                </>
              )}
            </Button>
          )}
        </CardFooter>
      </Card>

      <p className="text-center text-xs text-muted-foreground mt-4">
        Powered by <span className="font-semibold">FormFlow</span>
      </p>
    </div>
  )
}
