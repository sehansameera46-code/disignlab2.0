'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { isAuthenticated } from '@/lib/auth'
import { useStore } from '@/store/useStore'

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const router = useRouter()
  const { isAuthenticated: storeAuth, setAuthenticated } = useStore()

  useEffect(() => {
    const checkAuth = () => {
      const auth = isAuthenticated()
      setAuthenticated(auth)
      if (!auth) {
        router.push('/admin/login')
      }
    }
    checkAuth()
  }, [router, setAuthenticated])

  if (!storeAuth) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-cyan animate-pulse">Checking authentication...</div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      {children}
    </div>
  )
}
