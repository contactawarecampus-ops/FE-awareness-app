import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

/** Light surfaces (public site, student). */
const LOGO_SRC = "/awarecampus-logo-v2.png";
/** College portal — transparent lockup (no black plate). */
const LOGO_COLLEGE_SRC = "/awarecampus-logo-college.png";

const LOGO_W = 900;
const LOGO_H = 206;
const LOGO_COLLEGE_W = 1000;
const LOGO_COLLEGE_H = 228;

const sizes = {
  sm: "h-9 sm:h-10",
  md: "h-11 sm:h-12",
  lg: "h-14 sm:h-16",
  xl: "h-16 sm:h-20",
} as const;

export type LogoSize = keyof typeof sizes;
/** @deprecated prefer theme="college" — kept as alias */
export type LogoTheme = "default" | "blackmode" | "college";

function resolveSrc(theme: LogoTheme) {
  if (theme === "college" || theme === "blackmode") return LOGO_COLLEGE_SRC;
  return LOGO_SRC;
}

function resolveDims(theme: LogoTheme) {
  if (theme === "college" || theme === "blackmode") {
    return { w: LOGO_COLLEGE_W, h: LOGO_COLLEGE_H };
  }
  return { w: LOGO_W, h: LOGO_H };
}

export function LogoMark({
  className,
  size = "md",
  theme = "default",
}: {
  className?: string;
  size?: LogoSize;
  theme?: LogoTheme;
  variant?: "verdant" | "ink" | "white";
}) {
  const { w, h } = resolveDims(theme);
  return (
    <Image
      src={resolveSrc(theme)}
      alt="AwareCampus"
      width={w}
      height={h}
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
  theme = "default",
  href = "/",
}: {
  light?: boolean;
  markVariant?: "verdant" | "ink" | "white";
  theme?: LogoTheme;
  className?: string;
  size?: LogoSize;
  href?: string | false;
}) {
  const { w, h } = resolveDims(theme);
  const mark = (
    <>
      <Image
        src={resolveSrc(theme)}
        alt="AwareCampus — Aware today, safer tomorrow"
        width={w}
        height={h}
        className={cn(
          "h-auto w-auto max-w-full object-contain object-left",
          sizes[size],
        )}
        priority
      />
      <span className="sr-only">AwareCampus</span>
    </>
  );

  if (href === false) {
    return <div className={cn("flex items-center", className)}>{mark}</div>;
  }

  return (
    <Link
      href={href}
      className={cn(
        "inline-flex max-w-full items-center rounded-sm outline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-verdant",
        className,
      )}
      aria-label="AwareCampus home"
    >
      {mark}
    </Link>
  );
}
