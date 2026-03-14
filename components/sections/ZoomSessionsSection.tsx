import { MoonStar, Sunrise } from "lucide-react";

import { MotionReveal } from "@/components/shared/motion-reveal";
import { PlaceholderQr } from "@/components/shared/placeholder-qr";
import { SectionShell } from "@/components/shared/section-shell";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { learnChips, sessionCards } from "@/lib/constants";

const iconMap = {
  Sunrise,
  MoonStar,
} as const;

export function ZoomSessionsSection() {
  return (
    <SectionShell
      id="sessions"
      eyebrow="Free Zoom"
      title="Roz Milte Hain - Free Zoom Sessions"
      description="Sabke liye free - koi charge nahi, sirf commitment chahiye."
    >
      <div className="grid gap-6 lg:grid-cols-2">
        {sessionCards.map((session, index) => {
          const Icon = iconMap[session.icon];

          return (
            <MotionReveal key={session.title} delay={index * 0.08}>
              <Card className="h-full">
                <CardHeader className="space-y-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[rgba(245,200,66,0.24)] bg-[rgba(245,200,66,0.12)] text-[#f5c842]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <CardTitle>{session.title}</CardTitle>
                    <p className="mt-3 text-3xl font-semibold tracking-tight text-white">
                      {session.time}
                    </p>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm leading-7 text-zinc-400">
                    Daily live guidance, routine reset, and practical accountability so
                    you can stay on track with health goals.
                  </p>
                </CardContent>
              </Card>
            </MotionReveal>
          );
        })}
      </div>

      <MotionReveal delay={0.12}>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          {learnChips.map((chip) => (
            <Badge key={chip} variant="subtle" className="px-4 py-2 text-[11px]">
              {chip}
            </Badge>
          ))}
        </div>
      </MotionReveal>

      <MotionReveal delay={0.18}>
        <div className="mx-auto mt-12 flex max-w-sm flex-col items-center text-center">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.32em] text-[#f5c842]">
            Scan to Join Zoom Session
          </p>
          <PlaceholderQr
            alt="Zoom session QR code"
            label="QR Code Here"
            src="/images/zoom.png"
          />
          <p className="mt-4 text-sm text-zinc-500">
            Zoom app download karo ya seedha join karo
          </p>
        </div>
      </MotionReveal>
    </SectionShell>
  );
}
