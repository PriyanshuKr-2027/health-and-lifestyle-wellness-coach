import { MotionReveal } from "@/components/shared/motion-reveal";
import { PlaceholderImage } from "@/components/shared/placeholder-image";
import { SectionShell } from "@/components/shared/section-shell";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { transformations } from "@/lib/constants";

export function TransformationsSection() {
  return (
    <SectionShell
      eyebrow="Transformations"
      title="Unki Kahani — Real Results, Real Log"
      description="Herbalife + Free Coaching se real transformations."
    >
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        {transformations.map((story, index) => (
          <MotionReveal key={story.name} delay={index * 0.08}>
            <Card className="h-full">
              <CardContent className="p-5">
                <PlaceholderImage
                  alt={`${story.name} transformation placeholder`}
                  label="Before | After"
                  className="aspect-[4/3] w-full"
                />
                <div className="mt-5 flex items-start justify-between gap-4">
                  <div>
                    <p className="text-lg font-semibold text-white">{story.name}</p>
                    <p className="mt-3 text-sm leading-7 text-zinc-400">
                      &ldquo;{story.quote}&rdquo;
                    </p>
                  </div>
                </div>
                <Badge className="mt-5">{story.result}</Badge>
              </CardContent>
            </Card>
          </MotionReveal>
        ))}
      </div>
    </SectionShell>
  );
}
