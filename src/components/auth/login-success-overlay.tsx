"use client";

import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { BrandLockup } from "@/components/brand/logo";

type LoginSuccessOverlayProps = {
  open: boolean;
  firstName?: string | null;
  /** Second line under the greeting */
  message?: string;
  onComplete: () => void;
};

const HOLD_MS = 1000;
const HOLD_REDUCED_MS = 280;

export function LoginSuccessOverlay({
  open,
  firstName,
  message = "Opening your course…",
  onComplete,
}: LoginSuccessOverlayProps) {
  const reduceMotion = useReducedMotion();
  const doneRef = useRef(false);
  const onCompleteRef = useRef(onComplete);

  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  useEffect(() => {
    if (!open) {
      doneRef.current = false;
      return;
    }

    const ms = reduceMotion ? HOLD_REDUCED_MS : HOLD_MS;
    const timer = window.setTimeout(() => {
      if (doneRef.current) return;
      doneRef.current = true;
      onCompleteRef.current();
    }, ms);

    return () => window.clearTimeout(timer);
  }, [open, reduceMotion]);

  if (typeof document === "undefined") return null;

  const greeting = firstName?.trim()
    ? `Welcome back, ${firstName.trim()}`
    : "Welcome back";

  return createPortal(
    <AnimatePresence>
      {open ? (
        <motion.div
          key="login-success"
          className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden"
          role="status"
          aria-live="polite"
          aria-label={message}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduceMotion ? 0.12 : 0.35 }}
        >
          {/* Atmosphere */}
          <div className="absolute inset-0 bg-[#0c2f27]" />
          <motion.div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse 80% 60% at 50% 42%, rgba(143,205,184,0.22) 0%, transparent 62%), radial-gradient(ellipse 100% 80% at 50% 100%, rgba(27,107,87,0.45) 0%, transparent 55%)",
            }}
            initial={reduceMotion ? false : { opacity: 0, scale: 1.08 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          />

          {/* Soft drifting wash */}
          {!reduceMotion ? (
            <motion.div
              className="pointer-events-none absolute -left-1/4 top-1/4 h-[55vmin] w-[55vmin] rounded-full bg-[#1b6b57]/25 blur-3xl"
              animate={{ x: [0, 40, 0], y: [0, -24, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
            />
          ) : null}

          <div className="relative z-10 flex w-full max-w-sm flex-col items-center px-8 text-center">
            {/* Pulse rings */}
            <div className="relative mb-8 flex size-28 items-center justify-center">
              {[0, 1, 2].map((i) => (
                <motion.span
                  key={i}
                  className="absolute inset-0 rounded-full border border-[#8fcdb8]/35"
                  initial={
                    reduceMotion
                      ? { opacity: 0.25, scale: 1 + i * 0.18 }
                      : { opacity: 0, scale: 0.55 }
                  }
                  animate={
                    reduceMotion
                      ? { opacity: 0.2 }
                      : {
                          opacity: [0.55, 0],
                          scale: [0.7, 1.55],
                        }
                  }
                  transition={
                    reduceMotion
                      ? { duration: 0.2 }
                      : {
                          duration: 1.8,
                          delay: 0.15 + i * 0.28,
                          repeat: Infinity,
                          ease: "easeOut",
                        }
                  }
                />
              ))}

              <motion.div
                className="relative z-10 flex size-[4.5rem] items-center justify-center rounded-full bg-white/95 shadow-[0_12px_40px_rgba(0,0,0,0.28)] ring-1 ring-white/40"
                initial={
                  reduceMotion
                    ? { opacity: 1, scale: 1 }
                    : { opacity: 0, scale: 0.7 }
                }
                animate={{ opacity: 1, scale: 1 }}
                transition={{
                  type: "spring",
                  stiffness: 260,
                  damping: 18,
                  delay: reduceMotion ? 0 : 0.12,
                }}
              >
                <BrandLockup
                  href={false}
                  size="sm"
                  className="scale-[0.72] [&_img]:max-h-8"
                />
              </motion.div>
            </div>

            <motion.p
              className="font-display text-[26px] leading-tight tracking-tight text-white sm:text-[30px]"
              initial={
                reduceMotion ? { opacity: 1 } : { opacity: 0, y: 14 }
              }
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.45,
                delay: reduceMotion ? 0 : 0.28,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              {greeting}
            </motion.p>

            <motion.p
              className="mt-3 text-[14.5px] text-white/70"
              initial={
                reduceMotion ? { opacity: 1 } : { opacity: 0, y: 10 }
              }
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.4,
                delay: reduceMotion ? 0 : 0.42,
              }}
            >
              {message}
            </motion.p>

            {/* Progress hairline */}
            <div className="mt-8 h-[2px] w-40 overflow-hidden rounded-full bg-white/15">
              <motion.div
                className="h-full origin-left rounded-full bg-[#8fcdb8]"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{
                  duration: reduceMotion ? 0.2 : 0.8,
                  delay: reduceMotion ? 0 : 0.15,
                  ease: [0.4, 0, 0.2, 1],
                }}
              />
            </div>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>,
    document.body,
  );
}
