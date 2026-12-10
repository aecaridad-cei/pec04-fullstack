import { useEffect, useState } from 'react'
import { AppointmentForm } from './components/AppointmentForm'
import { AppointmentList } from './components/AppointmentList'
import { CancelAppointmentModal } from './components/CancelAppointmentModal'
import { AppointmentDetailModal } from './components/AppointmentDetailModal'
import { appointmentService } from './services/appointmentService'
import { userService } from './services/userService'
import type { Appointment, AppointmentFormValues, User } from './types/appointment.types'
import './App.css'

function App() {
  const [appointments, setAppointments] = useState<Appointment[]>([])
  const [selected, setSelected] = useState<Appointment | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [isMutating, setIsMutating] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [feedback, setFeedback] = useState<string | null>(null)
  const [users, setUsers] = useState<User[]>([])
  const [usersLoading, setUsersLoading] = useState(true)
  const [usersError, setUsersError] = useState<string | null>(null)
  const [menuOpen, setMenuOpen] = useState(false)
  const [appointmentToCancel, setAppointmentToCancel] = useState<Appointment | null>(null)
  const [appointmentToView, setAppointmentToView] = useState<Appointment | null>(null)
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    const savedTheme = window.localStorage.getItem('jm-theme')
    if (savedTheme === 'light' || savedTheme === 'dark') return savedTheme
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
  })

  const fetchAppointments = async () => {
    setIsLoading(true)
    setError(null)
    try {
      setAppointments(await appointmentService.getAll())
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : 'No se pudieron cargar las citas.')
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    appointmentService.getAll()
      .then((loadedAppointments) => setAppointments(loadedAppointments))
      .catch((requestError) => {
        setError(requestError instanceof Error ? requestError.message : 'No se pudieron cargar las citas.')
      })
      .finally(() => setIsLoading(false))
  }, [])

  useEffect(() => {
    userService.getAll()
      .then(setUsers)
      .catch((requestError) => {
        setUsersError(requestError instanceof Error ? requestError.message : 'No se pudieron cargar los usuarios.')
      })
      .finally(() => setUsersLoading(false))
  }, [])

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    window.localStorage.setItem('jm-theme', theme)
    document.querySelector('meta[name="theme-color"]')?.setAttribute(
      'content',
      theme === 'dark' ? '#131313' : '#ffffff',
    )
  }, [theme])

  useEffect(() => {
    if (!feedback) return
    const timer = window.setTimeout(() => setFeedback(null), 5000)
    return () => window.clearTimeout(timer)
  }, [feedback])

  const handleSave = async (payload: AppointmentFormValues) => {
    setIsMutating(true)
    setError(null)
    try {
      if (selected) {
        const updated = await appointmentService.update(selected._id, payload)
        setAppointments((current) => current.map((item) => item._id === updated._id ? updated : item))
        setFeedback('Cita actualizada correctamente.')
      } else {
        const created = await appointmentService.create(payload)
        setAppointments((current) => [created, ...current])
        setFeedback('Cita creada correctamente.')
      }
      setSelected(null)
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : 'No se pudo guardar la cita.')
    } finally {
      setIsMutating(false)
    }
  }

  const handleDelete = async (appointment: Appointment) => {
    setAppointmentToCancel(appointment)
  }

  const confirmDelete = async (appointment: Appointment) => {
    setIsMutating(true)
    setError(null)
    try {
      const cancelled = await appointmentService.update(appointment._id, {
        clienteId: appointment.clienteId,
        barberoId: appointment.barberoId,
        servicio: appointment.servicio,
        fecha: appointment.fecha,
        horaInicio: appointment.horaInicio,
        estado: 'cancelada',
        notas: appointment.notas,
      })
      setAppointments((current) => current.map((item) => item._id === cancelled._id ? cancelled : item))
      if (selected?._id === appointment._id) setSelected(null)
      setAppointmentToCancel(null)
      setFeedback('Cita cancelada correctamente.')
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : 'No se pudo eliminar la cita.')
    } finally {
      setIsMutating(false)
    }
  }

  return (
    <div className="app-shell">
      <a className="skip-link" href="#contenido-principal">Saltar al contenido principal</a>
      <header className="topbar">
        <a className="brand" href="#inicio" aria-label="J-M Barbería, inicio">
          <span className="brand-mark">JM</span>
          <span><strong>J&amp;M <b>Barbería Valencia</b></strong></span>
        </a>
        <nav className="main-nav" aria-label="Navegación principal">
          <a href="#inicio">Inicio</a>
          <a href="#servicios">Servicios</a>
          <a href="#equipo">Equipo</a>
          <a href="#citas">Citas</a>
        </nav>
        <button
          className="menu-toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen((current) => !current)}
        >
          <span className="sr-only">Abrir menú de navegación</span>
          <span aria-hidden="true">☰</span>
        </button>
        {menuOpen && (
          <nav id="mobile-navigation" className="mobile-nav" aria-label="Navegación móvil">
            <a href="#inicio" onClick={() => setMenuOpen(false)}>Inicio</a>
            <a href="#servicios" onClick={() => setMenuOpen(false)}>Servicios</a>
            <a href="#equipo" onClick={() => setMenuOpen(false)}>Equipo</a>
            <a href="#citas" onClick={() => setMenuOpen(false)}>Citas</a>
          </nav>
        )}
        <button
          className="theme-toggle"
          type="button"
          aria-pressed={theme === 'dark'}
          onClick={() => setTheme((current) => current === 'light' ? 'dark' : 'light')}
          aria-label={`Activar modo ${theme === 'light' ? 'oscuro' : 'claro'}`}
        >
          {theme === 'light' ? '◐ Oscuro' : '◑ Claro'}
        </button>
        <a className="booking-cta" href="#citas">+ Agendar cita</a>
      </header>

      <main id="contenido-principal">
        <section className="hero" id="inicio">
          <div className="hero-badge">Barbería de autor · Valencia · C/ Pintor Stolz, 30</div>
          <h1>Tu corte, tu estilo, <em>tu momento.</em></h1>
          <p>Experiencia de cuidado masculino de alta gama en el corazón de Valencia. Maestros visagistas consagrados al rigor y al perfeccionamiento de tu imagen personal.</p>
          <div className="hero-actions">
            <a className="primary-link" href="#citas">Agendar cita ahora</a>
            <a className="secondary-link" href="#servicios">Ver catálogo ↓</a>
          </div>
          <div className="trust-grid">
            <div><strong>4.9 / 5</strong><span>Valoración clientes</span></div>
            <div><strong>12+ años</strong><span>Tradición visagista</span></div>
            <div><strong>100%</strong><span>Navaja y ozono</span></div>
            <div><strong>Olivereta</strong><span>Valencia capital</span></div>
          </div>
        </section>

        {feedback && <div className="notice success" role="status">{feedback}</div>}
        {error && (
          <div className="notice error" role="alert">
            <span>{error}</span>
            <button type="button" onClick={() => void fetchAppointments()}>Reintentar</button>
          </div>
        )}
        {usersError && <div className="notice error" role="alert">{usersError}</div>}
        {!usersLoading && users.filter((user) => user.rol === 'cliente').length === 0 && (
          <div className="notice error" role="alert">
            No hay clientes registrados en la API. Crea primero usuarios desde la PEC03 antes de reservar.
          </div>
        )}
        {!usersLoading && users.filter((user) => user.rol === 'barbero').length === 0 && (
          <div className="notice error" role="alert">
            No hay barberos registrados en la API. Registra José María o María José desde la PEC03.
          </div>
        )}

        <section id="servicios" className="content-section services-section">
          <div className="section-heading">
            <div>
              <span className="eyebrow">Carta de tratamientos</span>
              <h2>Nuestros servicios de autor</h2>
            </div>
            <p>Protocolos artesanales de precisión diseñados a la medida de tu fisionomía y estilo de vida mediterráneo.</p>
          </div>
          <div className="service-grid">
            <article className="service-card">
              <div className="service-art service-art-one"><span>30 min</span></div>
              <div className="service-title"><h3>Corte Caballero</h3><strong>15,00 €</strong></div>
              <p>Asesoría visagista personalizada, lavado relajante con toalla tibia y degradado clásico o a tijera artesanal.</p>
              <ul><li>Visagismo capilar adaptado</li><li>Lavado con masaje craneal</li><li>Styling profesional</li></ul>
              <a className="service-button" href="#citas">Reservar servicio</a>
            </article>
            <article className="service-card featured">
              <div className="popular-badge">★ Más popular · Signature</div>
              <div className="service-art service-art-two"><span>50 min</span></div>
              <div className="service-title"><div><h3>Corte y Barba Signature</h3><small>Ritual completo J&amp;M</small></div><strong>20,00 €</strong></div>
              <p>Corte completo y arreglo integral de barba con perfilado a navaja tradicional y aceites esenciales nutritivos.</p>
              <ul><li>Degradado o corte a tijera maestro</li><li>Perfilado con vapor de ozono</li><li>Aceite de argán</li></ul>
              <a className="service-button primary" href="#citas">Reservar ritual signature</a>
            </article>
            <article className="service-card">
              <div className="service-art service-art-three"><span>25 min</span></div>
              <div className="service-title"><h3>Recorte y Ritual Barba</h3><strong>12,00 €</strong></div>
              <p>Vaporización de ozono, rebaje simétrico, definición milimétrica y loción aftershave.</p>
              <ul><li>Vapor ozono facial</li><li>Perfilado simétrico</li><li>Loción regeneradora</li></ul>
              <a className="service-button" href="#citas">Reservar servicio</a>
            </article>
          </div>
        </section>

        <section id="equipo" className="content-section team-section">
          <div className="section-heading">
            <div>
              <span className="eyebrow">Maestros artesanos</span>
              <h2>Barberos J&amp;M</h2>
            </div>
            <p>Profesionales de autor seleccionados por su precisión, trato personalizado y dominio de visagismo contemporáneo.</p>
          </div>
          <div className="team-grid">
            <article className="barber-card">
              <div className="barber-portrait barber-one" aria-hidden="true"><span>JM</span></div>
              <div>
                <span className="barber-role">Barbero senior</span>
                <h3>José María</h3>
                <p>Especialista en cortes clásicos, degradados y perfilados precisos.</p>
                <small>5.0 · Cortes clásicos y degradados</small>
              </div>
            </article>
            <article className="barber-card">
              <div className="barber-portrait barber-two" aria-hidden="true"><span>MJ</span></div>
              <div>
                <span className="barber-role">Master barber &amp; visagista</span>
                <h3>María José</h3>
                <p>Especialista en diseño moderno, barba y acabado personalizado.</p>
                <small>5.0 · Visagismo y texturizados</small>
              </div>
            </article>
          </div>
        </section>

        <section id="citas" className="content-section bookings-section">
          <div className="section-heading">
            <div>
              <span className="eyebrow">Reserva y seguimiento</span>
              <h2>Tus citas programadas</h2>
            </div>
            <p>{appointments.filter((appointment) => appointment.estado !== 'cancelada').length} citas activas</p>
          </div>
          <div className="content-grid">
            <AppointmentForm
              key={selected?._id ?? 'new-appointment'}
              selected={selected}
              isMutating={isMutating}
              onSubmit={handleSave}
              onCancel={() => setSelected(null)}
              users={users}
              usersLoading={usersLoading}
            />
            <AppointmentList
              appointments={appointments}
              isLoading={isLoading}
              onEdit={setSelected}
              onDelete={(appointment) => void handleDelete(appointment)}
              onView={setAppointmentToView}
            />
          </div>
        </section>
      </main>

      <footer className="footer">
        <div>
          <strong>J&amp;M Atelier</strong>
          <span>Atelier de autor y cuidado masculino en Valencia.</span>
        </div>
        <div>
          <strong>Ubicación</strong>
          <span>C/ Pintor Stolz, 30 · 46018 Valencia</span>
        </div>
        <div>
          <strong>Horario</strong>
          <span>L–V 09:30–20:30 · Sáb 09:00–15:00</span>
        </div>
        <div>
          <strong>Contacto</strong>
          <a href="tel:+34963002488">+34 963 00 24 88</a>
        </div>
      </footer>
      <CancelAppointmentModal
        appointment={appointmentToCancel}
        isMutating={isMutating}
        onKeep={() => setAppointmentToCancel(null)}
        onConfirm={(appointment) => void confirmDelete(appointment)}
      />
      <AppointmentDetailModal
        appointment={appointmentToView}
        onClose={() => setAppointmentToView(null)}
        onEdit={(appointment) => {
          setAppointmentToView(null)
          setSelected(appointment)
        }}
        onCancel={(appointment) => {
          setAppointmentToView(null)
          setAppointmentToCancel(appointment)
        }}
      />
    </div>
  )
}

export default App
