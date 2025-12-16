import { create } from "zustand"
import { persist } from "zustand/middleware"
import type { FormField, FormPage, FormTheme, FormSettings } from "@/types/form"

interface FormBuilderState {
  formId: string | null
  formName: string
  formDescription: string
  fields: FormField[]
  pages: FormPage[]
  theme: FormTheme
  settings: FormSettings
  selectedFieldId: string | null
  isDirty: boolean
  previewMode: boolean
  currentPageIndex: number

  // Actions
  setFormId: (id: string | null) => void
  setFormName: (name: string) => void
  setFormDescription: (description: string) => void
  addField: (field: Omit<FormField, "id" | "order">) => void
  updateField: (id: string, updates: Partial<FormField>) => void
  removeField: (id: string) => void
  duplicateField: (id: string) => void
  reorderFields: (startIndex: number, endIndex: number) => void
  selectField: (id: string | null) => void
  setPreviewMode: (mode: boolean) => void
  setTheme: (theme: Partial<FormTheme>) => void
  setSettings: (settings: Partial<FormSettings>) => void
  addPage: () => void
  removePage: (pageIndex: number) => void
  setCurrentPage: (pageIndex: number) => void
  resetForm: () => void
  loadForm: (form: {
    id: string
    name: string
    description?: string
    fields: FormField[]
    pages: FormPage[]
    theme: FormTheme
    settings: FormSettings
  }) => void
}

const defaultTheme: FormTheme = {
  primaryColor: "#6366f1",
  backgroundColor: "#ffffff",
  fontFamily: "Geist",
  borderRadius: "0.5rem",
}

const defaultSettings: FormSettings = {
  submitButtonText: "Submit",
  successMessage: "Thank you for your submission!",
  notifyEmails: [],
  captchaEnabled: false,
  savePartialResponses: false,
  allowMultipleSubmissions: true,
}

const generateId = () => Math.random().toString(36).substring(2, 11)

