import { API_BASE_URL } from '../config/api'
import type { User } from '../types/appointment.types'

interface ApiResponse<T> {
  data?: T
  users?: T
  message?: string
  error?: string
}

const getUsersUrl = () => {
  if (!API_BASE_URL) {
    throw new Error('Configura VITE_API_BASE_URL en el archivo .env.')
  }
  return `${API_BASE_URL}/api/users`
}

export const userService = {
  async getAll(): Promise<User[]> {
    const response = await fetch(getUsersUrl())
    if (!response.ok) {
      const body = await response.json().catch(() => null) as ApiResponse<User[]> | null
      throw new Error(body?.message ?? body?.error ?? `Error HTTP ${response.status}.`)
    }
    const body = await response.json() as User[] | ApiResponse<User[]>
    if (Array.isArray(body)) return body
    return body.data ?? body.users ?? []
  },
}
