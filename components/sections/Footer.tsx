import { Separator } from "@/components/ui/separator";
import { brand, footerTrustItems } from "@/lib/constants";

export function Footer() {
  return (
    <footer className="px-5 pb-10 pt-6 sm:px-8 lg:px-10">
      <div className="mx-auto max-w-7xl rounded-[32px] border border-[rgba(212,175,55,0.14)] bg-white/[0.03] px-6 py-10 sm:px-8">
        <div className="text-center">
          <p className="font-display text-3xl font-semibold text-white sm:text-4xl">
            {brand.name}
          </p>
          <p className="mt-3 text-lg italic text-zinc-300">{brand.tagline}</p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 text-sm text-zinc-400 sm:flex-row sm:flex-wrap">
            {footerTrustItems.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
        </div>
        <Separator className="my-8" />
        <div className="space-y-3 text-center text-sm text-zinc-500">
          <p>© 2025 Guruji Lifestyle & Wellness Coach. All rights reserved.</p>
          <p>
            Herbalife products are not intended to diagnose, treat, cure, or prevent
            any disease.
          </p>
        </div>
      </div>
    </footer>
  );
}
