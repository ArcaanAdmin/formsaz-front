"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
  Search,
  Filter,
  Download,
  Eye,
  Trash2,
  Calendar,
  MoreHorizontal,
  FileText,
  Check,
  X,
  Clock,
  MapPin,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Checkbox } from "@/components/ui/checkbox"
import { Badge } from "@/components/ui/badge"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Separator } from "@/components/ui/separator"
import { mockSubmissions, mockForms } from "@/lib/mock-data"

export default function SubmissionsPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedForm, setSelectedForm] = useState<string>("all")
  const [selectedStatus, setSelectedStatus] = useState<string>("all")
  const [selectedSubmissions, setSelectedSubmissions] = useState<string[]>([])
  const [viewSubmission, setViewSubmission] = useState<(typeof mockSubmissions)[0] | null>(null)

  const filteredSubmissions = mockSubmissions.filter((submission) => {
    const matchesSearch = submission.id.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesForm = selectedForm === "all" || submission.formId === selectedForm
    const matchesStatus = selectedStatus === "all" || submission.status === selectedStatus
    return matchesSearch && matchesForm && matchesStatus
  })

  const toggleSelectAll = () => {
    if (selectedSubmissions.length === filteredSubmissions.length) {
      setSelectedSubmissions([])
    } else {
      setSelectedSubmissions(filteredSubmissions.map((s) => s.id))
    }
  }

  const toggleSelect = (id: string) => {
    setSelectedSubmissions((prev) => (prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id]))
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "new":
        return <Badge className="bg-primary/10 text-primary border-0">New</Badge>
      case "read":
        return <Badge variant="secondary">Read</Badge>
      case "spam":
        return <Badge variant="destructive">Spam</Badge>
      default:
        return <Badge variant="outline">{status}</Badge>
    }
  }

  const getFormName = (formId: string) => {
    const form = mockForms.find((f) => f.id === formId)
    return form?.name || "Unknown Form"
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Submissions</h1>
          <p className="text-muted-foreground">View and manage all form submissions</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm">
            <Download className="mr-2 h-4 w-4" />
            Export
          </Button>
        </div>
      </div>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search submissions..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
        <div className="flex items-center gap-2">
          <Select value={selectedForm} onValueChange={setSelectedForm}>
            <SelectTrigger className="w-[180px]">
              <FileText className="mr-2 h-4 w-4" />
              <SelectValue placeholder="All Forms" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Forms</SelectItem>
              {mockForms.map((form) => (
                <SelectItem key={form.id} value={form.id}>
                  {form.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select value={selectedStatus} onValueChange={setSelectedStatus}>
            <SelectTrigger className="w-[140px]">
              <Filter className="mr-2 h-4 w-4" />
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="new">New</SelectItem>
              <SelectItem value="read">Read</SelectItem>
              <SelectItem value="spam">Spam</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {selectedSubmissions.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-4 rounded-lg border bg-muted/50 p-3"
        >
          <span className="text-sm font-medium">{selectedSubmissions.length} selected</span>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm">
              <Check className="mr-2 h-4 w-4" />
              Mark as Read
            </Button>
            <Button variant="outline" size="sm">
              <X className="mr-2 h-4 w-4" />
              Mark as Spam
            </Button>
            <Button variant="destructive" size="sm">
              <Trash2 className="mr-2 h-4 w-4" />
              Delete
            </Button>
          </div>
        </motion.div>
      )}

      <div className="rounded-lg border bg-card">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-12">
                <Checkbox
                  checked={selectedSubmissions.length === filteredSubmissions.length && filteredSubmissions.length > 0}
                  onCheckedChange={toggleSelectAll}
                />
              </TableHead>
              <TableHead>Form</TableHead>
              <TableHead>Submitted</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Preview</TableHead>
              <TableHead className="w-12"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            <AnimatePresence>
              {filteredSubmissions.map((submission, index) => (
                <motion.tr
                  key={submission.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.02 }}
                  className="group"
                >
                  <TableCell>
                    <Checkbox
                      checked={selectedSubmissions.includes(submission.id)}
                      onCheckedChange={() => toggleSelect(submission.id)}
                    />
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10">
                        <FileText className="h-4 w-4 text-primary" />
                      </div>
                      <div>
                        <p className="font-medium">{getFormName(submission.formId)}</p>
                        <p className="text-xs text-muted-foreground">ID: {submission.id.slice(0, 8)}</p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Calendar className="h-4 w-4" />
                      {new Date(submission.submittedAt).toLocaleDateString()}
                    </div>
                  </TableCell>
                  <TableCell>{getStatusBadge(submission.status)}</TableCell>
                  <TableCell>
                    <p className="max-w-[200px] truncate text-sm text-muted-foreground">
                      {Object.values(submission.data).slice(0, 2).join(", ")}
                    </p>
                  </TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="opacity-0 group-hover:opacity-100">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={() => setViewSubmission(submission)}>
                          <Eye className="mr-2 h-4 w-4" />
                          View Details
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <Download className="mr-2 h-4 w-4" />
                          Export
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem className="text-destructive">
                          <Trash2 className="mr-2 h-4 w-4" />
                          Delete
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </motion.tr>
              ))}
            </AnimatePresence>
          </TableBody>
        </Table>

        {filteredSubmissions.length === 0 && (
          <div className="flex flex-col items-center justify-center py-12">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-muted">
              <FileText className="h-8 w-8 text-muted-foreground" />
            </div>
            <h3 className="mt-4 text-lg font-medium">No submissions found</h3>
            <p className="mt-1 text-sm text-muted-foreground">Try adjusting your filters or search query</p>
          </div>
        )}
      </div>

      <Dialog open={!!viewSubmission} onOpenChange={() => setViewSubmission(null)}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Submission Details</DialogTitle>
          </DialogHeader>
          {viewSubmission && (
            <ScrollArea className="max-h-[60vh]">
              <div className="space-y-6">
                <div className="flex items-center justify-between rounded-lg bg-muted/50 p-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                      <FileText className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium">{getFormName(viewSubmission.formId)}</p>
                      <p className="text-xs text-muted-foreground">Submission ID: {viewSubmission.id}</p>
                    </div>
                  </div>
                  {getStatusBadge(viewSubmission.status)}
                </div>

                <div className="grid gap-4">
                  <div className="flex items-center gap-6 text-sm">
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Clock className="h-4 w-4" />
                      {new Date(viewSubmission.submittedAt).toLocaleString()}
                    </div>
                    {viewSubmission.metadata?.ipAddress && (
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <MapPin className="h-4 w-4" />
                        {viewSubmission.metadata.ipAddress}
                      </div>
                    )}
                  </div>
                </div>

                <Separator />

                <div className="space-y-4">
                  <h4 className="font-medium">Form Data</h4>
                  <div className="space-y-3">
                    {Object.entries(viewSubmission.data).map(([key, value]) => (
                      <div key={key} className="rounded-lg border p-3">
                        <p className="text-xs font-medium uppercase text-muted-foreground">{key.replace(/_/g, " ")}</p>
                        <p className="mt-1">{String(value)}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {viewSubmission.metadata && (
                  <>
                    <Separator />
                    <div className="space-y-4">
                      <h4 className="font-medium">Metadata</h4>
                      <div className="grid gap-3 sm:grid-cols-2">
                        {viewSubmission.metadata.browser && (
                          <div className="rounded-lg border p-3">
                            <p className="text-xs font-medium uppercase text-muted-foreground">Browser</p>
                            <p className="mt-1 text-sm">{viewSubmission.metadata.browser}</p>
                          </div>
                        )}
                        {viewSubmission.metadata.device && (
                          <div className="rounded-lg border p-3">
                            <p className="text-xs font-medium uppercase text-muted-foreground">Device</p>
                            <p className="mt-1 text-sm">{viewSubmission.metadata.device}</p>
                          </div>
                        )}
                      </div>
                    </div>
                  </>
                )}
              </div>
            </ScrollArea>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
