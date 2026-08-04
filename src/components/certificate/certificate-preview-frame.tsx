"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import {
  CERTIFICATE_DESIGN_HEIGHT,
  CERTIFICATE_DESIGN_WIDTH,
} from "./types";

/**
 * Scales the fixed-size certificate to fit the container width.
 * Transform is on the wrapper only — the canvas node stays full-size for PDF capture.
 */
export function CertificatePreviewFrame({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const update = (width: number) => {
      if (width <= 0) return;
      setScale(Math.min(1, width / CERTIFICATE_DESIGN_WIDTH));
    };

    update(el.getBoundingClientRect().width);

    const ro = new ResizeObserver(([entry]) => {
      update(entry.contentRect.width);
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <div ref={ref} className={cn("w-full", className)}>
      <div
        className={cn(
          "relative w-full overflow-hidden shadow-[0_12px_48px_rgba(16,21,28,0.12)]",
          className ? "rounded-[inherit]" : "rounded-[4px]",
        )}
        style={{ height: CERTIFICATE_DESIGN_HEIGHT * scale }}
      >
        <div
          className="origin-top-left will-change-transform"
          style={{
            width: CERTIFICATE_DESIGN_WIDTH,
            height: CERTIFICATE_DESIGN_HEIGHT,
            transform: `scale(${scale})`,
          }}
        >
          {children}
        </div>
      </div>
    </div>
  );
}
