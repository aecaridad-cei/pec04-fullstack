import { afterEach, describe, expect, it, vi } from 'vitest'
import { appointmentService } from './appointmentService'

afterEach(() => {
  vi.restoreAllMocks()
})

describe('appointmentService', () => {
  it('normaliza el listado envuelto en data', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => new Response(JSON.stringify({
      success: true,
      count: 1,
      data: [{
        _id: '507f1f77bcf86cd799439011',
        clienteId: '507f1f77bcf86cd799439012',
        barberoId: '507f1f77bcf86cd799439013',
        servicio: { nombre: 'Corte Caballero', precio: 15, duracionMinutos: 30 },
        fecha: '2026-12-11',
        horaInicio: '10:00',
        estado: 'pendiente',
        creadoEn: '2026-12-10T10:00:00.000Z',
      }],
    }), { status: 200, headers: { 'Content-Type': 'application/json' } })))

    const appointments = await appointmentService.getAll()

    expect(appointments).toHaveLength(1)
    expect(appointments[0].servicio.nombre).toBe('Corte Caballero')
  })

  it('envia el nuevo registro mediante POST', async () => {
    const fetchMock = vi.fn(async (_url: string, init?: RequestInit) => {
      void _url
      void init
      return new Response(JSON.stringify({
      success: true,
      data: {
        _id: '507f1f77bcf86cd799439011',
        clienteId: '507f1f77bcf86cd799439012',
        barberoId: '507f1f77bcf86cd799439013',
        servicio: { nombre: 'Corte Caballero', precio: 15, duracionMinutos: 30 },
        fecha: '2026-12-11',
        horaInicio: '10:00',
        estado: 'pendiente',
        creadoEn: '2026-12-10T10:00:00.000Z',
      },
      }), { status: 201, headers: { 'Content-Type': 'application/json' } })
    })
    vi.stubGlobal('fetch', fetchMock)

    await appointmentService.create({
      clienteId: '507f1f77bcf86cd799439012',
      barberoId: '507f1f77bcf86cd799439013',
      servicio: { nombre: 'Corte Caballero', precio: 15, duracionMinutos: 30 },
      fecha: '2026-12-11',
      horaInicio: '10:00',
      estado: 'pendiente',
      notas: '',
    })

    expect(fetchMock).toHaveBeenCalledOnce()
    expect(fetchMock.mock.calls[0][1]?.method).toBe('POST')
  })

  it('devuelve un error legible ante una respuesta HTTP fallida', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => new Response(JSON.stringify({
      success: false,
      message: 'Cita no encontrada.',
    }), { status: 404, headers: { 'Content-Type': 'application/json' } })))

    await expect(appointmentService.remove('inexistente')).rejects.toThrow('Cita no encontrada.')
  })
})
