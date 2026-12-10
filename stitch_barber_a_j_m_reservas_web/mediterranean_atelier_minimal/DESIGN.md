---
name: Mediterranean Atelier Minimal
colors:
  surface: '#f8f9fa'
  surface-dim: '#d9dadb'
  surface-bright: '#f8f9fa'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f3f4f5'
  surface-container: '#edeeef'
  surface-container-high: '#e7e8e9'
  surface-container-highest: '#e1e3e4'
  on-surface: '#191c1d'
  on-surface-variant: '#4d4635'
  inverse-surface: '#2e3132'
  inverse-on-surface: '#f0f1f2'
  outline: '#7f7663'
  outline-variant: '#d0c5af'
  surface-tint: '#735c00'
  primary: '#735c00'
  on-primary: '#ffffff'
  primary-container: '#d4af37'
  on-primary-container: '#554300'
  inverse-primary: '#e9c349'
  secondary: '#5f5e5e'
  on-secondary: '#ffffff'
  secondary-container: '#e5e2e1'
  on-secondary-container: '#656464'
  tertiary: '#5c5f61'
  on-tertiary: '#ffffff'
  tertiary-container: '#b1b3b5'
  on-tertiary-container: '#424547'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#ffe088'
  primary-fixed-dim: '#e9c349'
  on-primary-fixed: '#241a00'
  on-primary-fixed-variant: '#574500'
  secondary-fixed: '#e5e2e1'
  secondary-fixed-dim: '#c8c6c5'
  on-secondary-fixed: '#1c1b1b'
  on-secondary-fixed-variant: '#474646'
  tertiary-fixed: '#e0e3e5'
  tertiary-fixed-dim: '#c4c7c9'
  on-tertiary-fixed: '#191c1e'
  on-tertiary-fixed-variant: '#444749'
  background: '#f8f9fa'
  on-background: '#191c1d'
  surface-variant: '#e1e3e4'
typography:
  display:
    fontFamily: Montserrat
    fontSize: 48px
    fontWeight: '700'
    lineHeight: 56px
    letterSpacing: -0.02em
  display-mobile:
    fontFamily: Montserrat
    fontSize: 34px
    fontWeight: '700'
    lineHeight: 42px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Montserrat
    fontSize: 36px
    fontWeight: '600'
    lineHeight: 44px
    letterSpacing: -0.015em
  headline-lg-mobile:
    fontFamily: Montserrat
    fontSize: 28px
    fontWeight: '600'
    lineHeight: 36px
    letterSpacing: -0.01em
  headline-md:
    fontFamily: Montserrat
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
    letterSpacing: -0.01em
  headline-sm:
    fontFamily: Montserrat
    fontSize: 20px
    fontWeight: '600'
    lineHeight: 28px
    letterSpacing: '0'
  body-lg:
    fontFamily: Montserrat
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 26px
    letterSpacing: '0'
  body-md:
    fontFamily: Montserrat
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 22px
    letterSpacing: '0'
  label-lg:
    fontFamily: Montserrat
    fontSize: 14px
    fontWeight: '600'
    lineHeight: 20px
    letterSpacing: 0.04em
  label-md:
    fontFamily: Montserrat
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 16px
    letterSpacing: 0.06em
  label-sm:
    fontFamily: Montserrat
    fontSize: 10px
    fontWeight: '700'
    lineHeight: 14px
    letterSpacing: 0.1em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  gutter: 1.5rem
  gutter-mobile: 1rem
  margin: 2.5rem
  margin-mobile: 1.25rem
  space-xs: 0.25rem
  space-sm: 0.5rem
  space-md: 1rem
  space-lg: 1.5rem
  space-xl: 2.5rem
---

## Brand & Style

The design system embodies a modern, Mediterranean grooming atelier ethos: luminous, surgical, and effortlessly premium. Rooted in the bright light of Valencia, the interface prioritizes a high-end architectural clarity that discards unnecessary visual noise in favor of intentional structure, pristine surfaces, and tactile luxury.

### Target Audience & Emotional Intent
- **Target Audience:** Modern urban clients seeking bespoke grooming, precision styling, and seamless appointment booking with a polished, upscale experience.
- **Atmosphere:** Sunlit studio ambiance, immaculate cleanliness, artisanal mastery, and warm professionalism.
- **Aesthetic Direction:** Elevated Minimalist Luxury. The UI pairs a luminous pure white and pearl gray foundation with architectural carbon black accents and warm bronze-gold keystrokes.

## Colors

The palette leverages a high-key tonal base punctuated by deep carbon structural elements and radiant metallic accents.

### Palette Architecture
- **Primary (`#D4AF37` - Bronze Gold):** Reserved for primary interactive touchpoints, key conversions (e.g., "Reservar Cita"), active schedule selections, and delicate focal highlights.
- **Secondary (`#121212` - Carbon Black):** High-contrast structural framing, primary typographic headings, key structural lines, and authoritative navigation states.
- **Tertiary (`#F1F3F5` - Subtle Slate Surface):** Container surfaces, segmented slot pickers, table header fills, and interactive item rests.
- **Neutral (`#F8F9FA` - Pearl Gray):** Primary wash canvas behind pure white cards to generate gentle, luminous optical separation.
- **Base Canvas (`#FFFFFF` - Pure White):** Card backgrounds, modal backplates, and elevated panels.
- **Borders (`#E5E7EB` - Hairline Platinum):** Micro-borders offering crisp, sub-pixel delineation between light surfaces.

## Typography

The type system is powered exclusively by Montserrat to establish a consistent, geometric, and contemporary rhythm. 

