# Guruji Lifestyle & Wellness Coach Landing Page

Premium single-page landing website for **Guruji Lifestyle & Wellness Coach**, built with Next.js App Router, TypeScript, Tailwind CSS, and lightweight motion effects.

## Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript (strict mode)
- **Styling:** Tailwind CSS + custom theme tokens
- **UI primitives:** local `components/ui` (shadcn-style)
- **Animation:** Framer Motion
- **Icons:** Lucide React

## Project Structure

```text
app/
	layout.tsx                 # Global layout, fonts, metadata
	page.tsx                   # Home page section composition
	globals.css                # Theme variables and utility classes

components/
	sections/                  # Landing page sections
	shared/                    # Reusable section wrappers/placeholders/motion helpers
	ui/                        # Button, Card, Badge, Separator, etc.

lib/
	constants.ts               # Main editable content source (copy, product data, badges)
	utils.ts                   # Utility helpers

public/images/               # Product and QR image assets
```

## Page Composition

`app/page.tsx` renders sections in this order:

1. Hero
2. About / Credibility
3. Free Zoom Sessions
4. Transformations
5. Products
6. Community QR Codes
7. Footer

## Quick Start

### 1) Install dependencies

```bash
npm install
```

### 2) Start dev server

```bash
npm run dev
```

Open `http://localhost:3000`.

### 3) Production build

```bash
npm run build
npm run start
```

## Where to Edit Content

Most business/content updates can be done in one file:

- `lib/constants.ts`

This includes:
- Brand name/tagline and hero copy
- About section text and trust badges
- Session timings and learning chips
- Transformation cards
- Product cards (name, variant, description, image path)
- Footer trust items

## Images & Assets

- Product and QR assets live in `public/images`.
- Product cards reference those images through `imageSrc` values in `lib/constants.ts`.
- App uses Next `Image` with `images.unoptimized: true` in `next.config.js`.

## Styling Notes

- Theme tokens and base colors are in:
	- `app/globals.css`
	- `tailwind.config.ts`
- Fonts are configured in `app/layout.tsx`:
	- `Cormorant Garamond` (display)
	- `Manrope` (body)

## Scripts

- `npm run dev` — start local development server
- `npm run build` — create production build
- `npm run start` — run production server
- `npm run lint` — run ESLint checks

## Troubleshooting

- If `npm run dev` fails initially, run `npm install` first.
- If images do not appear, verify the file names in `public/images` exactly match `imageSrc` values (case-sensitive).

## Notes

- Metadata title/description can be updated in `app/layout.tsx`.
- Default CTA WhatsApp link is currently a placeholder (`#whatsapp-link`) in `lib/constants.ts`.
