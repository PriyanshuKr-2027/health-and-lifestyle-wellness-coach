import { MotionReveal } from "@/components/shared/motion-reveal";
import { PlaceholderImage } from "@/components/shared/placeholder-image";
import { SectionShell } from "@/components/shared/section-shell";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { brand, products } from "@/lib/constants";

export function ProductsSection() {
  return (
    <SectionShell
      eyebrow="Products"
      title="Herbalife Products - Trusted Nutrition"
      description="FSSAI Approved - Scientifically Backed - Ghar pe Delivered"
    >
      <div className="-mx-5 overflow-x-auto px-5 pb-4 sm:mx-0 sm:px-0 hide-scrollbar">
        <div className="grid auto-cols-[85%] grid-flow-col gap-5 sm:auto-cols-[340px] lg:grid-cols-3 lg:grid-flow-row">
          {products.map((product, index) => (
            <MotionReveal key={product.name} delay={index * 0.06}>
              <Card className="h-full min-w-0">
                <CardContent className="flex h-full flex-col p-5">
                  <PlaceholderImage
                    alt={product.name}
                    label="Product Image"
                    src={product.imageSrc}
                    className="aspect-square w-full"
                  />
                  <div className="mt-5 flex flex-1 flex-col">
                    <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#f5c842]">
                      {product.variant}
                    </p>
                    <h3 className="mt-3 text-2xl font-semibold text-white">
                      {product.name}
                    </h3>
                    <p className="mt-4 text-sm leading-7 text-zinc-400">
                      {product.description}
                    </p>
                  </div>
                  <a href={brand.whatsappHref} className="mt-6 block">
                    <Button className="w-full">Enquire Now</Button>
                  </a>
                </CardContent>
              </Card>
            </MotionReveal>
          ))}
        </div>
      </div>
    </SectionShell>
  );
}
