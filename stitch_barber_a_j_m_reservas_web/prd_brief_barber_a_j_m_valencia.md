# Product Requirements Document (PRD) & Brief de Proyecto
## Barbería J&M Valencia — Sistema Web de Gestión de Reservas

**Versión:** 1.0.0  
**Fecha:** Octubre 2024  
**Estado:** Aprobado / Especificación de Diseño y Funcionalidad  
**Autor:** Equipo de Producto y Diseño Stitch  
**Ubicación de Referencia:** C/ de Pintor Stolz, 30, 46018 Valencia (Distrito Olivereta)

---

## 1. Visión General del Producto

### 1.1 Declaración de Misión
Barbería J&M es un atelier de peluquería y barbería masculina de autor en Valencia que fusiona técnicas tradicionales de navaja y vapor de ozono con estilos y visagismo contemporáneo. Este producto es una aplicación web responsive de gestión de citas diseñada para proporcionar una experiencia de reserva digital fluida, sofisticada y transparente, reflejando el estándar artesanal y la elegancia urbana del salón físico.

### 1.2 Objetivos de Negocio
- **Reducción del "No-Show":** Minimizar ausencias no notificadas mediante confirmaciones directas, recordatorios automáticos por WhatsApp y políticas claras de cancelación con al menos 2 horas de anticipación.
- **Optimización de Tiempos de Sillón:** Permitir a los clientes reservar de manera autónoma franjas horarias exactas de 15 a 50 minutos según el servicio solicitado.
- **Experiencia de Marca Coherente:** Ofrecer una interfaz visual pulcra y premium tanto en modo oscuro (*Atelier Noir & Bronze*) como en modo claro (*Mediterranean Atelier Minimal*).
- **Flexibilidad en Gestión de Citas:** Facilitar la edición y reprogramación en tiempo real sin fricción para el usuario.

---

## 2. Usuarios Objetivo & Personas

### Persona Primaria: El Cliente Frecuente
- **Perfil:** Carlos Mendoza, 32 años, profesional urbano residente o trabajador en la zona de Olivereta/Nou Moles.
- **Necesidades:** Agendar rápidamente un corte o arreglo de barba fuera del horario comercial habitual, revisar citas activas, reprogramar fácilmente y hacer check-in al llegar sin esperas innecesarias.
- **Dispositivos:** Smartphone (móvil 390px+) en movimiento y laptop de escritorio en horario laboral.

### Persona Secundaria: Nuevos Clientes
- **Perfil:** Hombres que buscan una barbería de alta fidelidad y valoran conocer previamente las credenciales del barbero (María José, Javier Moreno), los rituales disponibles y tarifas claras sin cobros sorpresa.

