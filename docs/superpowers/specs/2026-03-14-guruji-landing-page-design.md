# Guruji Lifestyle & Wellness Coach Landing Page Design

## Overview

Create a single-page landing website for **Guruji Lifestyle & Wellness Coach** using **Next.js 14 App Router**, **Tailwind CSS**, **shadcn/ui**, and **Framer Motion**. The page should feel **modern dark fitness premium minimal** with a strong conversion path centered around a future WhatsApp CTA.

The user will provide the WhatsApp link, coach photo, product images, and transformation images later. For now, all visual assets should use elegant placeholders that are easy to replace.

## Goals

- Present Guruji as a credible wellness coach with premium, trustworthy visual design
- Emphasize free daily Zoom sessions and free guidance
- Drive the primary CTA toward WhatsApp with `Talk to Guruji`
- Showcase products and transformations without needing final assets yet
- Keep the code modular, typed, and easy to update later

## Constraints

- Use a fresh Next.js 14 app in the current folder
- Use Tailwind CSS and shadcn/ui components throughout
- Use Framer Motion for scroll and hero animations
- Use `next/image` for image-ready components
- Keep all QR codes as placeholders only
- Keep session timings as `[MORNING TIME]` and `[EVENING TIME]`
- Make the site fully responsive

## Visual Direction

### Aesthetic

The chosen aesthetic is **minimal performance-luxury**:

- Deep black and dark charcoal backgrounds
- Amber and gold as restrained accent colors
- Glassmorphism cards with low-opacity fill and blur
- Crisp, premium typography with athletic clarity
- Subtle motion instead of dramatic visual effects

### Color System

- Background: `#0a0a0a`, `#111111`
- Card surfaces: `rgba(255,255,255,0.05)`
- Accent gold: `#d4af37`, `#f5c842`
- Primary text: `#ffffff`
- Muted text: `#a1a1aa`
- Borders: `rgba(212,175,55,0.2)`

### Motion

- Fade-in-up on scroll for each section
- Word-by-word hero reveal
- Slow shimmer pulse on key badge borders
- Hover lift with subtle gold glow on cards
- Slow, soft glow pulse on QR cards

## Content Structure

### 1. Hero Section

- Full viewport height
- Dark gradient background with subtle animated grid
- Brand name: `Guruji Lifestyle & Wellness Coach`
- Tagline: `Better Health Now — Ask Me How`
- Credibility line: `Roz Free Zoom Sessions • FSSAI Licensed • Herbalife Authorized`
- Floating badge: `100% Free Guidance`
- Primary CTA: `Talk to Guruji`
- Secondary subtle cue: scroll prompt

### 2. About / Credibility Section

- Left: circular coach photo placeholder
- Right: short trust-building copy about free guidance, nutrition coaching, and healthy lifestyle
- Three glass trust badges:
  - `FSSAI Licensed`
  - `Herbalife Authorized Seller`
  - `Certified Wellness Coach`

### 3. Free Zoom Sessions Section

- Headline and subheadline focused on free daily access
- Two session cards:
  - `Morning Session — [MORNING TIME]`
  - `Evening Session — [EVENING TIME]`
- Four learning chips:
  - `Nutrition`
  - `Hydration`
  - `Lifestyle Habits`
  - `Product Guidance`
- Centered QR placeholder for joining sessions

### 4. Transformations Section

- Headline emphasizing real outcomes
- Responsive transformation card grid
- Four placeholder cards with provided dummy names, outcomes, and Hinglish quotes
- Each card includes a before/after placeholder block and a gold result chip

### 5. Products Section

- Headline and subheadline focused on trusted nutrition
- Desktop: 3-column grid
- Mobile: horizontal scroll
- Product cards for:
  - Formula 1 Nutritional Shake Mix
  - Personalized Protein Powder (Formula 3)
  - Afresh Energy Drink Mix
  - Herbal Aloe Concentrate
  - Formula 2 Multivitamin Complex
  - Herbalife SKIN Range

Each card includes:

- Square image placeholder
- Product name
- Short description
- Non-functional `Enquire Now` button

### 6. QR Code Section

- Two large glass cards with slow glow hover treatment
- Left: download Zoom card
- Right: join WhatsApp group card
- Both use dashed QR placeholders

### 7. Footer

- Brand name and tagline
- Three trust items in a row
- Gold divider
- Copyright
- Herbalife disclaimer

## Architecture

### File Structure

```text
app/
  page.tsx
components/
  sections/
    HeroSection.tsx
    AboutSection.tsx
    ZoomSessionsSection.tsx
    TransformationsSection.tsx
    ProductsSection.tsx
    QRCodeSection.tsx
    Footer.tsx
  ui/
    ...shadcn components
  shared/
    section-shell.tsx
    placeholder-image.tsx
    placeholder-qr.tsx
    motion-reveal.tsx
lib/
  constants.ts
  utils.ts
```

### Responsibilities

- `app/page.tsx`: assembles the full landing page
- `components/sections/*`: self-contained UI for each section
- `components/shared/*`: reusable motion and placeholder primitives
- `lib/constants.ts`: centralized copy, placeholders, product data, transformation data, and CTA href fallback

## Data and Replaceability

All mutable business data should be centralized so later updates are simple:

- WhatsApp href placeholder
- Session timings
- Product list
- Transformation list
- Trust badges
- Hero copy

This keeps the page easy to customize without editing each component deeply.

## Accessibility and Responsiveness

- Maintain strong contrast against dark backgrounds
- Preserve readable font sizes on mobile
- Stack all major grids into single-column layouts on smaller screens
- Support keyboard focus styles on CTA buttons
- Mark decorative backgrounds as non-essential
- Ensure hover-only effects do not hide critical content

## Testing and Verification

- Run linting or production build after implementation
- Verify responsive layout behavior
- Confirm Framer Motion components render correctly in App Router
- Confirm CTA placeholders and sections are visually consistent

## Risks and Mitigations

### Risk: Overly flashy visuals break the minimal premium tone

Mitigation: keep motion subtle, use glow only on key elements, avoid oversized gradients

### Risk: Placeholder-heavy page feels unfinished

Mitigation: style placeholders intentionally with dashed borders, muted surfaces, and explanatory labels

### Risk: Empty project setup may slow implementation

Mitigation: scaffold the smallest clean Next.js foundation first, then layer components in a modular way

## Implementation Plan Preview

1. Scaffold a fresh Next.js 14 TypeScript app with Tailwind
2. Install and configure shadcn/ui components needed for the page
3. Add theme tokens and reusable shared components
4. Implement the landing page section-by-section
5. Add motion, hover, and responsive behavior
6. Verify with a production build
