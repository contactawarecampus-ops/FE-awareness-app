import { cn } from "@/lib/utils";

export function LogoMark({
  className,
  variant = "verdant",
}: {
  className?: string;
  variant?: "verdant" | "ink" | "white";
}) {
  const bg =
    variant === "verdant"
      ? "bg-verdant"
      : variant === "ink"
        ? "bg-ink"
        : "bg-white/15";
  const stroke = variant === "white" ? "#fff" : "#EAF3EF";

  return (
    <div
      className={cn(
        "grid size-8 place-items-center rounded-[9px] shadow-[0_4px_14px_rgba(27,107,87,0.28)]",
        bg,
        className,
      )}
    >
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
        <path
          d="M12 3.2 19.4 6v6.1c0 4.4-3.1 7.6-7.4 8.7-4.3-1.1-7.4-4.3-7.4-8.7V6L12 3.2Z"
          stroke={stroke}
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <path
          d="M8.9 12.2l2.2 2.2 4-4.6"
          stroke={stroke}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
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
    <span
      className={cn(
        "font-display text-[21px] leading-none tracking-[-0.01em]",
        light ? "text-white" : "text-ink",
        className,
      )}
    >
      KnowWise
    </span>
  );
}

export function BrandLockup({
  light = false,
  markVariant,
  className,
}: {
  light?: boolean;
  markVariant?: "verdant" | "ink" | "white";
  className?: string;
}) {
  return (
    <div className={cn("flex items-center gap-2.5", className)}>
      <LogoMark variant={markVariant ?? (light ? "white" : "verdant")} />
      <BrandWordmark light={light} />
    </div>
  );
}
