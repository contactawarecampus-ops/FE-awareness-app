/** Inline SVGs matching Outcome Report.dc.html (navy #0D2B4D + red #E6322F). */

type IconProps = { className?: string; size?: number };

export function IconMedal({ className, size = 20 }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden
    >
      <circle cx="12" cy="9" r="4.2" stroke="#E6322F" strokeWidth="1.8" />
      <path
        d="M8.6 12.6 7 21l5-2.6L17 21l-1.6-8.4"
        stroke="#0D2B4D"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function IconPeople({ className, size = 20 }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden
    >
      <circle cx="9" cy="8" r="3.3" stroke="#E6322F" strokeWidth="1.8" />
      <path
        d="M3.2 19c0-3.2 2.6-5.2 5.8-5.2s5.8 2 5.8 5.2"
        stroke="#0D2B4D"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path
        d="M16 5.4a3.3 3.3 0 0 1 0 5.2m1.4 3.6c2.1.6 3.4 2.3 3.4 4.8"
        stroke="#0D2B4D"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function IconBuilding({ className, size = 20 }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden
    >
      <path
        d="M3.5 20.5h17M5.5 20.5V9.2l6.5-4.7 6.5 4.7v11.3"
        stroke="#0D2B4D"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M10 20.5v-5h4v5"
        stroke="#E6322F"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function IconTrend({ className, size = 20 }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden
    >
      <path
        d="M4 19V6m0 13h16"
        stroke="#0D2B4D"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path
        d="M7.5 15.5 11 11l3 2.8 5-6"
        stroke="#E6322F"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function IconClock({ className, size = 20 }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden
    >
      <circle cx="12" cy="12" r="8.2" stroke="#0D2B4D" strokeWidth="1.8" />
      <path
        d="M12 7v5.2l3.4 2.1"
        stroke="#E6322F"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function IconShieldCheck({
  className,
  size = 20,
  light = false,
}: IconProps & { light?: boolean }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden
    >
      <path
        d="m5 6 7-2.5L19 6v6.2c0 4.3-3 7.4-7 8.3-4-.9-7-4-7-8.3V6Z"
        stroke={light ? "#E6322F" : "#0D2B4D"}
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="m9.2 12 2.1 2.1 4-4"
        stroke={light ? "#fff" : "#E6322F"}
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function IconShield({ className, size = 11 }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden
    >
      <path
        d="m5 6 7-2.5L19 6v6.2c0 4.3-3 7.4-7 8.3-4-.9-7-4-7-8.3V6Z"
        stroke="#0D2B4D"
        strokeWidth="1.9"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function IconBars({ className, size = 11 }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden
    >
      <path
        d="M4 18V9m5 9V5m5 13v-7m5 7V8"
        stroke="#0D2B4D"
        strokeWidth="1.9"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function IconTimer({ className, size = 11 }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden
    >
      <circle cx="12" cy="12" r="8" stroke="#0D2B4D" strokeWidth="1.9" />
      <path
        d="M12 7.5V12l3 2"
        stroke="#0D2B4D"
        strokeWidth="1.9"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function IconCheck({ className, size = 11 }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden
    >
      <path
        d="m5.5 12.5 4 4L18.5 7"
        stroke="#fff"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function IconDocCheck({ className, size = 17 }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden
    >
      <path
        d="M6 3.5h8.5L19 8v12.5H6z"
        stroke="#0D2B4D"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M14 3.5V8h5"
        stroke="#0D2B4D"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="m9 14 2 2 3.6-4"
        stroke="#E6322F"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function IconHeartPin({ className, size = 17 }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden
    >
      <path
        d="M12 20.5c4.7-3.4 7-6.6 7-9.7a7 7 0 0 0-14 0c0 3.1 2.3 6.3 7 9.7Z"
        stroke="#0D2B4D"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <circle cx="12" cy="10.5" r="2.4" stroke="#E6322F" strokeWidth="1.8" />
    </svg>
  );
}

export function IconChartBox({ className, size = 17 }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden
    >
      <rect
        x="4"
        y="4"
        width="16"
        height="16"
        rx="1.6"
        stroke="#0D2B4D"
        strokeWidth="1.8"
      />
      <path
        d="M8 15V10m4 5V8m4 7v-3"
        stroke="#E6322F"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function IconGovBuilding({ className, size = 17 }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden
    >
      <path
        d="M3.5 20.5h17M5.5 20.5V10m4 10.5V10m5 10.5V10m4 10.5V10M3.5 10 12 4.5l8.5 5.5"
        stroke="#0D2B4D"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function IconClipboard({ className, size = 17 }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden
    >
      <rect
        x="4.5"
        y="3.5"
        width="15"
        height="17"
        rx="1.6"
        stroke="#0D2B4D"
        strokeWidth="1.8"
      />
      <path
        d="M8.5 8.5h7m-7 4h7m-7 4h4"
        stroke="#E6322F"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function IconCap({ className, size = 17 }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden
    >
      <path
        d="m12 4 9 4.2-9 4.2-9-4.2L12 4Z"
        stroke="#0D2B4D"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M6.5 10.4v4.9c0 1.6 2.5 2.9 5.5 2.9s5.5-1.3 5.5-2.9v-4.9"
        stroke="#E6322F"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function IconSearch({ className, size = 17 }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden
    >
      <circle cx="10.5" cy="10.5" r="6.3" stroke="#0D2B4D" strokeWidth="1.8" />
      <path
        d="m15.2 15.2 4.6 4.6"
        stroke="#E6322F"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}
