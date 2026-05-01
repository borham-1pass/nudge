export interface Session {
  token:    string
  tenantId: string
  user: {
    id:    string
    name:  string
    phone: string
    role:  string
  }
  business?: {
    name:   string
    nameAr: string
    logo?:  string
    plan:   string
  }
}

export function saveSession(session: Session): void {
  localStorage.setItem('nudge_token',     session.token)
  localStorage.setItem('nudge_tenant_id', session.tenantId)
  localStorage.setItem('nudge_user',      JSON.stringify(session.user))
  if (session.business) {
    localStorage.setItem('nudge_business', JSON.stringify(session.business))
  }
}

export function getSession(): Session | null {
  if (typeof window === 'undefined') return null

  const token    = localStorage.getItem('nudge_token')
  const tenantId = localStorage.getItem('nudge_tenant_id')
  const userRaw  = localStorage.getItem('nudge_user')

  if (!token || !tenantId || !userRaw) return null

  try {
    const user         = JSON.parse(userRaw)
    const businessRaw  = localStorage.getItem('nudge_business')
    const business     = businessRaw ? JSON.parse(businessRaw) : undefined
    return { token, tenantId, user, business }
  } catch {
    return null
  }
}

export function clearSession(): void {
  localStorage.removeItem('nudge_token')
  localStorage.removeItem('nudge_tenant_id')
  localStorage.removeItem('nudge_user')
  localStorage.removeItem('nudge_business')
}

export function isAuthenticated(): boolean {
  return getSession() !== null
}
