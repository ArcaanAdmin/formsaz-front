"use client"

import { motion } from "framer-motion"
import { formatDistanceToNow } from "date-fns"
import { FileText, CheckCircle, Eye, AlertCircle, Send } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { cn } from "@/lib/utils"

interface Activity {
  id: string
  type: "submission" | "view" | "published" | "created" | "error"
  message: string
  formName?: string
  timestamp: string
}

const activities: Activity[] = [
  {
    id: "1",
    type: "submission",
    message: "New submission received",
    formName: "Contact Form",
    timestamp: new Date(Date.now() - 5 * 60 * 1000).toISOString(),
  },
  {
    id: "2",
    type: "published",
    message: "Form published",
    formName: "Customer Feedback",
    timestamp: new Date(Date.now() - 30 * 60 * 1000).toISOString(),
  },
  {
    id: "3",
    type: "view",
    message: "25 new views",
    formName: "Event Registration",
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: "4",
    type: "created",
    message: "Form created",
    formName: "Job Application",
    timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: "5",
    type: "submission",
    message: "3 new submissions",
    formName: "Contact Form",
    timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
  },
]

const activityIcons = {
  submission: CheckCircle,
  view: Eye,
  published: Send,
  created: FileText,
  error: AlertCircle,
}

const activityColors = {
  submission: "text-success bg-success/10",
  view: "text-primary bg-primary/10",
  published: "text-accent bg-accent/10",
  created: "text-muted-foreground bg-muted",
  error: "text-destructive bg-destructive/10",
}

export function ActivityFeed() {
  return (
    <Card className="h-full">
      <CardHeader className="pb-3">
        <CardTitle className="text-base font-semibold">Recent Activity</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {activities.map((activity, index) => {
          const Icon = activityIcons[activity.type]
          return (
            <motion.div
              key={activity.id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
              className="flex items-start gap-3"
            >
              <div
                className={cn(
                  "flex h-8 w-8 items-center justify-center rounded-full shrink-0",
                  activityColors[activity.type],
                )}
              >
                <Icon className="h-4 w-4" />
              </div>
              <div className="flex-1 space-y-0.5">
                <p className="text-sm text-foreground">
                  {activity.message}
                  {activity.formName && <span className="font-medium"> — {activity.formName}</span>}
                </p>
                <p className="text-xs text-muted-foreground">
                  {formatDistanceToNow(new Date(activity.timestamp), { addSuffix: true })}
                </p>
              </div>
            </motion.div>
          )
        })}
      </CardContent>
    </Card>
  )
}
