"use client"

import { useRouter } from "next/navigation"
import { useEffect } from "react"

export default function Home() {
  const router = useRouter()
  
  useEffect(() => {
    router.push("/dashboard")
  }, [router])
  
  return (
    <main className="min-h-screen bg-background flex items-center justify-center">
      <p className="text-muted-foreground">Loading dashboard...</p>
    </main>
  )
}
