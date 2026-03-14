import Image from "next/image";

import { cn } from "@/lib/utils";

type PlaceholderImageProps = {
  label: string;
  src?: string;
  alt: string;
  className?: string;
  fill?: boolean;
};

export function PlaceholderImage({
  label,
  src,
  alt,
  className,
  fill = true,
}: PlaceholderImageProps) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-[24px] border border-dashed border-white/15 bg-white/5",
        className
      )}
    >
      {src ? (
        <Image
          src={src}
          alt={alt}
          fill={fill}
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 33vw"
        />
      ) : (
        <div className="flex h-full min-h-[220px] items-center justify-center px-6 text-center text-sm italic text-zinc-500">
          {label}
        </div>
      )}
    </div>
  );
}