### Persona Terciaria: Equipo de Barberos y Recepción
- **Perfil:** Barberos de autor que necesitan predictibilidad en su agenda diaria, visibilidad de notas de estilo técnicas de sus clientes y orden en la ocupación de sillones (#01, #02, #03).

---

## 3. Identidad Visual & Sistema de Diseño

El producto cuenta con soporte dual de temas visuales implementados con la tipografía geométrica **Montserrat**:

### 3.1 Modo Oscuro (*Atelier Noir & Bronze*)
- **Fondo base:** Negro carbón mate (`#121212` / `#0E0E0E`).
- **Superficies & Tarjetas:** Gris grafito profundo (`#1C1B1B` / `#1E1E1E`).
- **Acentos & Botones Primarios:** Dorado bronce artesanal (`#D4AF37` / `#E5C048`).
- **Tipografía & Contraste:** Blanco puro (`#FFFFFF`) y grises atenuados (`#9E9E9E`).

### 3.2 Modo Claro (*Mediterranean Atelier Minimal*)
- **Fondo base:** Blanco puro (`#FFFFFF`) y gris perla (`#F8F9FA`).
- **Superficies & Tarjetas:** Gris claro suave (`#F1F3F5` / `#F3F4F5`) con micro-bordes sutiles (`#E5E7EB`).
- **Acentos:** Dorado bronce (`#D4AF37`) en botones principales, badges de destacados y estados activos.
- **Textos:** Negro carbón (`#121212`) para máxima legibilidad visual.

### 3.3 Componentes Globales Persistentes (App Shell)
- **Cabecera (Header):**
  - Logotipo monograma dorado *J&M Barbería Valencia*.
  - Menú de navegación principal: `Inicio`, `Servicios`, `Barberos`, `Mis Citas`.
  - Selector de modo Claro/Oscuro (☀️/🌙).
  - Botón de acción directa destacado `+ AGENDAR CITA`.
  - Avatar de perfil de usuario autenticado.
- **Pie de Página (Footer):**
  - Identidad de marca y reseña de autor.
  - Bloque de Ubicación: *C/ de Pintor Stolz, 30, 46018 Valencia (Olivereta)* con enlaces a metro Nou d'Octubre.
  - Bloque de Horarios: L–V 09:30 - 20:30, Sábados 09:00 - 15:00, Domingos Cerrado.
  - Bloque de Contacto: Teléfono (+34 963 00 24 88), email y llamada a reserva previa.
  - Enlaces legales: Aviso Legal, Privacidad, Términos.

---

## 4. Especificación Funcional de Pantallas

### Pantalla 1: Inicio / Listado de Citas y Servicios (`SCREEN_11` / `SCREEN_21`)
- **Hero Section:**
  - Claim principal: *"Tu corte, tu estilo, tu momento."*
  - Subtítulo descriptivo sobre cuidado masculino de alta gama y visagismo.
  - Botón CTA principal *"Agendar Cita Ahora"* y enlace secundario *"Ver Catálogo"*.
  - Indicadores de confianza: Valoración 4.9/5, 12+ Años de maestría, 100% Navaja y ozono, Ubicación Olivereta.
- **Catálogo de Servicios de Autor:**
  - `Corte Caballero` (15,00 € | 30 min): Diagnóstico visagista, lavado relajante con toalla tibia, degradado y styling.
  - `Corte y Barba Signature` (20,00 € | 50 min) [Badge: Más Popular / Experiencia Signature]: Corte completo, afeitado a navaja tradicional con aceites esenciales y toalla caliente.
  - `Recorte y Ritual Barba` (12,00 € | 25 min): Vaporización de ozono, rebaje simétrico, definición milimétrica y loción aftershave.
  - Botones de acción directa *"Reservar Servicio"* en cada tarjeta.
- **Gestión Personal — "Tus Citas Programadas":**
  - Contador de citas activas (ej. *3 Activas*).
  - Barra de búsqueda predictiva por barbero (ej. *María José*).
  - Pestañas de filtrado rápido: *Todos*, *Corte Caballero*, *Corte y Barba*, *Tratamientos Barba*.
  - Tarjetas de citas activas con estado (`Confirmada`, `Pendiente de Pago`), barbero asignado con avatar, fecha, franja horaria, sillón de atención asignado y botón *"Ver Detalle"*.
  - Banner informativo para cambios de horario o llamadas directas al local.

### Pantalla 2: Ficha de Detalle de Cita y Check-in (`SCREEN_9` / `SCREEN_19`)
- **Encabezado y Metadatos:** Código de reserva visible (#JM-8492) y etiqueta de estado (*Cita Confirmada*).
- **Tarjeta de Servicio Principal:** Fotografía del servicio, descripción del protocolo de autor, desglose de duración (35 min) y amenidades incluidas (Toalla Vapor, Visagismo, Descuento Club J&M).
- **Datos de la Asignación:**
  - Cliente titular (*Carlos Mendoza*).
  - Barbero asignado (*María José*, Master Barber & Visagista, 5.0 ★).
  - Fecha y turno (*Jueves, 24 Octubre 2024 a las 17:30 h*).
  - Puesto físico en local (*Sillón #02, Planta Baja*).
- **Desglose de Liquidación:**
  - Importe bruto de servicios e IVA 21% incluido.
  - Bonificación o descuentos aplicados.
  - Total a abonar en el local: 15,00 € (Efectivo, Tarjeta o Bizum).
- **Pase Digital y Check-in Rápido:**
  - Código QR generado único (`JM-VAL-2024-8492-MK`) para escaneo directo al llegar a recepción o en el sillón.
- **Panel de Acciones Rápidas:**
  - Botón *"Añadir a Google / Apple Calendar"*.
  - Botón *"Guardar en Apple Wallet / Passbook"*.
  - Botones secundarios: *"Editar Cita"* y *"Cancelar Reserva"*.
- **Módulo de Ubicación e Instrucciones:**
  - Mini mapa interactivo y rutas de transporte público (Metro Nou d'Octubre / Av. del Cid, autobuses EMT 71, 73, 93, parking azul).
  - Política de asistencia: llegada 5 minutos antes y cancelación anticipada obligatoria de 2 horas.

### Pantalla 3: Agendar Nueva Cita — Stepper Wizard (`SCREEN_7` / `SCREEN_17`)
- **Navegación por 4 Pasos:**
  1. *Paso 01: Barbero* (Selección entre María José, Javier Moreno o "Próximo Disponible").
  2. *Paso 02: Servicio* (Selector con radio buttons interactivos, duraciones y precios transparentes).
  3. *Paso 03: Fecha & Hora* (Calendario con selector de días del mes, diferenciación de turnos de mañana y tarde).
  4. *Paso 04: Datos de Contacto* (Nombre completo, teléfono móvil WhatsApp, correo y notas técnicas de corte).
- **Resumen Lateral Sticky:**
  - Desglose dinámico en tiempo real según las selecciones del usuario.
  - Total a pagar: 15,00 € (Sin cobro previo por reserva online).
  - Botón primario de confirmación *"Confirmar Reserva"*.
  - Garantías de política de cancelación gratuita y café de especialidad de cortesía.

### Pantalla 4: Modificar / Editar Cita (`SCREEN_5` / `SCREEN_15`)
- **Modo Precargado:**
  - Carga automática de la cita existente #JM-8492.
  - Permite sustituir barbero, alternar servicios o cambiar la fecha/hora.
- **Widget "Resumen Dinámico de Cambios":**
  - Comparativa directa visual: *Valor Original* ➔ *Propuesto* (ej. Barbero, Servicio, Turno).
  - Indicador de costo de gestión de cambio: 0,00 € (Gratuito).
  - Botón de guardado *"Actualizar Reserva"* y botón de descarte *"Descartar Cambios"*.

### Pantalla 5: Modal de Cancelación de Cita (`SCREEN_3` / `SCREEN_13`)
- **Capa Modal / Overlay:**
  - Diálogo enfocado con icono de alerta de turno y pregunta explícita: *«¿Seguro que deseas cancelar tu cita en Barbería J&M?»*.
- **Información del Turno que se Libera:**
  - Notificación de liberación inmediata del turno del Jueves 24 a las 17:30 h con María José.
- **Selector de Motivo (Opcional):**
  - Opciones: Cambio de planes / laboral, Enfermedad, Reprogramaré en otro momento, Otro motivo.
- **Jerarquía de Botones:**
  - Acción segura prioritaria: *"Conservar Cita"* (botón destacado).
  - Acción destructiva: *"Confirmar Cancelación"* (botón secundario de advertencia).

---

## 5. Requisitos No Funcionales & Técnicos

1. **Responsividad:** Adaptabilidad nativa para anchos de pantalla desde 375px (iPhone / Android) hasta 1920px (Desktop Full HD).
2. **Accesibilidad (a11y):**
   - Ratios de contraste WCAG AA (mínimo 4.5:1) en textos y elementos interactivos sobre fondo oscuro y claro.
   - Tamaños de pulsación táctil (touch targets) de al menos 44x44px.
3. **Privacidad & GDPR:**
   - Cumplimiento de normativa española y europea en captura de número de teléfono y correo para notificaciones de WhatsApp.
4. **Performance:** Carga ultrarrápida (<1.5s LCP) mediante componentes CSS limpios, micro-animaciones fluidas e imágenes optimizadas en formato WebP/SVG.

---

## 6. Próximas Fases y Roadmap

- **Fase 2:** Integración con pasarela de pagos opcional (Stripe / Bizum directo) para clientes que deseen prepagar su servicio.
- **Fase 3:** Panel de administración y dashboard interno para barberos (asignación de descansos, bloqueos de sillón y caja diaria).
- **Fase 4:** Programa de Fidelidad Digital J&M (Club de Clientes frecuentes con 1 corte gratis cada 8 servicios).
