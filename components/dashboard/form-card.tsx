"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { formatDistanceToNow } from "date-fns"
import { MoreHorizontal, Eye, FileText, Copy, Share2, Trash2, Edit, ExternalLink } from "lucide-react"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import type { Form } from "@/types/form"
import { cn } from "@/lib/utils"

interface FormCardProps {
  form: Form
  index?: number
  onDuplicate?: (formId: string) => void
  onDelete?: (formId: string) => void
}

export function FormCard({ form, index = 0, onDuplicate, onDelete }: FormCardProps) {
  const statusColors = {
    published: "bg-success/10 text-success border-success/20",
    draft: "bg-warning/10 text-warning border-warning/20",
    archived: "bg-muted text-muted-foreground border-muted",
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
      whileHover={{ y: -2 }}
    >
      <Card className="group overflow-hidden transition-all hover:shadow-lg hover:border-primary/20">
        <CardContent className="p-5">
          <div className="flex items-start justify-between gap-4">
            <div className="flex-1 space-y-1.5">
              <div className="flex items-center gap-2">
                <Link
                  href={`/builder/${form.id}`}
                  className="text-base font-semibold text-foreground hover:text-primary transition-colors line-clamp-1"
                >
                  {form.name}
                </Link>
                <Badge variant="outline" className={cn("text-xs capitalize", statusColors[form.status])}>
                  {form.status}
                </Badge>
              </div>
              {form.description && <p className="text-sm text-muted-foreground line-clamp-2">{form.description}</p>}
            </div>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <MoreHorizontal className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-48">
                <DropdownMenuItem asChild>
                  <Link href={`/builder/${form.id}`}>
                    <Edit className="mr-2 h-4 w-4" />
                    Edit
                  </Link>
                </DropdownMenuItem>
                {form.status === "published" && (
                  <DropdownMenuItem asChild>
                    <Link href={`/forms/${form.slug}`} target="_blank">
                      <ExternalLink className="mr-2 h-4 w-4" />
                      View Live
                    </Link>
                  </DropdownMenuItem>
                )}
                <DropdownMenuItem onClick={() => onDuplicate?.(form.id)}>
                  <Copy className="mr-2 h-4 w-4" />
                  Duplicate
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <Share2 className="mr-2 h-4 w-4" />
                  Share
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  onClick={() => onDelete?.(form.id)}
                  className="text-destructive focus:text-destructive"
                >
                  <Trash2 className="mr-2 h-4 w-4" />
                  Delete
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </CardContent>
        <CardFooter className="border-t bg-muted/30 px-5 py-3">
          <div className="flex w-full items-center justify-between text-sm text-muted-foreground">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1.5">
                <Eye className="h-4 w-4" />
                <span>{form.viewCount.toLocaleString()}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <FileText className="h-4 w-4" />
                <span>{form.submissionCount.toLocaleString()}</span>
              </div>
            </div>
            <span>Updated {formatDistanceToNow(new Date(form.updatedAt), { addSuffix: true })}</span>
          </div>
        </CardFooter>
      </Card>
    </motion.div>
  )
}
