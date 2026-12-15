import Image from "next/image";

import { cn } from "@/lib/utils";

interface LogoProps {
  /** A file in public/explore/logos. Without one, the name's first letter stands in. */
  file?: string | null;
  name: string;
  /** Side in pixels. */
  size?: number;
  className?: string;
}

/**
 * An organisation's or product's own mark, unchanged, on a white plate so its
 * colours are right in both themes. Decorative: the name is always beside it.
 */
export function Logo({ file, name, size = 28, className }: LogoProps) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "inline-flex shrink-0 items-center justify-center overflow-hidden rounded-[22%] border border-border bg-white align-middle font-sans font-semibold text-[#1d2719]",
        className,
      )}
      style={{ width: size, height: size, fontSize: size * 0.45 }}
    >
      {file ? (
        <Image
          src={`/explore/logos/${file}`}
          alt=""
          width={size}
          height={size}
          // Small local files: SVGs, or WebP already at display size.
          unoptimized
          className="size-[74%] object-contain"
        />
      ) : (
        name[0]?.toUpperCase()
      )}
    </span>
  );
}
