"use client";

import { useEffect } from "react";

/** Smooth-scroll to a homepage hash target (accounts for sticky header via CSS scroll-padding). */
export function scrollToHash(hash: string) {
  const id = hash.replace(/^#/, "");
  if (!id) return false;
  const el = document.getElementById(id);
  if (!el) return false;
  el.scrollIntoView({ behavior: "smooth", block: "start" });
  return true;
}

/** On home load / hash change, scroll to the target section. */
export function HashScrollOnLoad() {
  useEffect(() => {
    const run = () => {
      const hash = window.location.hash;
      if (!hash) return;
      // Wait a tick so layout/images settle
      window.setTimeout(() => scrollToHash(hash), 50);
    };

    run();
    window.addEventListener("hashchange", run);
    return () => window.removeEventListener("hashchange", run);
  }, []);

  return null;
}
