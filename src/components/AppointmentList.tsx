import { useMemo, useState } from 'react'
import type { Appointment } from '../types/appointment.types'
import { LoadingState } from './LoadingState'

interface AppointmentListProps {
  appointments: Appointment[]
  isLoading: boolean
  onEdit: (appointment: Appointment) => void
  onDelete: (appointment: Appointment) => void
  onView: (appointment: Appointment) => void
}

const formatDate = (value: string) => {
  const date = new Date(value)
  return Number.isNaN(date.getTime())
    ? value
    : new Intl.DateTimeFormat('es-ES', { day: '2-digit', month: 'short', year: 'numeric' }).format(date)
}

const formatPrice = (value: number) =>
  new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'EUR' }).format(value)

export function AppointmentList({ appointments, isLoading, onEdit, onDelete, onView }: AppointmentListProps) {
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState('todos')

  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase()
    return appointments.filter((appointment) => {
      const matchesSearch = !term || [
        appointment.servicio.nombre,
        appointment.horaInicio,
        appointment.notas,
        appointment.clienteId,
        appointment.barberoId,
      ].some((value) => value?.toString().toLowerCase().includes(term))
      return matchesSearch && (status === 'todos' || appointment.estado === status)
    })
  }, [appointments, search, status])

  if (isLoading) return <LoadingState />

  return (
    <section className="appointment-section" aria-labelledby="appointments-title">
      <div className="list-heading">
        <div>
          <span className="eyebrow">Agenda central</span>
          <h2 id="appointments-title">Citas</h2>
        </div>
        <span className="record-count">{filtered.length} registros</span>
      </div>

      <div className="list-filters">
        <label className="sr-only" htmlFor="appointment-search">Buscar citas</label>
        <input
          id="appointment-search"
          type="search"
          placeholder="Buscar servicio, cliente o barbero..."
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
        <label className="sr-only" htmlFor="status-filter">Filtrar por estado</label>
        <select id="status-filter" value={status} onChange={(event) => setStatus(event.target.value)}>
          <option value="todos">Todos los estados</option>
          <option value="pendiente">Pendientes</option>
          <option value="confirmada">Confirmadas</option>
          <option value="completada">Completadas</option>
          <option value="cancelada">Canceladas</option>
        </select>
      </div>

      {filtered.length === 0 ? (
        <div className="empty-state">
          <span>J-M</span>
          <h3>No hay citas disponibles</h3>
          <p>{appointments.length === 0 ? 'Crea la primera cita desde el formulario.' : 'Prueba con otro término o estado.'}</p>
        </div>
      ) : (
        <div className="appointment-grid">
          {filtered.map((appointment, index) => (
            <article className="appointment-card" key={appointment._id}>
              <div className="card-top">
                <span className={`status status-${appointment.estado}`}>{appointment.estado}</span>
                <span className="card-index">#{String(index + 1).padStart(3, '0')}</span>
              </div>
              <h3>{appointment.servicio.nombre}</h3>
              <p className="appointment-meta">{formatDate(appointment.fecha)} · {appointment.horaInicio}</p>
              <div className="service-details">
                <span>{formatPrice(appointment.servicio.precio)}</span>
                <span>{appointment.servicio.duracionMinutos} min</span>
              </div>
              {appointment.notas && <p className="appointment-notes">{appointment.notas}</p>}
              <div className="card-actions">
                <button type="button" aria-label={`Ver detalle de la cita de ${appointment.servicio.nombre}`} onClick={() => onView(appointment)}>Detalle</button>
                <button type="button" aria-label={`Editar cita de ${appointment.servicio.nombre}`} onClick={() => onEdit(appointment)}>Editar</button>
                <button type="button" className="danger" aria-label={`Cancelar cita de ${appointment.servicio.nombre}`} onClick={() => onDelete(appointment)}>Cancelar</button>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  )
}
