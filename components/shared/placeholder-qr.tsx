import Image from "next/image";

import { cn } from "@/lib/utils";

type PlaceholderQrProps = {
  label: string;
  src?: string;
  alt?: string;
  className?: string;
};

export function PlaceholderQr({
  label,
  src,
  alt = "QR code",
  className,
}: PlaceholderQrProps) {
  return (
    <div
      className={cn(
        "relative flex h-[180px] w-[180px] items-center justify-center overflow-hidden rounded-[24px] border border-dashed border-white/20 bg-white/5 px-4 text-center text-sm italic text-zinc-500",
        className
      )}
    >
      {src ? (
        <Image
          src={src}
          alt={alt}
          fill
          className="object-cover"
          sizes="180px"
        />
      ) : (
        label
      )}
    </div>
  );
}
