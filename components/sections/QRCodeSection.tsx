"use client";

import { motion } from "framer-motion";
import { MessageCircleMore, Smartphone } from "lucide-react";

import { PlaceholderQr } from "@/components/shared/placeholder-qr";
import { SectionShell } from "@/components/shared/section-shell";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";

const qrItems = [
  {
    icon: Smartphone,
    title: "Download Zoom",
    subtitle: "Play Store se download karo Zoom app",
    badge: "Available on Play Store and App Store",
    src: "/images/zoom.png",
    alt: "Zoom app QR code",
  },
  {
    icon: MessageCircleMore,
    title: "Join Free WhatsApp Group",
    subtitle: "Free guidance, queries, aur daily tips ke liye join karo",
    badge: "Free - No Spam - Exit Anytime",
    src: "/images/Whatsapp.png",
    alt: "WhatsApp community QR code",
  },
] as const;

export function QRCodeSection() {
  return (
    <SectionShell
      id="community"
      eyebrow="Join Community"
      title="Judiye Hamare Saath - Join the Community"
      description="Free guidance, real results, daily support."
    >
      <div className="grid gap-6 lg:grid-cols-2">
        {qrItems.map((item, index) => {
          const Icon = item.icon;

          return (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.7, delay: index * 0.08 }}
            >
              <Card className="animate-glow h-full">
                <CardContent className="flex h-full flex-col items-center p-8 text-center">
                  <div className="mb-5 rounded-full border border-[rgba(245,200,66,0.24)] bg-[rgba(245,200,66,0.12)] p-4 text-[#f5c842]">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="font-display text-3xl font-semibold text-white">
                    {item.title}
                  </h3>
                  <div className="my-6">
                    <PlaceholderQr alt={item.alt} label="QR Code Here" src={item.src} />
                  </div>
                  <p className="text-sm leading-7 text-zinc-400">{item.subtitle}</p>
                  <Badge variant="subtle" className="mt-5">
                    {item.badge}
                  </Badge>
                </CardContent>
              </Card>
            </motion.div>
          );
        })}
      </div>
    </SectionShell>
  );
}
