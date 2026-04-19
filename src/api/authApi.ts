import { apiJson } from './http'
import type { AuthResponse, LoginRequest, RegisterRequest } from './types'

export function login(body: LoginRequest) {
  return apiJson<AuthResponse>('/api/auth/login', {
    method: 'POST',
    body: JSON.stringify(body),
  })
}

export function register(body: RegisterRequest) {
  return apiJson<AuthResponse>('/api/auth/register', {
    method: 'POST',
    body: JSON.stringify(body),
  })
}
