"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import {
  Search,
  FileText,
  Users,
  MessageSquare,
  ClipboardCheck,
  Calendar,
  Star,
  Briefcase,
  ShoppingCart,
  Heart,
  GraduationCap,
  Building2,
  ArrowRight,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import Link from "next/link"

const categories = [
  { id: "all", label: "All Templates", icon: FileText },
  { id: "contact", label: "Contact", icon: MessageSquare },
  { id: "survey", label: "Survey", icon: ClipboardCheck },
  { id: "registration", label: "Registration", icon: Users },
  { id: "feedback", label: "Feedback", icon: Star },
  { id: "application", label: "Application", icon: Briefcase },
  { id: "order", label: "Order Forms", icon: ShoppingCart },
]

const templates = [
  {
    id: "1",
    name: "Contact Form",
    description: "Simple contact form for customer inquiries",
    category: "contact",
    icon: MessageSquare,
    popular: true,
    fields: 4,
    color: "#6366f1",
  },
  {
    id: "2",
    name: "Customer Satisfaction Survey",
    description: "Measure customer satisfaction with your product or service",
    category: "survey",
    icon: Star,
    popular: true,
    fields: 8,
    color: "#22c55e",
  },
  {
    id: "3",
    name: "Event Registration",
    description: "Collect attendee information for your next event",
    category: "registration",
    icon: Calendar,
    popular: true,
    fields: 6,
    color: "#f59e0b",
  },
  {
    id: "4",
    name: "Job Application",
    description: "Streamline your hiring process with this application form",
    category: "application",
    icon: Briefcase,
    popular: false,
    fields: 12,
    color: "#8b5cf6",
  },
  {
    id: "5",
    name: "Product Feedback",
    description: "Gather insights about your products from customers",
    category: "feedback",
    icon: Heart,
    popular: false,
    fields: 7,
    color: "#ec4899",
  },
  {
    id: "6",
    name: "Newsletter Signup",
    description: "Grow your email list with a simple signup form",
    category: "contact",
    icon: MessageSquare,
    popular: true,
    fields: 3,
    color: "#14b8a6",
  },
  {
    id: "7",
    name: "Course Registration",
    description: "Enroll students in your courses and programs",
    category: "registration",
    icon: GraduationCap,
    popular: false,
    fields: 10,
    color: "#f97316",
  },
  {
    id: "8",
    name: "Order Form",
    description: "Accept orders for products or services",
    category: "order",
    icon: ShoppingCart,
    popular: true,
    fields: 8,
    color: "#0ea5e9",
  },
  {
    id: "9",
    name: "Employee Survey",
    description: "Collect feedback from your team members",
    category: "survey",
    icon: Building2,
    popular: false,
    fields: 15,
    color: "#a855f7",
  },
  {
    id: "10",
    name: "Support Request",
    description: "Let customers submit support tickets easily",
    category: "contact",
    icon: MessageSquare,
    popular: false,
    fields: 5,
    color: "#ef4444",
  },
  {
    id: "11",
    name: "Lead Generation",
    description: "Capture leads for your sales team",
    category: "contact",
    icon: Users,
    popular: true,
    fields: 6,
    color: "#10b981",
  },
  {
    id: "12",
    name: "Membership Application",
    description: "Process new membership requests",
    category: "application",
    icon: Users,
    popular: false,
    fields: 9,
    color: "#6366f1",
  },
]

export default function TemplatesPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")

  const filteredTemplates = templates.filter((template) => {
    const matchesSearch =
      template.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      template.description.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = selectedCategory === "all" || template.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Templates</h1>
          <p className="text-muted-foreground">Start with a pre-built template and customize it to your needs</p>
        </div>
      </div>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search templates..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
      </div>

      <Tabs value={selectedCategory} onValueChange={setSelectedCategory}>
        <TabsList className="flex-wrap h-auto gap-2 bg-transparent p-0">
          {categories.map((category) => (
            <TabsTrigger
              key={category.id}
              value={category.id}
              className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground rounded-full px-4"
            >
              <category.icon className="h-4 w-4 mr-2" />
              {category.label}
            </TabsTrigger>
          ))}
        </TabsList>

        <TabsContent value={selectedCategory} className="mt-6">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {filteredTemplates.map((template, index) => (
              <motion.div
                key={template.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <Card className="group h-full hover:shadow-lg transition-all hover:border-primary/50">
                  <CardContent className="p-5">
                    <div className="flex items-start justify-between mb-4">
                      <div
                        className="flex h-12 w-12 items-center justify-center rounded-xl"
                        style={{ backgroundColor: `${template.color}15` }}
                      >
                        <template.icon className="h-6 w-6" style={{ color: template.color }} />
                      </div>
                      {template.popular && (
                        <Badge variant="secondary" className="text-xs">
                          Popular
                        </Badge>
                      )}
                    </div>
                    <h3 className="font-semibold mb-1 group-hover:text-primary transition-colors">{template.name}</h3>
                    <p className="text-sm text-muted-foreground line-clamp-2 mb-3">{template.description}</p>
                    <p className="text-xs text-muted-foreground">{template.fields} fields</p>
                  </CardContent>
                  <CardFooter className="p-5 pt-0">
                    <Button className="w-full gap-2 group-hover:gap-3 transition-all" asChild>
                      <Link href="/builder">
                        Use Template
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    </Button>
                  </CardFooter>
                </Card>
              </motion.div>
            ))}
          </div>

          {filteredTemplates.length === 0 && (
            <div className="flex flex-col items-center justify-center py-12">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-muted">
                <FileText className="h-8 w-8 text-muted-foreground" />
              </div>
              <h3 className="mt-4 text-lg font-medium">No templates found</h3>
              <p className="mt-1 text-sm text-muted-foreground">Try adjusting your search or filter criteria</p>
            </div>
          )}
        </TabsContent>
      </Tabs>

      <Card className="bg-gradient-to-r from-primary/10 to-primary/5 border-primary/20">
        <CardContent className="p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <h3 className="font-semibold text-lg">Need a custom template?</h3>
            <p className="text-muted-foreground">
              Start from scratch and build your own form with our drag-and-drop builder.
            </p>
          </div>
          <Button className="gap-2 shrink-0" asChild>
            <Link href="/builder">
              Create from Scratch
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
