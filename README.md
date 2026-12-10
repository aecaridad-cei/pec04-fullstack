# PEC04 - Interfaz React de Barbería J-M

Aplicación React y TypeScript conectada a la API REST de Barbería J-M desarrollada en la PEC 3. El frontend obtiene las citas desde MongoDB y permite crear, editar y eliminar registros.

## Requisitos

- Node.js 20 o superior
- API Barbería J-M desplegada o ejecutándose en local

## Instalación y ejecución

```bash
npm install
cp .env.example .env
npm run dev
```

En Windows PowerShell puedes crear el archivo de entorno con:

```powershell
Copy-Item .env.example .env
```

Configura la URL base sin `/api/appointments`:

```env
VITE_API_BASE_URL=https://barberiaj-m.vercel.app
```

## Endpoints utilizados

| Operación | Método | Endpoint |
|---|---|---|
| Listar citas | GET | `/api/appointments` |
| Crear cita | POST | `/api/appointments` |
| Obtener cita | GET | `/api/appointments/:id` |
| Actualizar cita | PUT | `/api/appointments/:id` |
| Eliminar cita | DELETE | `/api/appointments/:id` |

La respuesta debe ser un array o un objeto con `data`, `appointment` o `appointments`.

## Modelo principal

```json
{
  "clienteId": "ObjectId",
  "barberoId": "ObjectId",
  "servicio": {
    "nombre": "Corte",
    "precio": 20,
    "duracionMinutos": 30
  },
  "fecha": "2026-12-09",
  "horaInicio": "10:00",
  "estado": "pendiente",
  "notas": "Notas opcionales",
  "creadoEn": "2026-12-09T19:00:00.000Z"
}
```

`creadoEn` se añade automáticamente al crear una cita desde el frontend.

## Flujo de la aplicación

```mermaid
flowchart LR
  U[Usuario] --> F[Interfaz React]
  F -->|GET /api/appointments| A[API REST Barbería J-M]
  F -->|POST /api/appointments| A
  F -->|PUT o DELETE /api/appointments/:id| A
  A --> M[(MongoDB)]
  M --> A
  A --> F
  F --> U
```

## Scripts

```bash
npm run dev
npm run build
npm run lint
npm run preview
npm run test
```

## Pruebas automáticas

La suite verifica la normalización de respuestas `data`, el envío `POST` y la gestión de respuestas HTTP con error:

```bash
npm run test
npm run lint
npm run build
```

## Backend relacionado

La API REST utilizada es la desarrollada en la PEC03 dentro de `../PEC03/Barberia_J-M`.

El frontend consume:

- `GET /api/appointments`
- `POST /api/appointments`
- `PUT /api/appointments/:id`
- `DELETE /api/appointments/:id`
- `GET /api/users`

## Arquitectura

```text
src/
  pages/
  components/
  services/
  config/
  types/
  test/
```

## Diseño

- Modo claro: blanco, negro y dorado.
- Modo oscuro: negro, blanco y dorado.
- Interfaz responsive basada en componentes reutilizables.

## Accesibilidad

- Idioma declarado en español.
- Enlace “Saltar al contenido principal”.
- Navegación y formularios operables con teclado.
- Indicadores de foco visibles.
- Objetivos táctiles de al menos 44 × 44 px en acciones principales.
- Estados de carga y mensajes de resultado anunciados mediante regiones ARIA.
- Contraste y temas claro/oscuro preparados para WCAG 2.1 Nivel AA.
- Respeto de `prefers-reduced-motion` para reducir animaciones.
