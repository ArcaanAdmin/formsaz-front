"use client"
import { FileText, Users, TrendingUp, MousePointerClick, Plus, ArrowRight } from "lucide-react"
import Link from "next/link"
import { DashboardHeader } from "@/components/dashboard/header"
import { StatsCard } from "@/components/dashboard/stats-card"
import { FormCard } from "@/components/dashboard/form-card"
import { ActivityFeed } from "@/components/dashboard/activity-feed"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { mockForms } from "@/lib/mock-data"

export default function DashboardPage() {
  const recentForms = mockForms.slice(0, 3)
  const totalSubmissions = mockForms.reduce((sum, form) => sum + form.submissionCount, 0)
  const totalViews = mockForms.reduce((sum, form) => sum + form.viewCount, 0)
  const conversionRate = ((totalSubmissions / totalViews) * 100).toFixed(1)

  return (
    <>
      <DashboardHeader title="Dashboard" description="Welcome back! Here's an overview of your forms." />

      <div className="p-6 space-y-6">
        {/* Stats Grid */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatsCard
            title="Total Forms"
            value={mockForms.length}
            change={12}
            changeLabel="vs last month"
            icon={FileText}
            delay={0}
          />
          <StatsCard
            title="Total Submissions"
            value={totalSubmissions}
            change={23}
            changeLabel="vs last month"
            icon={Users}
            iconColor="text-success"
            delay={0.1}
          />
          <StatsCard
            title="Total Views"
            value={totalViews.toLocaleString()}
            change={8}
            changeLabel="vs last month"
            icon={MousePointerClick}
            iconColor="text-accent"
            delay={0.2}
          />
          <StatsCard
            title="Conversion Rate"
            value={`${conversionRate}%`}
            change={5.2}
            changeLabel="vs last month"
            icon={TrendingUp}
            iconColor="text-warning"
            delay={0.3}
          />
        </div>

        {/* Main Content Grid */}
        <div className="grid gap-6 lg:grid-cols-3">
          {/* Recent Forms */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-foreground">Recent Forms</h2>
              <Link href="/dashboard/forms">
                <Button variant="ghost" size="sm" className="gap-1">
                  View all
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
            </div>
            <div className="space-y-4">
              {recentForms.map((form, index) => (
                <FormCard key={form.id} form={form} index={index} />
              ))}
            </div>

            {/* Quick Actions */}
            <Card className="border-dashed">
              <CardContent className="flex items-center justify-center p-8">
                <Link href="/builder">
                  <Button size="lg" className="gap-2">
                    <Plus className="h-5 w-5" />
                    Create New Form
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>

          {/* Activity Feed */}
          <div className="lg:col-span-1">
            <ActivityFeed />
          </div>
        </div>
      </div>
    </>
  )
}