export const useFormBuilderStore = create<FormBuilderState>()(
  persist(
    (set, get) => ({
      formId: null,
      formName: "Untitled Form",
      formDescription: "",
      fields: [],
      pages: [{ id: generateId(), title: "Page 1", fields: [] }],
      theme: defaultTheme,
      settings: defaultSettings,
      selectedFieldId: null,
      isDirty: false,
      previewMode: false,
      currentPageIndex: 0,

      setFormId: (id) => set({ formId: id }),

      setFormName: (name) => set({ formName: name, isDirty: true }),

      setFormDescription: (description) => set({ formDescription: description, isDirty: true }),

      addField: (field) => {
        const id = generateId()
        const { fields, currentPageIndex, pages } = get()
        const pageFields = fields.filter((f) => f.pageIndex === currentPageIndex)
        const order = pageFields.length

        const newField: FormField = {
          ...field,
          id,
          order,
          pageIndex: currentPageIndex,
        }

        const updatedPages = [...pages]
        updatedPages[currentPageIndex] = {
          ...updatedPages[currentPageIndex],
          fields: [...updatedPages[currentPageIndex].fields, id],
        }

        set({
          fields: [...fields, newField],
          pages: updatedPages,
          selectedFieldId: id,
          isDirty: true,
        })
      },

      updateField: (id, updates) =>
        set((state) => ({
          fields: state.fields.map((field) => (field.id === id ? { ...field, ...updates } : field)),
          isDirty: true,
        })),

      removeField: (id) =>
        set((state) => {
          const field = state.fields.find((f) => f.id === id)
          if (!field) return state

          const updatedPages = state.pages.map((page) => ({
            ...page,
            fields: page.fields.filter((fId) => fId !== id),
          }))

          return {
            fields: state.fields.filter((f) => f.id !== id),
            pages: updatedPages,
            selectedFieldId: state.selectedFieldId === id ? null : state.selectedFieldId,
            isDirty: true,
          }
        }),

      duplicateField: (id) => {
        const { fields, pages } = get()
        const field = fields.find((f) => f.id === id)
        if (!field) return

        const newId = generateId()
        const newField: FormField = {
          ...field,
          id: newId,
          label: `${field.label} (Copy)`,
          name: `${field.name}_copy`,
          order: field.order + 1,
        }

        const updatedFields = fields.map((f) =>
          f.pageIndex === field.pageIndex && f.order > field.order ? { ...f, order: f.order + 1 } : f,
        )

        const updatedPages = pages.map((page, idx) =>
          idx === field.pageIndex
            ? {
                ...page,
                fields: [...page.fields.slice(0, field.order + 1), newId, ...page.fields.slice(field.order + 1)],
              }
            : page,
        )

        set({
          fields: [...updatedFields, newField],
          pages: updatedPages,
          selectedFieldId: newId,
          isDirty: true,
        })
      },

      reorderFields: (startIndex, endIndex) =>
        set((state) => {
          const { currentPageIndex, fields } = state
          const pageFields = fields.filter((f) => f.pageIndex === currentPageIndex).sort((a, b) => a.order - b.order)

          const [removed] = pageFields.splice(startIndex, 1)
          pageFields.splice(endIndex, 0, removed)

          const reorderedPageFields = pageFields.map((field, index) => ({
            ...field,
            order: index,
          }))

          const otherFields = fields.filter((f) => f.pageIndex !== currentPageIndex)

          return {
            fields: [...otherFields, ...reorderedPageFields],
            isDirty: true,
          }
        }),

      selectField: (id) => set({ selectedFieldId: id }),

      setPreviewMode: (mode) => set({ previewMode: mode }),

      setTheme: (theme) => set((state) => ({ theme: { ...state.theme, ...theme }, isDirty: true })),

      setSettings: (settings) => set((state) => ({ settings: { ...state.settings, ...settings }, isDirty: true })),

      addPage: () =>
        set((state) => {
          const newPage: FormPage = {
            id: generateId(),
            title: `Page ${state.pages.length + 1}`,
            fields: [],
          }
          return {
            pages: [...state.pages, newPage],
            currentPageIndex: state.pages.length,
            isDirty: true,
          }
        }),

      removePage: (pageIndex) =>
        set((state) => {
          if (state.pages.length === 1) return state

          const fieldsToRemove = state.fields.filter((f) => f.pageIndex === pageIndex).map((f) => f.id)

          const updatedFields = state.fields
            .filter((f) => f.pageIndex !== pageIndex)
            .map((f) => (f.pageIndex > pageIndex ? { ...f, pageIndex: f.pageIndex - 1 } : f))

          const updatedPages = state.pages.filter((_, idx) => idx !== pageIndex)
          const newCurrentPage = Math.min(state.currentPageIndex, updatedPages.length - 1)

          return {
            fields: updatedFields,
            pages: updatedPages,
            currentPageIndex: newCurrentPage,
            selectedFieldId: fieldsToRemove.includes(state.selectedFieldId || "") ? null : state.selectedFieldId,
            isDirty: true,
          }
        }),

      setCurrentPage: (pageIndex) => set({ currentPageIndex: pageIndex }),

      resetForm: () =>
        set({
          formId: null,
          formName: "Untitled Form",
          formDescription: "",
          fields: [],
          pages: [{ id: generateId(), title: "Page 1", fields: [] }],
          theme: defaultTheme,
          settings: defaultSettings,
          selectedFieldId: null,
          isDirty: false,
          previewMode: false,
          currentPageIndex: 0,
        }),

      loadForm: (form) =>
        set({
          formId: form.id,
          formName: form.name,
          formDescription: form.description || "",
          fields: form.fields,
          pages: form.pages,
          theme: form.theme,
          settings: form.settings,
          selectedFieldId: null,
          isDirty: false,
          previewMode: false,
          currentPageIndex: 0,
        }),
    }),
    {
      name: "form-builder-storage",
      partialize: (state) => ({
        formId: state.formId,
        formName: state.formName,
        formDescription: state.formDescription,
        fields: state.fields,
        pages: state.pages,
        theme: state.theme,
        settings: state.settings,
      }),
    },
  ),
)
