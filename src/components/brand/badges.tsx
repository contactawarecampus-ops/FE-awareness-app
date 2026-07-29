import { AlertCircle, Check } from "lucide-react";
import { cn } from "@/lib/utils";
import type { ReviewState } from "@/lib/data";

export function ReviewStateBadge({
  state,
  className,
}: {
  state: ReviewState;
  className?: string;
}) {
  if (state === "reviewed") {
    return (
      <span
        className={cn(
          "inline-flex items-center gap-1.5 rounded-full bg-mint px-3.5 py-2 text-[12.5px] font-medium text-deep",
          className,
        )}
      >
        <Check className="size-3.5" />
        Medically reviewed
      </span>
    );
  }

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full bg-apricot-soft px-3.5 py-2 text-[12.5px] font-medium text-apricot-fg",
        className,
      )}
    >
      <AlertCircle className="size-3.5" />
      Pending clinical review
    </span>
  );
}

export function ProgressBar({
  value,
  className,
  trackClassName,
  barClassName,
}: {
  value: number;
  className?: string;
  trackClassName?: string;
  barClassName?: string;
}) {
  return (
    <div
      className={cn(
        "h-1.5 overflow-hidden rounded-full bg-mint",
        trackClassName,
        className,
      )}
    >
      <div
        className={cn("h-full rounded-full bg-verdant transition-all", barClassName)}
        style={{ width: `${Math.min(100, Math.max(0, value))}%` }}
      />
    </div>
  );
}

export function ProgressRing({
  value,
  size = 44,
  stroke = 5,
  label,
  className,
}: {
  value: number;
  size?: number;
  stroke?: number;
  label?: string;
  className?: string;
}) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const offset = c - (value / 100) * c;

  return (
    <div
      className={cn("relative grid place-items-center", className)}
      style={{ width: size, height: size }}
    >
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          stroke="#E8F2EE"
          strokeWidth={stroke}
          fill="none"
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          stroke="#1B6B57"
          strokeWidth={stroke}
          fill="none"
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={offset}
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
        />
      </svg>
      <span className="absolute inset-0 grid place-items-center text-[11.5px] font-semibold text-deep">
        {label ?? `${Math.round(value)}%`}
      </span>
    </div>
  );
}
