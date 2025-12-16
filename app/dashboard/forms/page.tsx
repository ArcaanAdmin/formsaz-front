"use client"

import { useState, useMemo } from "react"
import Link from "next/link"
import { motion, AnimatePresence } from "framer-motion"
import { Plus, Search, Grid3X3, List, FolderOpen, ArrowUpDown, ChevronDown } from "lucide-react"
import { DashboardHeader } from "@/components/dashboard/header"
import { FormCard } from "@/components/dashboard/form-card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuCheckboxItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent } from "@/components/ui/card"
import { mockForms, mockFolders } from "@/lib/mock-data"
import { cn } from "@/lib/utils"

type ViewMode = "grid" | "list"
type SortField = "name" | "updatedAt" | "submissionCount" | "viewCount"
type SortOrder = "asc" | "desc"

export default function FormsPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [viewMode, setViewMode] = useState<ViewMode>("grid")
  const [statusFilter, setStatusFilter] = useState<string>("all")
  const [folderFilter, setFolderFilter] = useState<string>("all")
  const [sortField, setSortField] = useState<SortField>("updatedAt")
  const [sortOrder, setSortOrder] = useState<SortOrder>("desc")

  const filteredForms = useMemo(() => {
    let forms = [...mockForms]

    // Search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase()
      forms = forms.filter(
        (form) => form.name.toLowerCase().includes(query) || form.description?.toLowerCase().includes(query),
      )
    }

    // Status filter
    if (statusFilter !== "all") {
      forms = forms.filter((form) => form.status === statusFilter)
    }

    // Folder filter
    if (folderFilter !== "all") {
      forms = forms.filter((form) => form.folderId === folderFilter)
    }

    // Sort
    forms.sort((a, b) => {
      let comparison = 0
      switch (sortField) {
        case "name":
          comparison = a.name.localeCompare(b.name)
          break
        case "updatedAt":
          comparison = new Date(a.updatedAt).getTime() - new Date(b.updatedAt).getTime()
          break
        case "submissionCount":
          comparison = a.submissionCount - b.submissionCount
          break
        case "viewCount":
          comparison = a.viewCount - b.viewCount
          break
      }
      return sortOrder === "asc" ? comparison : -comparison
    })

    return forms
  }, [searchQuery, statusFilter, folderFilter, sortField, sortOrder])

  const statusCounts = useMemo(
    () => ({
      all: mockForms.length,
      published: mockForms.filter((f) => f.status === "published").length,
      draft: mockForms.filter((f) => f.status === "draft").length,
      archived: mockForms.filter((f) => f.status === "archived").length,
    }),
    [],
  )

  return (
    <>
      <DashboardHeader title="Forms" description="Create and manage your forms" />

      <div className="p-6 space-y-6">
        {/* Toolbar */}
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-1 items-center gap-3">
            {/* Search */}
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search forms..."
                className="pl-10"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            {/* Folder Filter */}
            <Select value={folderFilter} onValueChange={setFolderFilter}>
              <SelectTrigger className="w-[180px]">
                <FolderOpen className="mr-2 h-4 w-4" />
                <SelectValue placeholder="All folders" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All folders</SelectItem>
                {mockFolders.map((folder) => (
                  <SelectItem key={folder.id} value={folder.id}>
                    <div className="flex items-center gap-2">
                      <div className="h-3 w-3 rounded-full" style={{ backgroundColor: folder.color }} />
                      {folder.name}
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            {/* Sort */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" className="gap-2 bg-transparent">
                  <ArrowUpDown className="h-4 w-4" />
                  Sort
                  <ChevronDown className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-48">
                <DropdownMenuLabel>Sort by</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuCheckboxItem
                  checked={sortField === "updatedAt"}
                  onCheckedChange={() => setSortField("updatedAt")}
                >
                  Last updated
                </DropdownMenuCheckboxItem>
                <DropdownMenuCheckboxItem checked={sortField === "name"} onCheckedChange={() => setSortField("name")}>
                  Name
                </DropdownMenuCheckboxItem>
                <DropdownMenuCheckboxItem
                  checked={sortField === "submissionCount"}
                  onCheckedChange={() => setSortField("submissionCount")}
                >
                  Submissions
                </DropdownMenuCheckboxItem>
                <DropdownMenuCheckboxItem
                  checked={sortField === "viewCount"}
                  onCheckedChange={() => setSortField("viewCount")}
                >
                  Views
                </DropdownMenuCheckboxItem>
                <DropdownMenuSeparator />
                <DropdownMenuCheckboxItem
                  checked={sortOrder === "desc"}
                  onCheckedChange={() => setSortOrder(sortOrder === "asc" ? "desc" : "asc")}
                >
                  {sortOrder === "desc" ? "Descending" : "Ascending"}
                </DropdownMenuCheckboxItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          <div className="flex items-center gap-3">
            {/* View Toggle */}
            <div className="flex items-center rounded-lg border bg-muted p-1">
              <Button
                variant="ghost"
                size="sm"
                className={cn("h-8 px-3", viewMode === "grid" && "bg-background shadow-sm")}
                onClick={() => setViewMode("grid")}
              >
                <Grid3X3 className="h-4 w-4" />
              </Button>
              <Button
                variant="ghost"
                size="sm"
                className={cn("h-8 px-3", viewMode === "list" && "bg-background shadow-sm")}
                onClick={() => setViewMode("list")}
              >
                <List className="h-4 w-4" />
              </Button>
            </div>

            {/* Create Button */}
            <Link href="/builder">
              <Button className="gap-2">
                <Plus className="h-4 w-4" />
                Create Form
              </Button>
            </Link>
          </div>
        </div>

        {/* Status Tabs */}
        <Tabs value={statusFilter} onValueChange={setStatusFilter}>
          <TabsList>
            <TabsTrigger value="all" className="gap-2">
              All
              <Badge variant="secondary" className="ml-1 px-1.5">
                {statusCounts.all}
              </Badge>
            </TabsTrigger>
            <TabsTrigger value="published" className="gap-2">
              Published
              <Badge variant="secondary" className="ml-1 px-1.5">
                {statusCounts.published}
              </Badge>
            </TabsTrigger>
            <TabsTrigger value="draft" className="gap-2">
              Drafts
              <Badge variant="secondary" className="ml-1 px-1.5">
                {statusCounts.draft}
              </Badge>
            </TabsTrigger>
            <TabsTrigger value="archived" className="gap-2">
              Archived
              <Badge variant="secondary" className="ml-1 px-1.5">
                {statusCounts.archived}
              </Badge>
            </TabsTrigger>
          </TabsList>
        </Tabs>

        {/* Forms Grid/List */}
        <AnimatePresence mode="wait">
          {filteredForms.length === 0 ? (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <Card className="border-dashed">
                <CardContent className="flex flex-col items-center justify-center py-16 text-center">
                  <div className="rounded-full bg-muted p-4 mb-4">
                    <FolderOpen className="h-8 w-8 text-muted-foreground" />
                  </div>
                  <h3 className="text-lg font-semibold mb-1">No forms found</h3>
                  <p className="text-muted-foreground mb-4 max-w-sm">
                    {searchQuery ? "Try adjusting your search or filters" : "Create your first form to get started"}
                  </p>
                  <Link href="/builder">
                    <Button className="gap-2">
                      <Plus className="h-4 w-4" />
                      Create Form
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            </motion.div>
          ) : (
            <motion.div
              key={viewMode}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className={cn(viewMode === "grid" ? "grid gap-4 sm:grid-cols-2 lg:grid-cols-3" : "space-y-3")}
            >
              {filteredForms.map((form, index) => (
                <FormCard key={form.id} form={form} index={index} />
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </>
  )
}
