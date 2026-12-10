import { API_BASE_URL } from '../config/api'
import type { Appointment, AppointmentFormValues } from '../types/appointment.types'

interface ApiResponse<T> {
  data?: T
  appointment?: T
  appointments?: T
  message?: string
  error?: string
  success?: boolean
}

const getAppointmentsUrl = () => {
  if (!API_BASE_URL) {
    throw new Error('Configura VITE_API_BASE_URL en el archivo .env.')
  }
  return `${API_BASE_URL}/api/appointments`
}

const readResponse = async <T>(response: Response): Promise<T> => {
  if (!response.ok) {
    let message = `Error HTTP ${response.status}.`
    try {
      const body = await response.json() as ApiResponse<T>
      message = body.message ?? body.error ?? message
    } catch {
      // Keep the HTTP status message when the server sends no JSON body.
    }
    throw new Error(message)
  }
  return await response.json() as T
}

const readEntity = <T extends { _id: string }>(body: T | ApiResponse<T>): T => {
  if ('_id' in body) return body
  if (body.data && '_id' in body.data) return body.data
  if (body.appointment && '_id' in body.appointment) return body.appointment
  throw new Error('La API no devolvio el registro solicitado.')
}

export const appointmentService = {
  async getAll(): Promise<Appointment[]> {
    const response = await fetch(getAppointmentsUrl())
    const body = await readResponse<Appointment[] | ApiResponse<Appointment[]>>(response)
    if (Array.isArray(body)) return body
    return body.data ?? body.appointments ?? []
  },

  async create(payload: AppointmentFormValues): Promise<Appointment> {
    const response = await fetch(getAppointmentsUrl(), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...payload, creadoEn: new Date().toISOString() }),
    })
    const body = await readResponse<Appointment | ApiResponse<Appointment>>(response)
    return readEntity(body)
  },

  async update(id: string, payload: AppointmentFormValues): Promise<Appointment> {
    const response = await fetch(`${getAppointmentsUrl()}/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    })
    const body = await readResponse<Appointment | ApiResponse<Appointment>>(response)
    return readEntity(body)
  },

  async remove(id: string): Promise<void> {
    const response = await fetch(`${getAppointmentsUrl()}/${id}`, { method: 'DELETE' })
    await readResponse<ApiResponse<unknown>>(response)
  },
}
