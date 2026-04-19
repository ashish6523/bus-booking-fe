import { createContext } from 'react'

export interface AuthContextValue {
  accessToken: string | null
  email: string | null
  roles: string[]
  isAuthenticated: boolean
  /** Resolves to the stored access token (use for immediate post-login navigation). */
  login: (email: string, password: string) => Promise<string>
  register: (email: string, password: string, phone: string) => Promise<string>
  logout: () => void
  hasRole: (role: 'CUSTOMER' | 'AGENT' | 'ADMIN') => boolean
}

export const AuthContext = createContext<AuthContextValue | null>(null)
