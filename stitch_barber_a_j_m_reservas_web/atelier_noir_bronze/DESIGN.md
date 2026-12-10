---
name: Atelier Noir & Bronze
colors:
  surface: '#131313'
  surface-dim: '#131313'
  surface-bright: '#393939'
  surface-container-lowest: '#0e0e0e'
  surface-container-low: '#1c1b1b'
  surface-container: '#201f1f'
  surface-container-high: '#2a2a2a'
  surface-container-highest: '#353534'
  on-surface: '#e5e2e1'
  on-surface-variant: '#d0c5af'
  inverse-surface: '#e5e2e1'
  inverse-on-surface: '#313030'
  outline: '#99907c'
  outline-variant: '#4d4635'
  surface-tint: '#e9c349'
  primary: '#f2ca50'
  on-primary: '#3c2f00'
  primary-container: '#d4af37'
  on-primary-container: '#554300'
  inverse-primary: '#735c00'
  secondary: '#c8c6c5'
  on-secondary: '#303030'
  secondary-container: '#474746'
  on-secondary-container: '#b7b5b4'
  tertiary: '#e9cc72'
  on-tertiary: '#3c2f00'
  tertiary-container: '#ccb15a'
  on-tertiary-container: '#544300'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#ffe088'
  primary-fixed-dim: '#e9c349'
  on-primary-fixed: '#241a00'
  on-primary-fixed-variant: '#574500'
  secondary-fixed: '#e5e2e1'
  secondary-fixed-dim: '#c8c6c5'
  on-secondary-fixed: '#1b1b1c'
  on-secondary-fixed-variant: '#474746'
  tertiary-fixed: '#fee084'
  tertiary-fixed-dim: '#e1c46b'
  on-tertiary-fixed: '#231b00'
  on-tertiary-fixed-variant: '#564500'
  background: '#131313'
  on-background: '#e5e2e1'
  surface-variant: '#353534'
typography:
  display-lg:
    fontFamily: Montserrat
    fontSize: 56px
    fontWeight: '700'
    lineHeight: 64px
    letterSpacing: -0.02em
  display-lg-mobile:
    fontFamily: Montserrat
    fontSize: 36px
    fontWeight: '700'
    lineHeight: 44px
    letterSpacing: -0.01em
  headline-lg:
    fontFamily: Montserrat
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
    letterSpacing: -0.01em
  headline-md:
    fontFamily: Montserrat
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
    letterSpacing: 0em
  headline-sm:
    fontFamily: Montserrat
    fontSize: 20px
    fontWeight: '500'
    lineHeight: 28px
    letterSpacing: 0em
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
    letterSpacing: 0em
  body-md:
    fontFamily: Inter
    fontSize: 15px
    fontWeight: '400'
    lineHeight: 24px
    letterSpacing: 0.01em
  body-sm:
    fontFamily: Inter
    fontSize: 13px
    fontWeight: '400'
    lineHeight: 20px
    letterSpacing: 0.01em
  label-lg:
    fontFamily: Montserrat
    fontSize: 14px
    fontWeight: '600'
    lineHeight: 20px
    letterSpacing: 0.05em
  label-md:
    fontFamily: Montserrat
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.08em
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
  margin: 3rem
  margin-mobile: 1.25rem
  space-xs: 0.25rem
  space-sm: 0.5rem
  space-md: 1rem
  space-lg: 1.5rem
  space-xl: 2.5rem
---

## Brand & Style

The design system establishes a premium, urban editorial identity for an artisanal grooming atelier in Valencia. It bridges traditional master barbering with contemporary Mediterranean street-luxury. 

The aesthetic operates at the intersection of **Dark Minimalism** and **Tactile Precision**:
- Surfaces emulate matte carbon textures, dark slate, and brushed metallic warm bronze.
- Interactions are sleek, deliberate, and high-precision, evoking bespoke scissor work and tailored grooming rituals.
- Visual weight balances deep, low-luminance substrates with sharp, gold-accented points of focus and ultra-crisp typography.
- Avoid hyper-saturated colors, neon glows, or heavy decorative gradients; maintain an uncompromising standard of restrained European elegance.

## Colors

The palette is engineered around high contrast on ultra-dark substrates, utilizing bronze-gold as a surgical instrument for conversion and navigation hierarchy:

- **Primary (`#D4AF37` / Bronze Gold):** Reserved for core calls-to-action, key service badges, active selection states, and focus rings. Evokes vintage metallic shears and premium brass fittings.
- **Secondary (`#1E1E1E` / Graphite Gray):** Surface container tier used across appointment cards, service selection drawers, and modular modal surfaces.
- **Tertiary (`#8A7322` / Burnished Gold):** Deeper metallic tone applied for subtle press states, hover backgrounds, and low-priority active indicators.
- **Neutral Base (`#121212` / Matte Carbon Black):** The default canvas background. Absorbant, non-reflective, and restful to the eye.
- **Text & Foreground:**
  - High-Emphasis: `#FFFFFF` (Pure White, 100% opacity) for headers, critical rates, and primary copy.
  - Medium-Emphasis: `#A0A0A0` (Muted Steel, 70% opacity) for service descriptions, duration timestamps, and metadata.
  - Disabled/Ghost: `#4A4A4A` (Charcoal) for inactive slots and unselected states.
- **Structural Outlines:**
  - Primary Structural Border: `#2A2A2A` (Low-contrast graphite line).
  - Accent / Focus Border: `rgba(212, 175, 55, 0.25)` to solid `#D4AF37`.

## Typography

The typography pairs the structured architectural geometry of **Montserrat** with the functional clarity of **Inter**:

