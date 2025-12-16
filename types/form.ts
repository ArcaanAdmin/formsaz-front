export type FieldType =
  | "text"
  | "email"
  | "number"
  | "phone"
  | "textarea"
  | "select"
  | "multi-select"
  | "radio"
  | "checkbox"
  | "file"
  | "date"
  | "time"
  | "datetime"
  | "rating"
  | "toggle"
  | "signature"
  | "divider"
  | "heading"
  | "paragraph"
  | "section"
  | "page-break"
  | "repeater"

export interface ValidationRule {
  type: "required" | "min" | "max" | "minLength" | "maxLength" | "pattern" | "email" | "url" | "custom"
  value?: string | number
  message?: string
}

export interface ConditionalLogic {
  id: string
  field: string
  operator:
    | "equals"
    | "not_equals"
    | "contains"
    | "not_contains"
    | "greater_than"
    | "less_than"
    | "is_empty"
    | "is_not_empty"
  value: string
  action: "show" | "hide" | "enable" | "disable" | "require"
}

export interface FieldOption {
  label: string
  value: string
}

export interface FormField {
  id: string
  type: FieldType
  label: string
  name: string
  placeholder?: string
  description?: string
  defaultValue?: string | string[] | boolean | number
  required: boolean
  disabled: boolean
  hidden: boolean
  options?: FieldOption[]
  validation?: ValidationRule[]
  conditionalLogic?: ConditionalLogic[]
  properties?: Record<string, unknown>
  order: number
  pageIndex: number
}

export interface FormPage {
  id: string
  title: string
  description?: string
  fields: string[]
}

export interface FormTheme {
  primaryColor: string
  backgroundColor: string
  fontFamily: string
  borderRadius: string
  logo?: string
}

export interface FormSettings {
  submitButtonText: string
  successMessage: string
  redirectUrl?: string
  notifyEmails: string[]
  captchaEnabled: boolean
  savePartialResponses: boolean
  allowMultipleSubmissions: boolean
}

export interface Form {
  id: string
  name: string
  description?: string
  slug: string
  status: "draft" | "published" | "archived"
  fields: FormField[]
  pages: FormPage[]
  theme: FormTheme
  settings: FormSettings
  folderId?: string
  createdAt: string
  updatedAt: string
  publishedAt?: string
  viewCount: number
  submissionCount: number
}

export interface FormSubmission {
  id: string
  formId: string
  data: Record<string, unknown>
  metadata: {
    ip?: string
    ipAddress?: string
    userAgent?: string
    device?: string
    browser?: string
    country?: string
    city?: string
    referrer?: string
  }
  status: "pending" | "completed" | "spam" | "new" | "read"
  submittedAt?: string
  createdAt: string
}

export interface FormFolder {
  id: string
  name: string
  color: string
  formCount: number
}

export interface User {
  id: string
  email: string
  name: string
  avatar?: string
  role: "owner" | "admin" | "member"
  organizationId: string
}

export interface Organization {
  id: string
  name: string
  slug: string
  logo?: string
  members: User[]
  plan: "free" | "pro" | "enterprise"
}
