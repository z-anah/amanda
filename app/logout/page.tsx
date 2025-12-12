'use client'

import * as React from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase-browser'
import { AuthLayout } from '@/components/auth'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Loader2, LogOut } from 'lucide-react'

export default function LogoutPage() {
  const router = useRouter()
  const [error, setError] = React.useState<string | null>(null)

  React.useEffect(() => {
    const performLogout = async () => {
      try {
        const supabase = createClient()
        const { error } = await supabase.auth.signOut()

        if (error) {
          setError(error.message)
          return
        }

        // Redirect to home page after successful logout
        router.push('/')
        router.refresh()
      } catch {
        setError('An unexpected error occurred during logout.')
      }
    }

    performLogout()
  }, [router])

  return (
    <AuthLayout>
      <Card className="w-full max-w-md">
        <CardHeader className="space-y-1 text-center">
          <div className="mx-auto w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-2">
            <LogOut className="h-6 w-6 text-primary" />
          </div>
          <CardTitle className="text-2xl font-bold">
            {error ? 'Logout Error' : 'Logging out...'}
          </CardTitle>
          <CardDescription>
            {error ? error : 'Please wait while we sign you out'}
          </CardDescription>
        </CardHeader>
        {!error && (
          <CardContent className="flex justify-center">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </CardContent>
        )}
      </Card>
    </AuthLayout>
  )
}