- **Headlines & Labels (Montserrat):** Used for brand expression, section headers, prices, and interactive callouts. Uppercase transformation with generous tracking (`0.05em` to `0.1em`) is standard for micro-labels, service categories, and status tags to accentuate an editorial magazine feel.
- **Body & Numerical Flow (Inter):** Deployed for all informational paragraphs, booking calendars, duration indicators, and customer intake forms to maintain optical legibility under low ambient light.
- Maintain tight vertical leading on massive display titles, contrasting with open, breathable leading on reading text.

## Layout & Spacing

The layout is constructed on an authoritative 12-column responsive fluid grid designed to display service catalogs, lookbooks, and booking schedules cleanly:

- **Desktop (1024px+):** 12 columns, `3rem` (48px) exterior page margins, and `1.5rem` (24px) gutters. Complex booking interfaces split into a 7/5 ratio (7 columns for barber/service selection, 5 columns for real-time calendar and appointment breakdown).
- **Tablet (768px – 1023px):** 8 columns, `2rem` (32px) margins, and `1.25rem` (20px) gutters. Lookbook galleries collapse into 2-column matrices.
- **Mobile (< 768px):** 4 columns, `1.25rem` (20px) margins, and `1rem` (16px) gutters. Actions transition to persistent bottom sheets or stacked full-width units.
- **Spacing Scale:** Built strictly on a 4px/8px proportional rhythm. Vertical section padding leverages `space-xl` multiplied for breathing room, contrasting compact internal card spacing with generous global borders.

## Elevation & Depth

Depth does not rely on heavy drop shadows, which muddies dark user interfaces. Visual hierarchy is established through **Tonal Layering** and **Luminescent Accent Outlines**:

- **Level 0 (Canvas Base):** `#121212` (Matte Carbon). Unelevated background for main scrollable areas.
- **Level 1 (Resting Cards & Panels):** `#1E1E1E` (Graphite Gray) layered on top of `#121212`, framed by a structural border of `1px solid #2A2A2A`.
- **Level 2 (Hover / Active Cards / Dropdowns):** `#242424` surface with a subtle diffuse shadow: `0 8px 24px rgba(0, 0, 0, 0.45)` and an amplified border of `1px solid rgba(212, 175, 55, 0.3)`.
- **Level 3 (Modals, Booking Sheets, Drawers):** `#1E1E1E` backed by an overlay backdrop of `rgba(18, 18, 18, 0.85)` with a `12px` blur. Edge highlighted with `1px solid rgba(212, 175, 55, 0.2)`.

## Shapes

The geometric balance utilizes modern structural forms (`roundedness: 2` / base `8px`), offering a clean, architectural silhouette. 

- **Containers & Cards:** Standard `8px` (`rounded-md`) corners create an intentional, calibrated edge that honors industrial barber shop hardware.
- **Modals & Bottom Drawers:** `16px` (`rounded-xl`) on exposed outer edges.
- **Interactive Badges, Tags, & Status Pills:** `9999px` (Full Pill) for contrast against rectangular content blocks.
- **Form Inputs:** `8px` corner radius to match structural cards.

## Components

### Buttons
- **Primary CTA:** Background `#D4AF37`, text `#121212` (Bold, uppercase Montserrat). Radius `8px`. Hover: background shifts to `#E5C158` with subtle outer radiance `0 0 16px rgba(212, 175, 55, 0.35)`. Active: `#8A7322`.
- **Secondary / Outline:** Background transparent, text `#FFFFFF`, border `1px solid rgba(212, 175, 55, 0.4)`. Hover: border `#D4AF37`, text `#D4AF37`, background `rgba(212, 175, 55, 0.05)`.
- **Ghost:** Background transparent, text `#A0A0A0`. Hover: text `#FFFFFF`.

### Chips & Badges
- **Pill Badges:** Fully rounded (`rounded-full`), padding `4px 12px`.
- **Category / Specialist Tag:** Background `#121212`, border `1px solid #2A2A2A`, text `#A0A0A0`, `label-sm` uppercase.
- **Active / Featured Tag:** Background `rgba(212, 175, 55, 0.12)`, border `1px solid #D4AF37`, text `#D4AF37`.

### Cards (Services & Barbers)
- Surface `#1E1E1E`, border `1px solid #2A2A2A`, internal padding `space-lg`.
- **Interactive States:** Transition `border-color 0.2s ease, transform 0.2s ease`. On hover: subtle `translateY(-2px)`, border becomes `rgba(212, 175, 55, 0.3)`.
- Image treatments inside cards feature a desaturated, high-contrast monochrome tint that warms to full color on cursor focus.

### Input Fields & Selectors
- Background `#161616`, border `1px solid #2E2E2E`, text `#FFFFFF`, placeholder `#555555`.
- Radius `8px`, height `48px`, horizontal padding `space-md`.
- **Focus Ring:** Border transitions to `#D4AF37` with an auxiliary glow of `0 0 0 1px #D4AF37`.

### Checkboxes & Radio Buttons
- Base: Unchecked state `#161616` with `1px solid #3A3A3A`.
- Checked State: Fill `#D4AF37` with icon/dot in `#121212`. Focus ring in `rgba(212, 175, 55, 0.3)`.
- Radios retain exact circular geometry; checkboxes utilize a `4px` corner bevel.

### Bespoke Domain Components
- **Barber Availability Slot:** Pill-shaped selector (`height: 40px`). Empty/available slots carry `#1E1E1E` background with `#FFFFFF` text. Selected slot transitions to solid `#D4AF37` with `#121212` text. Booked slots receive `#161616` with crossed-out text at 30% opacity.
- **Service Summary Drawer:** Anchored bottom sheet on mobile, fixed right rail on desktop. Displays itemized haircut, beard trim, and treatment list with a pure gold accent border separating subtotal and final booking confirmation.