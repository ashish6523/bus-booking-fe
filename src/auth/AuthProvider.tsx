import { useCallback, useMemo, useState, type ReactNode } from 'react'
import * as authApi from '../api/authApi'
import { getRolesFromToken, hasRole as tokenHasRole } from './jwt'
import { extractAccessToken } from './tokenResponse'
import { AuthContext, type AuthContextValue } from './authContext'

const STORAGE_KEY = 'fleetline_access_token'

function emailFromToken(token: string | null): string | null {
  if (!token) return null
  try {
    const payload = token.split('.')[1]
    if (!payload) return null
    const json = JSON.parse(atob(payload.replace(/-/g, '+').replace(/_/g, '/'))) as { sub?: string; email?: string }
    return json.email ?? json.sub ?? null
  } catch {
    return null
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [accessToken, setAccessToken] = useState<string | null>(() => localStorage.getItem(STORAGE_KEY))

  const persist = useCallback((token: string | null) => {
    setAccessToken(token)
    if (token) localStorage.setItem(STORAGE_KEY, token)
    else localStorage.removeItem(STORAGE_KEY)
  }, [])

  const login = useCallback(
    async (email: string, password: string) => {
      const data = await authApi.login({ email, password })
      const t = extractAccessToken(data)
      if (!t) throw new Error('Login succeeded but no access token was returned. Check API field name (accessToken / access_token).')
      persist(t)
      return t
    },
    [persist],
  )

  const register = useCallback(
    async (email: string, password: string, phone: string) => {
      const data = await authApi.register({ email, password, phone })
      const t = extractAccessToken(data)
      if (!t) throw new Error('Registration succeeded but no access token was returned.')
      persist(t)
      return t
    },
    [persist],
  )

  const logout = useCallback(() => {
    persist(null)
  }, [persist])

  const roles = useMemo(() => (accessToken ? getRolesFromToken(accessToken) : []), [accessToken])

  const email = useMemo(() => emailFromToken(accessToken), [accessToken])

  const hasRole = useCallback(
    (role: 'CUSTOMER' | 'AGENT' | 'ADMIN') => {
      const full = `ROLE_${role}` as const
      return tokenHasRole(accessToken, full)
    },
    [accessToken],
  )

  const value = useMemo<AuthContextValue>(
    () => ({
      accessToken,
      email,
      roles,
      isAuthenticated: Boolean(accessToken),
      login,
      register,
      logout,
      hasRole,
    }),
    [accessToken, email, roles, login, register, logout, hasRole],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
