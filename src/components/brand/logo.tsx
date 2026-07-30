import Image from "next/image";
import { cn } from "@/lib/utils";

const LOGO_SRC = "/awarecampus-logo.png";
/** Intrinsic pixels after transparent crop */
const LOGO_W = 1267;
const LOGO_H = 301;

const sizes = {
  sm: "h-9 sm:h-10", // ~36–40px — compact / footer
  md: "h-11 sm:h-12", // ~44–48px — default nav
  lg: "h-14 sm:h-16", // ~56–64px — auth / hero emphasis
  xl: "h-16 sm:h-20", // ~64–80px — large brand moments
} as const;

export type LogoSize = keyof typeof sizes;

export function LogoMark({
  className,
  size = "md",
}: {
  className?: string;
  size?: LogoSize;
  /** Kept for call-site compatibility */
  variant?: "verdant" | "ink" | "white";
}) {
  return (
    <Image
      src={LOGO_SRC}
      alt="AwareCampus"
      width={LOGO_W}
      height={LOGO_H}
      className={cn("w-auto object-contain object-left", sizes[size], className)}
      priority
    />
  );
}

export function BrandWordmark({
  className,
  light = false,
}: {
  className?: string;
  light?: boolean;
}) {
  return (
    <span className={cn("sr-only", light ? "text-white" : "text-ink", className)}>
      AwareCampus
    </span>
  );
}

export function BrandLockup({
  className,
  size = "md",
  markVariant: _markVariant,
  light: _light = false,
}: {
  light?: boolean;
  markVariant?: "verdant" | "ink" | "white";
  className?: string;
  size?: LogoSize;
}) {
  return (
    <div className={cn("flex items-center", className)}>
      <Image
        src={LOGO_SRC}
        alt="AwareCampus — Aware today, safer tomorrow"
        width={LOGO_W}
        height={LOGO_H}
        className={cn("w-auto max-w-[min(100%,340px)] object-contain object-left sm:max-w-[380px]", sizes[size])}
        priority
      />
      <span className="sr-only">AwareCampus</span>
    </div>
  );
}