- **Display & Headlines:** High-weight, slightly negative tracking creates a commanding editorial quality reminiscent of luxury print magazines.
- **Labels & Microcopy:** High tracking (`0.04em` to `0.1em`) with medium to bold weights provides clear utility and high contrast even in dense appointment calendars or service listings.
- **Body:** Set at regular (`400`) weight with open line heights to maintain breathability on luminous white backgrounds.

## Layout & Spacing

The layout embraces high-order spatial discipline using a 12-column grid on desktop and a responsive single- or dual-column system on mobile devices.

### Grid Rhythm & Viewports
- **Desktop (1200px+):** 12 columns, `gutter: 1.5rem`, outer margins `2.5rem`, max container constraint of `1280px` centered.
- **Tablet (768px - 1199px):** 8 columns, `gutter: 1.25rem`, outer margins `2rem`.
- **Mobile (Up to 767px):** 4 columns, `gutter-mobile: 1rem`, outer margins `1.25rem`.

Generous vertical padding between sections (`space-xl` scaled to `4rem` on desktop displays) reinforces the relaxed luxury and spatial openness of the salon.

## Elevation & Depth

Depth is achieved through the interaction of razor-thin borders, subtle tonal layering, and warm ambient luminescence rather than heavy drop shadows.

### Elevation Hierarchy
- **Level 0 (Flat / Canvas):** Surface color `#F8F9FA` or `#FFFFFF` without shadows, grounded by a `#E5E7EB` 1px border.
- **Level 1 (Cards & Service Modules):** Background `#FFFFFF`, 1px solid `#E5E7EB`, shadow: `0 2px 8px -2px rgba(18, 18, 18, 0.04), 0 1px 3px -1px rgba(18, 18, 18, 0.02)`.
- **Level 2 (Dropdowns, Active Cards, Popovers):** Background `#FFFFFF`, 1px solid `#E5E7EB`, shadow: `0 8px 24px -4px rgba(18, 18, 18, 0.06), 0 2px 6px -1px rgba(18, 18, 18, 0.02)`.
- **Level 3 (Modals & Booking Drawer):** Background `#FFFFFF`, shadow: `0 20px 40px -8px rgba(18, 18, 18, 0.10)`. Backed by an overlay of `rgba(18, 18, 18, 0.35)` with an 8px backdrop blur.
- **Accent Glow (Focus & Action):** Active interactive components generate an ambient radial aura: `0 0 0 3px rgba(212, 175, 55, 0.22)`.

## Shapes

The design uses balanced, rounded geometry (`0.5rem` / `8px` default corner radius) that bridges modern architectural structure with organic hospitality.

- **Base Corner Radius (`0.5rem` / `8px`):** Used across standard service cards, form fields, action buttons, and segmented selection blocks.
- **Large Radius (`1rem` / `16px`):** Used for elevated booking summary panels, image containers, modal windows, and calendar containers.
- **Pill Radius (`9999px`):** Reserved exclusively for status chips, service category filters, and barber availability tags.

## Components

### Buttons
- **Primary:** Background `#D4AF37`, text `#FFFFFF`, font `label-lg`, uppercase tracking, height `48px`, padding `0 24px`, border-radius `8px`. Hover state shifts to `#C49F27` with a subtle elevation shift. Focus ring: `3px solid rgba(212, 175, 55, 0.35)`.
- **Secondary (Structural):** Background `#121212`, text `#FFFFFF`, border-radius `8px`. Hover state: `#2A2A2A`.
- **Tertiary / Ghost:** Background `transparent`, text `#121212`, border `1px solid #E5E7EB`. Hover: background `#F1F3F5`.

### Cards & Service Tiles
- **Default State:** Pure white background, `1px solid #E5E7EB`, padding `24px`, border-radius `8px`, Level 1 ambient shadow.
- **Selected State (e.g., Selected Haircut or Barber):** Border color transitions to `#D4AF37`, accompanied by an inner hairline glow or faint tint background (`rgba(212, 175, 55, 0.04)`).

### Input Fields & Selectors
- **Container:** Height `48px`, background `#FFFFFF`, border `1px solid #E5E7EB`, border-radius `8px`, typography `body-md` in `#121212`.
- **Placeholder:** `#9CA3AF`.
- **Focus State:** Border transitions to `#D4AF37`, box-shadow `0 0 0 3px rgba(212, 175, 55, 0.18)`, transition `border-color 150ms ease, box-shadow 150ms ease`.

### Chips & Badges
- **Category Filter Chips:** Pill-shaped (`rounded-full`), height `36px`, padding `0 16px`. Default: `#F1F3F5` with text `#121212`. Active: `#121212` with text `#FFFFFF` or `#D4AF37` with text `#FFFFFF`.
- **Badge Indicators (e.g., "Popular", "Barbero Senior"):** Height `22px`, font `label-sm`, padding `0 8px`, border `1px solid rgba(212, 175, 55, 0.3)`, color `#D4AF37`, background `rgba(212, 175, 55, 0.08)`.

### Selection Controls (Checkboxes & Radios)
- **Radio Buttons (Time Slots & Service Add-ons):** Size `20px`, border `2px solid #E5E7EB`, border-radius `50%`. Checked: border `#D4AF37`, center fill `#D4AF37` with a 4px white inset ring.

### Domain-Specific Components
- **Time Slot Selector:** Modular grid cards (`#FFFFFF`, border `1px solid #E5E7EB`, radius `8px`, text centered). Active time slot converts to full `#D4AF37` fill with white text.
- **Barber Profile Card:** Avatar circle with a delicate 1px `#D4AF37` outer border, accompanied by name in `headline-sm` and specialties in `body-md`.