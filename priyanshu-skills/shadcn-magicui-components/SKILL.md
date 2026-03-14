---
name: shadcn-magicui-components
description: "Build production-grade animated UI components, pages, and sections using shadcn/ui and Magic UI. Use this skill whenever the user asks to build frontend components, animated UI, landing pages, dashboards, hero sections, cards, buttons, or any React/Next.js UI. Trigger when they mention shadcn, Magic UI, Framer Motion, animations, glassmorphism, gradients, particles, text effects, or want UI to look polished. Also trigger for React Native mobile UI. Always use this skill when building any non-trivial UI."
---

# shadcn/ui + Magic UI + Aceternity UI Component Skill

Build beautiful, animated, production-grade UI using **shadcn/ui** for structure, **Magic UI** for effects, and **Aceternity UI** for dramatic hero/3D effects — across React, Next.js, and React Native.

---

## Step 1: Detect Output Target

| Context clues | Output target |
|---|---|
| "Next.js", "production", "app router", "pages" | **Next.js** — `"use client"` where needed, `next/font`, dynamic imports for heavy animations |
| "React", "component", "Vite", "CRA" | **React (.jsx/.tsx)** — standard imports |
| "React Native", "mobile", "Expo", "NativeWind" | **React Native** — RN components, no DOM APIs |
| "HTML", "vanilla", "no framework" | **HTML** — CDN imports for Tailwind + Alpine.js |

If unclear, ask: *"Is this for Next.js, plain React, or React Native?"*

---

## Step 2: Project Setup (if needed)

### New project
```bash
npx shadcn@latest create
```

### Existing project
```bash
npx shadcn@latest init
```
Generates `components.json` — choose style (default, new-york, vega, nova, maia, lyra, mira), base color, and path aliases.

### The `cn()` utility — always use for class merging
```typescript
import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
```

---

## Step 3: Choose the Right Animation Library

| Need | Library |
|------|---------|
| Base UI structure | **shadcn/ui** |
| Tickers, marquees, text effects, particles | **Magic UI** |
| Dramatic hero effects, spotlight, 3D cards, beams | **Aceternity UI** |
| Loaders, feedback, empty states (plays/loops) | **Lottie** |
| Buttons, toggles, progress (reacts to input/state) | **Rive** |
| Custom scroll/entrance/spring animations | **Framer Motion** |

---

## Step 4: shadcn/ui Base Components

Always scaffold structure with shadcn primitives first, then layer animations on top.

```bash
npx shadcn@latest add [component-name]
```

**Layout:** `card`, `separator`, `sheet`, `dialog`, `drawer`, `collapsible`, `tabs`
**Forms:** `button`, `input`, `label`, `textarea`, `checkbox`, `radio-group`, `select`, `switch`, `slider`, `form`
**Display:** `badge`, `avatar`, `progress`, `skeleton`, `table`, `carousel`, `chart`
**Navigation:** `tabs`, `navigation-menu`, `breadcrumb`, `pagination`, `sidebar`
**Feedback:** `alert`, `sonner`, `tooltip`, `popover`, `alert-dialog`

Import from `@/components/ui/...`

**Component variants pattern (cva):**
```typescript
import { cva } from "class-variance-authority"
const buttonVariants = cva("inline-flex items-center justify-center rounded-md", {
  variants: {
    variant: {
      default: "bg-primary text-primary-foreground",
      outline: "border border-input",
    },
    size: { default: "h-10 px-4 py-2", sm: "h-9 rounded-md px-3" },
  },
  defaultVariants: { variant: "default", size: "default" },
})
```

---

## Step 5: Magic UI Animations

```bash
npx shadcn@latest add "https://magicui.design/r/[component-name]"
```

### 🔤 Animated Text Effects
```tsx
import { TypingAnimation } from "@/components/magicui/typing-animation"
import { BlurIn } from "@/components/magicui/blur-in"
import { GradientText } from "@/components/magicui/gradient-text"
import { WordPullUp } from "@/components/magicui/word-pull-up"
import { FlipText } from "@/components/magicui/flip-text"
import { ShinyText } from "@/components/magicui/shiny-text"
import { NumberTicker } from "@/components/magicui/number-ticker"
```
```bash
npx shadcn@latest add "https://magicui.design/r/typing-animation"
npx shadcn@latest add "https://magicui.design/r/word-pull-up"
npx shadcn@latest add "https://magicui.design/r/number-ticker"
npx shadcn@latest add "https://magicui.design/r/shiny-text"
npx shadcn@latest add "https://magicui.design/r/flip-text"
```

