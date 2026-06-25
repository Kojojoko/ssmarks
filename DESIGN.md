---
name: SS Marks Design System
colors:
  surface: '#fcf8ff'
  surface-dim: '#dcd9e0'
  surface-bright: '#fcf8ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f6f2f9'
  surface-container: '#f0ecf3'
  surface-container-high: '#ebe7ee'
  surface-container-highest: '#e5e1e8'
  on-surface: '#1c1b20'
  on-surface-variant: '#474650'
  inverse-surface: '#313035'
  inverse-on-surface: '#f3eff6'
  outline: '#787682'
  outline-variant: '#c8c5d2'
  surface-tint: '#59569f'
  primary: '#18115c'
  on-primary: '#ffffff'
  primary-container: '#2e2a72'
  on-primary-container: '#9894e3'
  inverse-primary: '#c4c0ff'
  secondary: '#00668a'
  on-secondary: '#ffffff'
  secondary-container: '#54c7ff'
  on-secondary-container: '#00516f'
  tertiary: '#1b1848'
  on-tertiary: '#ffffff'
  tertiary-container: '#312e5f'
  on-tertiary-container: '#9a97cf'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#e3dfff'
  primary-fixed-dim: '#c4c0ff'
  on-primary-fixed: '#140c59'
  on-primary-fixed-variant: '#413e86'
  secondary-fixed: '#c4e7ff'
  secondary-fixed-dim: '#7bd0ff'
  on-secondary-fixed: '#001e2c'
  on-secondary-fixed-variant: '#004c69'
  tertiary-fixed: '#e3dfff'
  tertiary-fixed-dim: '#c4c1fb'
  on-tertiary-fixed: '#181445'
  on-tertiary-fixed-variant: '#444173'
  background: '#fcf8ff'
  on-background: '#1c1b20'
  surface-variant: '#e5e1e8'
typography:
  display-lg:
    fontFamily: Playfair Display
    fontSize: 72px
    fontWeight: '700'
    lineHeight: 84px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Playfair Display
    fontSize: 48px
    fontWeight: '600'
    lineHeight: 56px
    letterSpacing: -0.01em
  headline-lg-mobile:
    fontFamily: Playfair Display
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
    letterSpacing: -0.01em
  headline-md:
    fontFamily: Playfair Display
    fontSize: 32px
    fontWeight: '500'
    lineHeight: 40px
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 32px
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 28px
  label-caps:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.1em
  label-sm:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '500'
    lineHeight: 20px
spacing:
  unit: 8px
  gutter: 32px
  margin-desktop: 80px
  margin-mobile: 24px
  container-max: 1440px
---

## Brand & Style

This design system is engineered to project **unrivaled legal authority** and **cinematic luxury**. It is designed for a high-net-worth clientele that values precision, discretion, and intellectual rigor. The aesthetic is rooted in **Architectural Minimalism**, utilizing structural lines and vast white space to create a sense of calm confidence.

The visual language avoids trendy gimmicks in favor of a timeless, editorial feel. By combining the heritage-rich strokes of high-contrast serifs with the clinical precision of modern grotesques, the UI communicates both tradition and innovation. Every element is intentionally placed to lead the eye through a narrative of expertise and trust.

## Colors

The palette is anchored by **Deep Royal Indigo**, a color of depth and institutional trust, paired with a **Bright Cyan Blue** that provides a modern, tech-forward pulse. 

- **Primary & Tertiary:** Use the Indigo tones for primary actions, text, and structural anchors. 
- **Secondary:** The Cyan is used sparingly as a "precision tool"—for active states, focus indicators, or subtle highlights in data visualization.
- **Backgrounds:** The interface lives on a foundation of Pure White (#FFFFFF). Surface transitions are handled through subtle shifts to #F8FAFC and #F5F7FA to define content containers without the need for heavy shadows.

## Typography

Typography is the primary vehicle for the brand’s luxury positioning. We employ a high-contrast serif for headings to evoke the prestige of heritage publishing and legal briefs.

- **Headlines:** Set in Playfair Display. Use large sizes with generous leading to create an "airy" editorial layout.
- **Body & Functional Text:** Set in Inter. This provides a neutral, highly legible counterbalance to the serif headlines. 
- **Micro-copy:** Use `label-caps` for section headers and navigation categories to maintain a disciplined, architectural structure. 
- **Hierarchy:** Ensure a clear distinction between the expressive serif display type and the utilitarian sans-serif body text.

## Layout & Spacing

The layout follows a **Fixed-Fluid Hybrid Grid**. Content is centered within a 1440px max-width container, utilizing a 12-column system.

- **Architectural Symmetry:** Use wide margins (80px+) to frame content like a piece of fine art. 
- **Gutters:** A generous 32px gutter ensures that complex legal information remains digestible and high-end.
- **Rhythm:** Spacing follows a strict 8px base unit. Vertical rhythm should be exaggerated; favor "too much" whitespace over "too little" to maintain the premium feel.
- **Breakpoints:** 
    - Desktop: 12 Columns, 80px Margins.
    - Tablet: 8 Columns, 40px Margins.
    - Mobile: 4 Columns, 24px Margins.

## Elevation & Depth

This design system rejects heavy, fuzzy shadows in favor of **Structural Definition**.

- **Thin Dividers:** Depth is created using 0.5px or 1px hairline strokes in #E2E8F0. These act as architectural "skeletons" for the UI.
- **Tonal Layering:** Different "floors" of the application are defined by shifting between White, #F8FAFC, and #F5F7FA. 
- **Micro-Shadows:** If a shadow is absolutely necessary (e.g., a floating dropdown), use a highly diffused, low-opacity (4-6%) Indigo-tinted shadow.
- **Focus States:** Use the Bright Cyan Blue as a subtle 2px outer glow or high-contrast border to indicate interactivity without breaking the minimalist aesthetic.

## Shapes

To reinforce the concept of "Architectural Authority," this design system uses **Sharp (0px)** corners for all primary containers, buttons, and input fields. 

Square edges project a sense of stability, permanence, and meticulousness characteristic of the legal profession. Any rounding would soften the brand's authoritative edge; therefore, 90-degree angles are the standard across all UI components.

## Components

### Buttons
- **Primary:** Solid Deep Indigo background, white Inter text, sharp corners.
- **Secondary:** Transparent background, 1px Indigo border. 
- **Tertiary/Ghost:** Text-only with the Cyan blue used only for the hover state underline.
- **Interaction:** On hover, primary buttons shift slightly in luminosity; secondary buttons fill with a faint Indigo tint (#F1F5F9).

### Input Fields
- **Style:** Underline-only or 1px stroke. 
- **Focus State:** Bottom border transitions from light gray to Bright Cyan Blue. 
- **Labels:** Use `label-caps` positioned above the field for an organized, form-heavy look.

### Cards
- **Style:** No shadows. Use a 1px #E2E8F0 border or a subtle tonal background (#F8FAFC).
- **Padding:** Minimum 40px internal padding to maintain the editorial feel.

### Lists & Dividers
- Use hairlines to separate list items. 
- Icons should be ultra-thin (1pt stroke) and use the Indigo or Cyan accents.

### Motion & Physics
- Transitions should be "weighted" and slow (300ms - 500ms).
- Use a `cubic-bezier(0.2, 0.8, 0.2, 1)` easing profile to mimic the smooth, controlled movement of a high-end physical object.