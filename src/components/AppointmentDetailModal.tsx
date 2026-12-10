import { useEffect, useRef } from 'react'
import type { Appointment } from '../types/appointment.types'

interface AppointmentDetailModalProps {
  appointment: Appointment | null
  onClose: () => void
  onEdit: (appointment: Appointment) => void
  onCancel: (appointment: Appointment) => void
}

export function AppointmentDetailModal({
  appointment,
  onClose,
  onEdit,
  onCancel,
}: AppointmentDetailModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!appointment) return
    closeButtonRef.current?.focus()
  }, [appointment])

  useEffect(() => {
    if (!appointment) return
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [appointment, onClose])

  if (!appointment) return null

  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={(event) => {
      if (event.target === event.currentTarget) onClose()
    }}>
      <section className="detail-modal" role="dialog" aria-modal="true" aria-labelledby="detail-modal-title">
        <button ref={closeButtonRef} type="button" className="modal-close" onClick={onClose} aria-label="Cerrar detalle">×</button>
        <span className="eyebrow">Reserva JM-{appointment._id.slice(-4).toUpperCase()}</span>
        <h2 id="detail-modal-title">{appointment.servicio.nombre}</h2>
        <span className={`status status-${appointment.estado}`}>{appointment.estado}</span>
        <dl className="detail-list">
          <div><dt>Fecha</dt><dd>{appointment.fecha.slice(0, 10)}</dd></div>
          <div><dt>Hora</dt><dd>{appointment.horaInicio}</dd></div>
          <div><dt>Duración</dt><dd>{appointment.servicio.duracionMinutos} min</dd></div>
          <div><dt>Importe</dt><dd>{appointment.servicio.precio.toFixed(2)} €</dd></div>
        </dl>
        {appointment.notas && <p className="detail-notes"><strong>Notas:</strong> {appointment.notas}</p>}
        <div className="detail-qr" aria-label="Código de referencia de la cita">
          JM-{appointment._id.slice(-8).toUpperCase()}
        </div>
        <div className="modal-actions">
          <button type="button" className="primary-button" onClick={() => onEdit(appointment)}>Editar cita</button>
          {appointment.estado !== 'cancelada' && (
            <button type="button" className="secondary-button danger-button" onClick={() => onCancel(appointment)}>Cancelar reserva</button>
          )}
        </div>
      </section>
    </div>
  )
}
