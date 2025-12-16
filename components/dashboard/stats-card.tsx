"use client"

import { motion } from "framer-motion"
import { type LucideIcon, TrendingUp, TrendingDown } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { cn } from "@/lib/utils"

interface StatsCardProps {
  title: string
  value: string | number
  change?: number
  changeLabel?: string
  icon: LucideIcon
  iconColor?: string
  delay?: number
}

export function StatsCard({
  title,
  value,
  change,
  changeLabel,
  icon: Icon,
  iconColor = "text-primary",
  delay = 0,
}: StatsCardProps) {
  const isPositive = change && change > 0
  const isNegative = change && change < 0

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay }}>
      <Card className="relative overflow-hidden">
        <CardContent className="p-6">
          <div className="flex items-start justify-between">
            <div className="space-y-2">
              <p className="text-sm font-medium text-muted-foreground">{title}</p>
              <p className="text-3xl font-bold text-foreground">{value}</p>
              {change !== undefined && (
                <div className="flex items-center gap-1">
                  {isPositive ? (
                    <TrendingUp className="h-4 w-4 text-success" />
                  ) : isNegative ? (
                    <TrendingDown className="h-4 w-4 text-destructive" />
                  ) : null}
                  <span
                    className={cn(
                      "text-sm font-medium",
                      isPositive && "text-success",
                      isNegative && "text-destructive",
                      !isPositive && !isNegative && "text-muted-foreground",
                    )}
                  >
                    {isPositive ? "+" : ""}
                    {change}%
                  </span>
                  {changeLabel && <span className="text-sm text-muted-foreground">{changeLabel}</span>}
                </div>
              )}
            </div>
            <div className={cn("rounded-xl p-3 bg-primary/10", iconColor)}>
              <Icon className={cn("h-6 w-6", iconColor)} />
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}
