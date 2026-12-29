import Image from "next/image"
import { cn } from "@/lib/utils"
// Imported, not referenced by URL, so a new file gets a new address and
// browsers never show a cached old logo.
import logoMark from "@/public/logo-mark.png"
import logoSquare from "@/public/logo-square.png"

type LogoProps = {
  className?: string
  priority?: boolean
  /**
   * Fill the parent box edge-to-edge (parent must be `relative` with explicit width & height).
   */
  fill?: boolean
}

/** Figures without the name, for small sizes: sidebar and login header. */
export function DrivisLogoMark({ className, priority, fill }: LogoProps) {
  if (fill) {
    return (
      <Image
        src={logoMark}
        alt="Drivis"
        fill
        sizes="128px"
        className={cn("object-contain", className)}
        priority={priority}
      />
    )
  }

  return (
    <Image
      src={logoMark}
      alt="Drivis"
      width={128}
      height={128}
      className={cn("object-contain", className)}
      priority={priority}
    />
  )
}

/** Figures with the DRIVIS name, for large placements. */
export function DrivisLogoSquare({ className, priority, fill }: LogoProps) {
  if (fill) {
    return (
      <Image
        src={logoSquare}
        alt="Drivis"
        fill
        sizes="(max-width: 1024px) 120px, 256px"
        className={cn("object-contain", className)}
        priority={priority}
      />
    )
  }

  return (
    <Image
      src={logoSquare}
      alt="Drivis"
      width={256}
      height={256}
      className={cn("object-contain", className)}
      priority={priority}
    />
  )
}

/**
 * The figures on a white circle, so they read on light and dark backgrounds.
 * Set the size with `className`. The inset keeps their tips inside the circle.
 */
export function DrivisLogoBadge({
  className,
  priority,
}: Pick<LogoProps, "className" | "priority">) {
  return (
    <span
      className={cn(
        "relative block size-9 shrink-0 overflow-hidden rounded-full bg-white ring-1 ring-black/10",
        className
      )}
    >
      <span className="absolute inset-[11%]">
        <DrivisLogoMark fill priority={priority} />
      </span>
    </span>
  )
}
