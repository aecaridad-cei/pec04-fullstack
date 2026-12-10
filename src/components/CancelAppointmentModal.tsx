import { useEffect, useRef, useState } from 'react'
import type { Appointment } from '../types/appointment.types'

interface CancelAppointmentModalProps {
  appointment: Appointment | null
  isMutating: boolean
  onKeep: () => void
  onConfirm: (appointment: Appointment) => void
}

export function CancelAppointmentModal({
  appointment,
  isMutating,
  onKeep,
  onConfirm,
}: CancelAppointmentModalProps) {
  const keepButtonRef = useRef<HTMLButtonElement>(null)
  const [reason, setReason] = useState('')

  useEffect(() => {
    if (!appointment) return
    keepButtonRef.current?.focus()
  }, [appointment])

  useEffect(() => {
    if (!appointment) return
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && !isMutating) onKeep()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [appointment, isMutating, onKeep])

  if (!appointment) return null

  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={(event) => {
      if (event.target === event.currentTarget && !isMutating) onKeep()
    }}>
      <section
        className="cancel-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="cancel-modal-title"
        aria-describedby="cancel-modal-description"
      >
        <span className="modal-alert" aria-hidden="true">!</span>
        <h2 id="cancel-modal-title">¿Seguro que deseas cancelar tu cita?</h2>
        <p id="cancel-modal-description">
          Se liberará el turno del {appointment.fecha.slice(0, 10)} a las {appointment.horaInicio}.
        </p>
        <label>
          Motivo opcional
          <select value={reason} onChange={(event) => setReason(event.target.value)}>
            <option value="">Selecciona un motivo</option>
            <option value="Cambio de planes">Cambio de planes o laboral</option>
            <option value="Enfermedad">Enfermedad</option>
            <option value="Reprogramaré">Reprogramaré en otro momento</option>
            <option value="Otro">Otro motivo</option>
          </select>
        </label>
        <div className="modal-actions">
          <button ref={keepButtonRef} type="button" className="primary-button" onClick={onKeep} disabled={isMutating}>
            Conservar cita
          </button>
          <button
            type="button"
            className="secondary-button danger-button"
            onClick={() => onConfirm({
              ...appointment,
              notas: [appointment.notas, reason].filter(Boolean).join(' · '),
            })}
            disabled={isMutating}
          >
            {isMutating ? 'Cancelando...' : 'Confirmar cancelación'}
          </button>
        </div>
      </section>
    </div>
  )
}
