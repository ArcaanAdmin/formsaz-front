"use client"

import type React from "react"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { motion } from "framer-motion"
import { DashboardSidebar } from "@/components/dashboard/sidebar"
import { useUIStore } from "@/store/ui-store"
import { useAuthStore } from "@/store/auth-store"

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const { sidebarOpen } = useUIStore()
  const { isAuthenticated, user } = useAuthStore()
  const router = useRouter()

  useEffect(() => {
    // Auto-login for demo purposes
    if (!isAuthenticated) {
      useAuthStore.getState().login("demo@formflow.io", "demo")
    }
  }, [isAuthenticated])

  return (
    <div className="min-h-screen bg-background">
      <DashboardSidebar />
      <motion.main
        initial={false}
        animate={{ marginLeft: sidebarOpen ? 260 : 72 }}
        transition={{ duration: 0.2, ease: "easeInOut" }}
        className="min-h-screen"
      >
        {children}
      </motion.main>
    </div>
  )
}
