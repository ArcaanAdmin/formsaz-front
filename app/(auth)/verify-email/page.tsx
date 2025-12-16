"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { motion } from "framer-motion"
import { Loader2, Sparkles, Mail, CheckCircle, RefreshCw } from "lucide-react"
import { Button } from "@/components/ui/button"
import { toast } from "sonner"

export default function VerifyEmailPage() {
  const [isVerifying, setIsVerifying] = useState(true)
  const [isVerified, setIsVerified] = useState(false)
  const [canResend, setCanResend] = useState(false)
  const [countdown, setCountdown] = useState(60)

  useEffect(() => {
    // Simulate email verification
    const timer = setTimeout(() => {
      setIsVerifying(false)
      setIsVerified(true)
    }, 2000)

    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    if (countdown > 0 && !canResend) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000)
      return () => clearTimeout(timer)
    } else if (countdown === 0) {
      setCanResend(true)
    }
  }, [countdown, canResend])

  const handleResend = async () => {
    setCanResend(false)
    setCountdown(60)
    toast.success("Verification email sent!")
  }

  if (isVerifying) {
    return (
      <div className="space-y-6 text-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
          className="mx-auto flex h-16 w-16 items-center justify-center"
        >
          <Loader2 className="h-8 w-8 text-primary" />
        </motion.div>

        <div className="space-y-2">
          <h1 className="text-2xl font-bold tracking-tight">Verifying email...</h1>
          <p className="text-muted-foreground">Please wait while we verify your email address.</p>
        </div>
      </div>
    )
  }

  if (isVerified) {
    return (
      <div className="space-y-6 text-center">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-success/10"
        >
          <CheckCircle className="h-8 w-8 text-success" />
        </motion.div>

        <div className="space-y-2">
          <h1 className="text-2xl font-bold tracking-tight">Email verified!</h1>
          <p className="text-muted-foreground">
            Your email has been successfully verified. You can now access all features.
          </p>
        </div>

        <Link href="/dashboard">
          <Button className="w-full">Continue to dashboard</Button>
        </Link>
      </div>
    )
  }

  return (
    <div className="space-y-6 text-center">
      {/* Mobile Logo */}
      <div className="flex items-center justify-center gap-2 lg:hidden">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary">
          <Sparkles className="h-5 w-5 text-primary-foreground" />
        </div>
        <span className="text-xl font-bold">FormFlow</span>
      </div>

      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
        <Mail className="h-8 w-8 text-primary" />
      </div>

      <div className="space-y-2">
        <h1 className="text-2xl font-bold tracking-tight">Verify your email</h1>
        <p className="text-muted-foreground">
          We've sent a verification link to your email. Please check your inbox and click the link to verify.
        </p>
      </div>

      <div className="space-y-3">
        <p className="text-sm text-muted-foreground">Didn't receive the email?</p>
        <Button variant="outline" className="gap-2 bg-transparent" onClick={handleResend} disabled={!canResend}>
          <RefreshCw className="h-4 w-4" />
          {canResend ? "Resend email" : `Resend in ${countdown}s`}
        </Button>
      </div>
    </div>
  )
}
