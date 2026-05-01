'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { getSession, clearSession, type Session } from '@/lib/auth'

export function useAuth(requireAuth = true) {
  const router  = useRouter()
  const [session, setSession] = useState<Session | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const s = getSession()
    if (!s && requireAuth) {
      router.replace('/login')
      return
    }
    setSession(s)
    setLoading(false)
  }, [requireAuth, router])

  function logout() {
    clearSession()
    router.push('/login')
  }

  return { session, loading, logout }
}