### 🌌 Background Effects
```tsx
import { Particles } from "@/components/magicui/particles"
import { AuroraBackground } from "@/components/magicui/aurora-background"
import { DotPattern } from "@/components/magicui/dot-pattern"
import { GridPattern } from "@/components/magicui/grid-pattern"
import { AnimatedBeam } from "@/components/magicui/animated-beam"
import { RetroGrid } from "@/components/magicui/retro-grid"
import { ShootingStars } from "@/components/magicui/shooting-stars"
import { Meteors } from "@/components/magicui/meteors"
```
```bash
npx shadcn@latest add "https://magicui.design/r/particles"
npx shadcn@latest add "https://magicui.design/r/aurora-background"
npx shadcn@latest add "https://magicui.design/r/animated-beam"
npx shadcn@latest add "https://magicui.design/r/retro-grid"
npx shadcn@latest add "https://magicui.design/r/dot-pattern"
```

### 🃏 Card & UI Components
```tsx
import { MagicCard } from "@/components/magicui/magic-card"
import { BentoGrid, BentoCard } from "@/components/magicui/bento-grid"
import { Marquee } from "@/components/magicui/marquee"
import { AnimatedList } from "@/components/magicui/animated-list"
import { OrbitingCircles } from "@/components/magicui/orbiting-circles"
```
```bash
npx shadcn@latest add "https://magicui.design/r/magic-card"
npx shadcn@latest add "https://magicui.design/r/bento-grid"
npx shadcn@latest add "https://magicui.design/r/marquee"
npx shadcn@latest add "https://magicui.design/r/animated-list"
npx shadcn@latest add "https://magicui.design/r/orbiting-circles"
```

### 🔘 Buttons & Interactions
```tsx
import { ShimmerButton } from "@/components/magicui/shimmer-button"
import { RippleButton } from "@/components/magicui/ripple-button"
import { InteractiveHoverButton } from "@/components/magicui/interactive-hover-button"
import { RainbowButton } from "@/components/magicui/rainbow-button"
```
```bash
npx shadcn@latest add "https://magicui.design/r/shimmer-button"
npx shadcn@latest add "https://magicui.design/r/rainbow-button"
npx shadcn@latest add "https://magicui.design/r/ripple-button"
npx shadcn@latest add "https://magicui.design/r/interactive-hover-button"
```

---

## Step 6: Aceternity UI (Dramatic / 3D / Hero Effects)

Use Aceternity for hero sections, 3D cards, spotlight, cinematic backgrounds. Copy components from `https://ui.aceternity.com/components` into `components/ui/[name].tsx`.

```bash
npm install framer-motion clsx tailwind-merge
```

```tsx
// 3D card tilt
import { CardBody, CardContainer, CardItem } from "@/components/ui/3d-card"

// Spotlight / directional beam
import { Spotlight } from "@/components/ui/spotlight"

// Infinite moving cards (testimonials)
import { InfiniteMovingCards } from "@/components/ui/infinite-moving-cards"

// Wavy animated background
import { WavyBackground } from "@/components/ui/wavy-background"

// Word-by-word text generation
import { TextGenerateEffect } from "@/components/ui/text-generate-effect"

// Background beams (hero)
import { BackgroundBeams } from "@/components/ui/background-beams"

// Sparkles particle field
import { SparklesCore } from "@/components/ui/sparkles"

// Lamp hero effect
import { LampContainer } from "@/components/ui/lamp"

// Scroll tracing beam (sidebar indicator)
import { TracingBeam } from "@/components/ui/tracing-beam"
```

**Next.js — dynamically import all heavy Aceternity components:**
```tsx
const SparklesCore = dynamic(() => import("@/components/ui/sparkles"), { ssr: false })
const WavyBackground = dynamic(() => import("@/components/ui/wavy-background"), { ssr: false })
const BackgroundBeams = dynamic(() => import("@/components/ui/background-beams"), { ssr: false })
```

---

## Step 7: Framer Motion Patterns

```tsx
import { motion, useInView, useAnimation } from "framer-motion"

// Stagger children reveal
const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.1 } }
}
const item = { hidden: { y: 20, opacity: 0 }, show: { y: 0, opacity: 1 } }

// Scroll-triggered
const ref = useRef(null)
const isInView = useInView(ref, { once: true })

// Spring physics
transition={{ type: "spring", stiffness: 300, damping: 20 }}

// Layout / shared element transition
<motion.div layout layoutId="shared-element" />
```

---

## Step 8: Design Patterns by Use Case

### Landing Page Hero
```
Background: AuroraBackground / Particles / SparklesCore / WavyBackground / BackgroundBeams
Headline: TextGenerateEffect (Aceternity) or WordPullUp (Magic) + GradientText
Spotlight: Spotlight (Aceternity)
CTA: ShimmerButton or RainbowButton
Stats: NumberTicker
```

