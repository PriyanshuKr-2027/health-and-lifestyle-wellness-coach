# Guruji Landing Page Implementation Plan

> **For agentic workers:** REQUIRED: Use superpowers:subagent-driven-development (if subagents available) or superpowers:executing-plans to implement this plan. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a premium dark single-page landing website for Guruji Lifestyle & Wellness Coach with a WhatsApp-first CTA, modular section components, shadcn/ui styling, and Framer Motion animation.

**Architecture:** Scaffold a fresh Next.js 14 App Router app, then build the landing page as a set of typed section components assembled by `app/page.tsx`. Shared styling tokens, reusable reveal wrappers, and centralized content constants will keep the UI consistent and make later replacement of links, images, and timings straightforward.

**Tech Stack:** Next.js 14, React, TypeScript, Tailwind CSS, shadcn/ui, Framer Motion, Lucide React, next/font, next/image

---

## Chunk 1: Project Scaffold and Base Styling

### Task 1: Scaffold the Next.js app

**Files:**
- Create: `app/*`
- Create: `public/*`
- Create: `package.json`
- Create: `tsconfig.json`
- Create: `next.config.*`
- Create: `tailwind.config.*`
- Create: `postcss.config.*`

- [ ] **Step 1: Scaffold the app**

Run: `npx create-next-app@latest . --typescript --tailwind --eslint --app --use-npm --import-alias "@/*"`

- [ ] **Step 2: Verify the scaffold exists**

Run: `Get-ChildItem`
Expected: `app`, `package.json`, and Tailwind-related files are present

- [ ] **Step 3: Commit scaffold state if git exists**

```bash
git add .
git commit -m "chore: scaffold next app"
```

### Task 2: Install UI and animation dependencies

**Files:**
- Modify: `package.json`
- Modify: `package-lock.json`

- [ ] **Step 1: Install core dependencies**

Run: `npm install framer-motion lucide-react class-variance-authority clsx tailwind-merge`

- [ ] **Step 2: Initialize shadcn**

Run: `npx shadcn@latest init -d`

- [ ] **Step 3: Add required shadcn components**

Run: `npx shadcn@latest add button card badge separator`

- [ ] **Step 4: Verify dependency installation**

Run: `npm ls framer-motion lucide-react`
Expected: both packages resolve without errors

### Task 3: Define the design system foundation

**Files:**
- Modify: `app/globals.css`
- Modify: `app/layout.tsx`
- Create: `lib/constants.ts`
- Modify: `lib/utils.ts`

- [ ] **Step 1: Add global theme tokens**

Implement CSS variables and utility styles for:
- background layers
- amber accents
- glass surfaces
- gold glow hover treatment
- subtle grid/noise effects

- [ ] **Step 2: Add font pairing in layout**

Use `next/font` with one distinctive display font and one refined sans font suited to modern premium fitness branding.

- [ ] **Step 3: Add centralized content constants**

Create typed constants for:
- brand copy
- CTA labels and placeholder hrefs
- trust badges
- session chips
- transformation items
- product items

- [ ] **Step 4: Verify typecheck/build readiness**

Run: `npm run lint`
Expected: no lint errors from the base setup

## Chunk 2: Shared UI Primitives and Motion Helpers

### Task 4: Add reusable section and placeholder primitives

**Files:**
- Create: `components/shared/section-shell.tsx`
- Create: `components/shared/motion-reveal.tsx`
- Create: `components/shared/placeholder-image.tsx`
- Create: `components/shared/placeholder-qr.tsx`

- [ ] **Step 1: Build `motion-reveal.tsx`**

Create a typed client component wrapping Framer Motion fade-up-on-scroll behavior with `viewport={{ once: true }}`.

- [ ] **Step 2: Build `section-shell.tsx`**

Create a reusable layout wrapper for section spacing, max-width, titles, and subtitles.

- [ ] **Step 3: Build placeholder primitives**

Create:
- image placeholder block with italic label
- QR placeholder block sized to `180x180`

- [ ] **Step 4: Verify shared components compile**

Run: `npm run lint`
Expected: no import or type issues

## Chunk 3: Hero, About, and Zoom Section

### Task 5: Build the hero section

