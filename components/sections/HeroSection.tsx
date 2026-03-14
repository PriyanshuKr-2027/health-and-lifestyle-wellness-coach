"use client";

import { motion } from "framer-motion";
import { ArrowDown, MessageCircle } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { brand } from "@/lib/constants";

const headlineWords = brand.name.split(" ");

export function HeroSection() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden px-5 pb-16 pt-28 sm:px-8 lg:px-10">
      <div aria-hidden="true" className="section-grid absolute inset-0 opacity-40" />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-[520px] bg-hero-radial opacity-90"
      />
      <div
        aria-hidden="true"
        className="absolute right-[10%] top-32 h-36 w-36 rounded-full bg-[#f5c842]/10 blur-3xl"
      />
      <div className="relative mx-auto grid w-full max-w-7xl gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <div className="max-w-3xl">
          <Badge className="mb-6 animate-shimmer border-[rgba(245,200,66,0.35)] bg-[rgba(245,200,66,0.12)] px-4 py-1.5 text-[11px] tracking-[0.32em] text-[#f5c842]">
            {brand.heroBadge}
          </Badge>
          <h1 className="text-balance font-display text-5xl font-semibold leading-[0.95] text-white sm:text-6xl lg:text-8xl">
            {headlineWords.map((word, index) => (
              <motion.span
                key={word}
                className="mr-3 inline-block"
                initial={{ opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.6,
                  delay: 0.1 * index,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                {word}
              </motion.span>
            ))}
          </h1>
          <motion.p
            className="mt-6 max-w-2xl font-display text-2xl italic text-zinc-100 sm:text-3xl"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.45 }}
          >
            {brand.tagline}
          </motion.p>
          <motion.p
            className="mt-5 max-w-xl text-sm font-medium tracking-[0.22em] text-zinc-400 sm:text-base"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.55 }}
          >
            {brand.credibility}
          </motion.p>
          <motion.div
            className="mt-10 flex flex-col gap-4 sm:flex-row"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.65 }}
          >
            <a href={brand.whatsappHref}>
              <Button size="lg" className="w-full sm:w-auto">
                <MessageCircle className="mr-2 h-4 w-4" />
                Talk to Guruji
              </Button>
            </a>
            <a href="#sessions">
              <Button variant="outline" size="lg" className="w-full sm:w-auto">
                Explore Free Sessions
              </Button>
            </a>
          </motion.div>
        </div>
        <motion.div
          className="glass-card ambient-ring relative mx-auto flex w-full max-w-xl flex-col gap-6 rounded-[32px] p-8"
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-[0.32em] text-[#f5c842]">
              Daily Wellness
            </span>
            <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-zinc-300">
              Premium Free Guidance
            </span>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              "Daily routine reset",
              "Weight management support",
              "Hydration and meal planning",
              "Simple product guidance",
            ].map((item) => (
              <div
                key={item}
                className="rounded-[24px] border border-white/10 bg-black/20 p-5 text-sm text-zinc-300"
              >
                {item}
              </div>
            ))}
          </div>
          <p className="text-sm leading-7 text-zinc-400">
            Aaj discipline shuru karo, kal results dikhenge. Join the free guidance
            flow and move with daily structure, nutrition support, and community energy.
          </p>
        </motion.div>
      </div>
      <motion.a
        href="#about"
        className="absolute bottom-8 left-1/2 flex -translate-x-1/2 items-center gap-2 text-sm text-zinc-400 hover:text-white"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2.6, repeat: Number.POSITIVE_INFINITY }}
      >
        {brand.scrollHint}
        <ArrowDown className="h-4 w-4" />
      </motion.a>
    </section>
  );
}
