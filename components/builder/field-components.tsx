"use client"

import type React from "react"

import {
  Type,
  Mail,
  Hash,
  Phone,
  AlignLeft,
  ChevronDown,
  ListChecks,
  Circle,
  CheckSquare,
  Upload,
  Calendar,
  Clock,
  Star,
  ToggleLeft,
  PenTool,
  Minus,
  Heading,
  FileText,
  LayoutGrid,
  FileX2,
  Repeat,
} from "lucide-react"
import type { FieldType } from "@/types/form"

export interface FieldComponent {
  type: FieldType
  label: string
  icon: React.ComponentType<{ className?: string }>
  category: "basic" | "choice" | "advanced" | "layout"
  defaultProps: {
    label: string
    placeholder?: string
    description?: string
    required: boolean
    [key: string]: unknown
  }
}

export const fieldComponents: FieldComponent[] = [
  // Basic Fields
  {
    type: "text",
    label: "Text Input",
    icon: Type,
    category: "basic",
    defaultProps: {
      label: "Text Input",
      placeholder: "Enter text...",
      required: false,
    },
  },
  {
    type: "email",
    label: "Email",
    icon: Mail,
    category: "basic",
    defaultProps: {
      label: "Email Address",
      placeholder: "name@example.com",
      required: false,
    },
  },
  {
    type: "number",
    label: "Number",
    icon: Hash,
    category: "basic",
    defaultProps: {
      label: "Number",
      placeholder: "0",
      required: false,
    },
  },
  {
    type: "phone",
    label: "Phone",
    icon: Phone,
    category: "basic",
    defaultProps: {
      label: "Phone Number",
      placeholder: "+1 (555) 000-0000",
      required: false,
    },
  },
  {
    type: "textarea",
    label: "Text Area",
    icon: AlignLeft,
    category: "basic",
    defaultProps: {
      label: "Long Text",
      placeholder: "Enter your message...",
      required: false,
      properties: { rows: 4 },
    },
  },
  // Choice Fields
  {
    type: "select",
    label: "Dropdown",
    icon: ChevronDown,
    category: "choice",
    defaultProps: {
      label: "Select Option",
      placeholder: "Choose an option",
      required: false,
      options: [
        { label: "Option 1", value: "option1" },
        { label: "Option 2", value: "option2" },
        { label: "Option 3", value: "option3" },
      ],
    },
  },
  {
    type: "multi-select",
    label: "Multi-Select",
    icon: ListChecks,
    category: "choice",
    defaultProps: {
      label: "Select Multiple",
      placeholder: "Choose options",
      required: false,
      options: [
        { label: "Option 1", value: "option1" },
        { label: "Option 2", value: "option2" },
        { label: "Option 3", value: "option3" },
      ],
    },
  },
  {
    type: "radio",
    label: "Radio Group",
    icon: Circle,
    category: "choice",
    defaultProps: {
      label: "Select One",
      required: false,
      options: [
        { label: "Option 1", value: "option1" },
        { label: "Option 2", value: "option2" },
        { label: "Option 3", value: "option3" },
      ],
    },
  },
  {
    type: "checkbox",
    label: "Checkboxes",
    icon: CheckSquare,
    category: "choice",
    defaultProps: {
      label: "Select All That Apply",
      required: false,
      options: [
        { label: "Option 1", value: "option1" },
        { label: "Option 2", value: "option2" },
        { label: "Option 3", value: "option3" },
      ],
    },
  },
  // Advanced Fields
  {
    type: "file",
    label: "File Upload",
    icon: Upload,
    category: "advanced",
    defaultProps: {
      label: "Upload File",
      description: "Max file size: 10MB",
      required: false,
      properties: {
        accept: "*/*",
        multiple: false,
        maxSize: 10485760,
      },
    },
  },
  {
    type: "date",
    label: "Date",
    icon: Calendar,
    category: "advanced",
    defaultProps: {
      label: "Select Date",
      required: false,
    },
  },
  {
    type: "time",
    label: "Time",
    icon: Clock,
    category: "advanced",
    defaultProps: {
      label: "Select Time",
      required: false,
    },
  },
  {
    type: "datetime",
    label: "Date & Time",
    icon: Calendar,
    category: "advanced",
    defaultProps: {
      label: "Select Date & Time",
      required: false,
    },
  },
  {
    type: "rating",
    label: "Rating",
    icon: Star,
    category: "advanced",
    defaultProps: {
      label: "Rate Your Experience",
      required: false,
      properties: { maxRating: 5 },
    },
  },
  {
    type: "toggle",
    label: "Toggle",
    icon: ToggleLeft,
    category: "advanced",
    defaultProps: {
      label: "Toggle Option",
      description: "Enable or disable this option",
      required: false,
    },
  },
  {
    type: "signature",
    label: "Signature",
    icon: PenTool,
    category: "advanced",
    defaultProps: {
      label: "Signature",
      description: "Sign using your mouse or touchpad",
      required: false,
    },
  },
  // Layout Elements
  {
    type: "divider",
    label: "Divider",
    icon: Minus,
    category: "layout",
    defaultProps: {
      label: "",
      required: false,
    },
  },
  {
    type: "heading",
    label: "Heading",
    icon: Heading,
    category: "layout",
    defaultProps: {
      label: "Section Title",
      description: "Add a description for this section",
      required: false,
      properties: { level: 2 },
    },
  },
  {
    type: "paragraph",
    label: "Paragraph",
    icon: FileText,
    category: "layout",
    defaultProps: {
      label: "Informational Text",
      description: "Add helpful information or instructions here.",
      required: false,
    },
  },
  {
    type: "section",
    label: "Section",
    icon: LayoutGrid,
    category: "layout",
    defaultProps: {
      label: "New Section",
      description: "Group related fields together",
      required: false,
    },
  },
  {
    type: "page-break",
    label: "Page Break",
    icon: FileX2,
    category: "layout",
    defaultProps: {
      label: "Page Break",
      required: false,
    },
  },
  {
    type: "repeater",
    label: "Repeater",
    icon: Repeat,
    category: "layout",
    defaultProps: {
      label: "Repeating Section",
      description: "Allow users to add multiple entries",
      required: false,
      properties: { minItems: 1, maxItems: 10 },
    },
  },
]

export const getFieldComponent = (type: FieldType): FieldComponent | undefined => {
  return fieldComponents.find((f) => f.type === type)
}

export const getFieldsByCategory = (category: FieldComponent["category"]) => {
  return fieldComponents.filter((f) => f.category === category)
}