**Files:**
- Create: `components/sections/HeroSection.tsx`
- Modify: `lib/constants.ts`

- [ ] **Step 1: Implement hero layout**

Include:
- animated background treatment
- brand headline
- staggered word reveal
- trust subtext line
- floating badge
- `Talk to Guruji` primary CTA
- subtle scroll prompt

- [ ] **Step 2: Add hover and shimmer behavior**

Use restrained motion and premium amber highlight styles.

- [ ] **Step 3: Verify hero integration**

Temporarily render the hero in `app/page.tsx` and run:
`npm run lint`

### Task 6: Build the about section

**Files:**
- Create: `components/sections/AboutSection.tsx`

- [ ] **Step 1: Implement two-column layout**

Left: circular coach photo placeholder
Right: tagline, short copy, and trust cards

- [ ] **Step 2: Style trust badges with glassmorphism**

Use `Card`/`Badge` components with amber icon accents.

- [ ] **Step 3: Verify responsive behavior**

Run: `npm run lint`

### Task 7: Build the Zoom sessions section

**Files:**
- Create: `components/sections/ZoomSessionsSection.tsx`

- [ ] **Step 1: Implement session cards**

Render morning and evening cards side by side on desktop and stacked on mobile.

- [ ] **Step 2: Add learning chips and centered QR placeholder**

Use typed chip data from `lib/constants.ts`.

- [ ] **Step 3: Verify section compiles**

Run: `npm run lint`

## Chunk 4: Transformations, Products, and Community Join

### Task 8: Build the transformations section

**Files:**
- Create: `components/sections/TransformationsSection.tsx`

- [ ] **Step 1: Implement responsive card grid**

Use transformation data from `lib/constants.ts`.

- [ ] **Step 2: Add before/after placeholder and result chip**

Keep placeholders elegant and easy to replace with real images later.

- [ ] **Step 3: Verify layout**

Run: `npm run lint`

### Task 9: Build the products section

**Files:**
- Create: `components/sections/ProductsSection.tsx`

- [ ] **Step 1: Implement mobile horizontal scroll and desktop grid**

Render all six products from centralized constants.

- [ ] **Step 2: Add non-functional `Enquire Now` button**

Use shadcn `Button` styling with premium amber treatment.

- [ ] **Step 3: Verify section compiles**

Run: `npm run lint`

### Task 10: Build the QR/community section

**Files:**
- Create: `components/sections/QRCodeSection.tsx`

- [ ] **Step 1: Implement two glass cards**

One for Zoom app download and one for WhatsApp group join.

- [ ] **Step 2: Add subtle infinite glow pulse**

Use slow, non-distracting animation for card emphasis.

- [ ] **Step 3: Verify responsive stacking**

Run: `npm run lint`

## Chunk 5: Footer Assembly and Final Page Composition

### Task 11: Build the footer

**Files:**
- Create: `components/sections/Footer.tsx`

- [ ] **Step 1: Implement brand/footer layout**

Include trust items, divider, copyright, and disclaimer.

- [ ] **Step 2: Verify visual consistency**

Run: `npm run lint`

### Task 12: Assemble the single-page landing route

**Files:**
- Modify: `app/page.tsx`

- [ ] **Step 1: Compose all sections in the required order**

Render:
- hero
- about
- zoom sessions
- transformations
- products
- QR/community
- footer

- [ ] **Step 2: Verify route compiles**

Run: `npm run lint`

## Chunk 6: Final Polish and Verification

### Task 13: Refine responsive behavior and interaction details

**Files:**
- Modify: `app/page.tsx`
- Modify: `components/sections/*.tsx`
- Modify: `app/globals.css`

- [ ] **Step 1: Check mobile spacing and stacking**

Adjust text wrapping, card spacing, and overflow for smaller screens.

- [ ] **Step 2: Refine hover/focus states**

Ensure CTA, cards, and chips feel premium and accessible.

- [ ] **Step 3: Verify lint/build**

Run: `npm run lint`
Run: `npm run build`
Expected: both succeed

- [ ] **Step 4: If git exists, commit final work**

```bash
git add .
git commit -m "feat: build guruji landing page"
```
