"use client"

import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { useEffect, useState } from "react"
import { createClient } from "@/lib/supabase-browser"

export function SiteHeader() {
  const pathname = usePathname()
  const router = useRouter()
  // Use Supabase to check if user is logged in
  const [isLoggedIn, setIsLoggedIn] = useState(false)

  useEffect(() => {
    const supabase = createClient()
    supabase.auth.getUser().then(({ data }) => {
      setIsLoggedIn(!!data.user)
    })
    // Optionally, subscribe to auth changes for real-time updates
    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      setIsLoggedIn(!!session?.user)
    })
    return () => {
      listener?.subscription.unsubscribe()
    }
  }, [])

  const scrollToSection = (sectionId: string) => {
    // If not on the index page, navigate to index with hash
    if (pathname !== "/") {
      router.push(`/#${sectionId}`)
      return
    }

    // If on index page, scroll to section
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" })
    }
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="flex h-16 items-center justify-between px-8 max-w-none">
        <div className="flex items-center gap-8">
          <div className="flex items-center gap-2">
            {/* <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-lg">AI</span>
            </div> */}
            <span className="font-bold text-xl">Amanda</span>
          </div>

          <nav className="hidden md:flex items-center gap-6">
            <button
              onClick={() => scrollToSection("product")}
              className="text-sm font-medium hover:text-primary transition-colors"
            >
              Product
            </button>
            <button
              onClick={() => scrollToSection("how-it-works")}
              className="text-sm font-medium hover:text-primary transition-colors"
            >
              How It Works
            </button>
          </nav>
        </div>

        <div className="flex items-center gap-4">
          {!isLoggedIn ? (
            <Link href="/login">
              <Button variant="ghost" className="hidden sm:inline-flex">
                Log in
              </Button>
            </Link>
          ) : (
            <Button
              variant="ghost"
              className="hidden sm:inline-flex"
              onClick={async () => {
                const supabase = createClient()
                await supabase.auth.signOut()
                router.push("/")
                router.refresh()
              }}
            >
              Log out
            </Button>
          )}
          <Button className="bg-primary hover:bg-primary/90">Get started</Button>
        </div>
      </div>
    </header>
  )
}
