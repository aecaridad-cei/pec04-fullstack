export interface AppointmentService {
  nombre: string
  precio: number
  duracionMinutos: number
}

export interface Appointment {
  _id: string
  clienteId: string
  barberoId: string
  servicio: AppointmentService
  fecha: string
  horaInicio: string
  estado: 'pendiente' | 'confirmada' | 'completada' | 'cancelada'
  notas?: string
  creadoEn: string
  createdAt?: string
  updatedAt?: string
}

export type AppointmentFormValues = Omit<Appointment, '_id' | 'creadoEn' | 'createdAt' | 'updatedAt'>

export interface User {
  _id: string
  nombre: string
  email: string
  telefono: string
  rol: 'cliente' | 'barbero' | 'admin'
  especialidad?: string
}
