import { useState, type FormEvent } from 'react'
import type { Appointment, AppointmentFormValues, User } from '../types/appointment.types'

interface AppointmentFormProps {
  selected: Appointment | null
  isMutating: boolean
  onSubmit: (values: AppointmentFormValues) => Promise<void>
  onCancel: () => void
  users: User[]
  usersLoading: boolean
}

const initialValues: AppointmentFormValues = {
  clienteId: '',
  barberoId: '',
  servicio: { nombre: '', precio: 0, duracionMinutos: 30 },
  fecha: '',
  horaInicio: '10:00',
  estado: 'pendiente',
  notas: '',
}

export function AppointmentForm({ selected, isMutating, onSubmit, onCancel, users, usersLoading }: AppointmentFormProps) {
  const [values, setValues] = useState<AppointmentFormValues>(
    selected
      ? {
          clienteId: selected.clienteId,
          barberoId: selected.barberoId,
          servicio: selected.servicio,
          fecha: selected.fecha.slice(0, 10),
          horaInicio: selected.horaInicio,
          estado: selected.estado,
          notas: selected.notas ?? '',
        }
      : initialValues,
  )

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault()
    await onSubmit({
      ...values,
      servicio: {
        ...values.servicio,
        precio: Number(values.servicio.precio),
        duracionMinutos: Number(values.servicio.duracionMinutos),
      },
    })
  }

  const clientes = users.filter((user) => user.rol === 'cliente')
  const barberos = users.filter((user) => user.rol === 'barbero')
  const isUserListAvailable = clientes.length > 0 && barberos.length > 0

  const chooseService = (nombre: string, precio: number, duracionMinutos: number) => {
    setValues((current) => ({
      ...current,
      servicio: { nombre, precio, duracionMinutos },
    }))
  }

  return (
    <form className="appointment-form" onSubmit={handleSubmit} aria-label={selected ? 'Formulario de edición de cita' : 'Formulario de nueva cita'}>
      <div className="form-heading">
        <div>
          <span className="eyebrow">{selected ? 'Editar registro' : 'Nueva reserva'}</span>
          <h2>{selected ? 'Modificar cita' : 'Crear cita'}</h2>
        </div>
        <span className="form-number">{selected ? '02' : '01'}</span>
      </div>

      <label>Cliente
        <select
          value={values.clienteId}
          onChange={(event) => setValues({ ...values, clienteId: event.target.value })}
          required
          disabled={usersLoading || clientes.length === 0}
        >
          <option value="">Selecciona un cliente</option>
          {clientes.map((cliente) => (
            <option key={cliente._id} value={cliente._id}>{cliente.nombre}</option>
          ))}
        </select>
      </label>
      <label>Barbero
        <select
          value={values.barberoId}
          onChange={(event) => setValues({ ...values, barberoId: event.target.value })}
          required
          disabled={usersLoading || barberos.length === 0}
        >
          <option value="">Selecciona un barbero</option>
          {barberos.map((barbero) => (
            <option key={barbero._id} value={barbero._id}>
              {barbero.nombre}{barbero.especialidad ? ` · ${barbero.especialidad}` : ''}
            </option>
          ))}
        </select>
      </label>
      <fieldset className="service-picker">
        <legend>Servicio</legend>
        {[
          { nombre: 'Corte Caballero', precio: 15, duracionMinutos: 30 },
          { nombre: 'Corte y Barba Signature', precio: 20, duracionMinutos: 50 },
          { nombre: 'Recorte y Ritual Barba', precio: 12, duracionMinutos: 25 },
        ].map((service) => (
          <button
            type="button"
            key={service.nombre}
            className={values.servicio.nombre === service.nombre ? 'service-option selected' : 'service-option'}
            aria-pressed={values.servicio.nombre === service.nombre}
            onClick={() => chooseService(service.nombre, service.precio, service.duracionMinutos)}
          >
            <span>{service.nombre}</span>
            <strong>{service.precio.toFixed(2)} € · {service.duracionMinutos} min</strong>
          </button>
        ))}
      </fieldset>
      <label className="sr-only" htmlFor="appointment-service-name">Nombre del servicio
      </label>
      <input
        id="appointment-service-name"
        type="hidden"
        value={values.servicio.nombre}
        onChange={() => undefined}
        required
      />
      <div className="form-grid">
        <label>Precio (€)
          <input type="number" min="0" step="0.01" value={values.servicio.precio} onChange={(event) => setValues({ ...values, servicio: { ...values.servicio, precio: Number(event.target.value) } })} required />
        </label>
        <label>Duración (min)
          <input type="number" min="1" step="1" value={values.servicio.duracionMinutos} onChange={(event) => setValues({ ...values, servicio: { ...values.servicio, duracionMinutos: Number(event.target.value) } })} required />
        </label>
      </div>
      <div className="form-grid">
        <label>Fecha
          <input type="date" value={values.fecha} onChange={(event) => setValues({ ...values, fecha: event.target.value })} required />
        </label>
        <label>Hora
          <input type="time" value={values.horaInicio} onChange={(event) => setValues({ ...values, horaInicio: event.target.value })} required />
        </label>
      </div>
      <label>Estado
        <select value={values.estado} onChange={(event) => setValues({ ...values, estado: event.target.value as AppointmentFormValues['estado'] })}>
          <option value="pendiente">Pendiente</option>
          <option value="confirmada">Confirmada</option>
          <option value="completada">Completada</option>
          <option value="cancelada">Cancelada</option>
        </select>
      </label>
      <label>Notas
        <textarea rows={3} value={values.notas} onChange={(event) => setValues({ ...values, notas: event.target.value })} />
      </label>
      <div className="form-actions">
        <button
          className="primary-button"
          type="submit"
          disabled={isMutating || usersLoading || !isUserListAvailable || !values.servicio.nombre}
        >
          {isMutating ? 'Guardando...' : selected ? 'Guardar cambios' : 'Crear cita'}
        </button>
        {selected && <button className="secondary-button" type="button" onClick={onCancel} disabled={isMutating}>Cancelar</button>}
      </div>
    </form>
  )
}