### Dashboard / Analytics
```
Layout: BentoGrid
Cards: MagicCard wrapping shadcn Card
Numbers: NumberTicker for KPIs
Charts: shadcn charts (Recharts)
Tables: shadcn Table + Skeleton
Navigation: shadcn Tabs or Sidebar
```

### Feature Section
```
Icons/connections: OrbitingCircles or AnimatedBeam
Cards: BentoCard or 3D Card (Aceternity)
Text: ShinyText labels, FlipText headings
Background: DotPattern or GridPattern
```

### Pricing Cards
```
Cards: MagicCard or 3D Card (Aceternity)
Popular badge: ShinyText or animated Badge
CTA: InteractiveHoverButton
Border: Animated gradient border (Tailwind p-[1px] trick)
```

### Testimonials / Social Proof
```
Layout: Marquee (Magic UI) or InfiniteMovingCards (Aceternity)
Cards: glassmorphism style
```

### Auth / Forms
```tsx
<Card className="w-[400px]">
  <Tabs defaultValue="login">
    <TabsList className="grid w-full grid-cols-2">
      <TabsTrigger value="login">Login</TabsTrigger>
      <TabsTrigger value="register">Register</TabsTrigger>
    </TabsList>
    <TabsContent value="login">
      <CardHeader><CardTitle>Login</CardTitle></CardHeader>
      <CardContent className="space-y-4">
        <div><Label htmlFor="email">Email</Label><Input id="email" type="email" /></div>
        <div><Label htmlFor="password">Password</Label><Input id="password" type="password" /></div>
        <Button className="w-full">Sign in</Button>
      </CardContent>
    </TabsContent>
  </Tabs>
</Card>
```

---

## Step 9: Tailwind Utility Patterns

```css
/* Glassmorphism */
backdrop-blur-md bg-white/10 border border-white/20 rounded-2xl shadow-xl

/* Dark glassmorphism */
bg-zinc-900/60 backdrop-blur-xl border border-zinc-800

/* Gradient text */
bg-gradient-to-r from-purple-400 to-pink-600 bg-clip-text text-transparent

/* Glow */
shadow-[0_0_30px_rgba(139,92,246,0.3)]

/* Animated gradient border */
bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 p-[1px] rounded-xl

/* Soft glow on hover */
hover:shadow-[0_0_20px_rgba(168,85,247,0.4)] transition-shadow
```

**Theme CSS variables (globals.css):**
```css
:root {
  --background: 0 0% 100%;
  --foreground: 222.2 84% 4.9%;
  --primary: 221.2 83.2% 53.3%;
  --primary-foreground: 210 40% 98%;
}
.dark {
  --background: 222.2 84% 4.9%;
  --foreground: 210 40% 98%;
}
```
Customize at: `https://ui.shadcn.com/themes`

---

## Step 10: Typography

| Project Type | Heading | Body |
|---|---|---|
| Modern SaaS | Plus Jakarta Sans | Inter |
| Corporate | Source Sans 3 | Source Serif 4 |
| Editorial | Playfair Display | Lora |
| Dev Tools | Geist | Inter |

**Next.js — always `next/font`, never `<link>` Google Fonts:**
```tsx
import { Plus_Jakarta_Sans } from "next/font/google"
const font = Plus_Jakarta_Sans({ subsets: ["latin"], display: "swap" })
```

---

## Step 11: React Native Output Rules

- `View`, `Text`, `Image` instead of div/p/img
- `react-native-reanimated` + `moti` instead of Framer Motion
- `NativeWind` for Tailwind classes
- Magic UI alternatives:
  - Shimmer → `react-native-shimmer-placeholder`
  - Particles → skip or minimal CSS
  - Animated text → `moti` with sequence animations

---

## Quality Checklist

Before delivering:
- [ ] `"use client"` on every component with hooks/animations (Next.js)
- [ ] Heavy Aceternity/particle components use `dynamic(..., { ssr: false })`
- [ ] `prefers-reduced-motion` respected
- [ ] Animations paused off-screen (`useInView`)
- [ ] Particle/element count reduced on mobile
- [ ] Dark mode: `dark:` variants included
- [ ] Responsive: `sm:` `md:` `lg:` breakpoints, mobile-first
- [ ] No layout shift (use `transform`, not `top/left`)
- [ ] `aria-hidden="true"` on all decorative animations
- [ ] `cn()` used for conditional classes
- [ ] All install commands included for Magic UI + Aceternity components used
