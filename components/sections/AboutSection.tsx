import { CheckCircle2, Dumbbell, Leaf } from "lucide-react";

import { MotionReveal } from "@/components/shared/motion-reveal";
import { PlaceholderImage } from "@/components/shared/placeholder-image";
import { SectionShell } from "@/components/shared/section-shell";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { aboutCopy, trustBadges } from "@/lib/constants";

const iconMap = {
  CheckCircle2,
  Leaf,
  Dumbbell,
} as const;

export function AboutSection() {
  return (
    <SectionShell
      id="about"
      eyebrow="Credibility"
      title="Guidance jo real ho, simple ho, aur roz follow ki ja sake."
      description="Warm coaching, practical nutrition advice, aur trustworthy product guidance in one clear flow."
    >
      <MotionReveal>
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div className="mx-auto flex w-full max-w-sm items-center justify-center">
            <div className="glass-card ambient-ring flex h-[320px] w-[320px] items-center justify-center rounded-full p-5">
              <PlaceholderImage
                alt="Coach placeholder"
                label="Add Your Photo Here"
                className="h-full w-full rounded-full"
              />
            </div>
          </div>
          <div>
            <Badge className="mb-4">About Guruji</Badge>
            <h3 className="font-display text-4xl font-semibold text-white sm:text-5xl">
              {aboutCopy.title}
            </h3>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-zinc-400">
              {aboutCopy.description}
            </p>
            <div className="mt-8 grid gap-4 md:grid-cols-3">
              {trustBadges.map((item, index) => {
                const Icon = iconMap[item.icon];

                return (
                  <MotionReveal key={item.label} delay={index * 0.08}>
                    <Card className="h-full">
                      <CardContent className="flex h-full flex-col items-start gap-4 p-6">
                        <div className="rounded-full border border-[rgba(245,200,66,0.24)] bg-[rgba(245,200,66,0.12)] p-3 text-[#f5c842]">
                          <Icon className="h-5 w-5" />
                        </div>
                        <p className="text-base font-semibold text-white">{item.label}</p>
                      </CardContent>
                    </Card>
                  </MotionReveal>
                );
              })}
            </div>
          </div>
        </div>
      </MotionReveal>
    </SectionShell>
  );
}
