"use client";

import { useEffect } from "react";

/**
 * Pauses the animations in any section that's off screen. Browsers keep
 * redrawing moving SVGs even when nobody can see them. The pausing itself is
 * the `data-offscreen` rule in globals.css.
 */
export function PauseOffscreen() {
  useEffect(() => {
    const seen = new IntersectionObserver(
      (entries) => {
        for (const { target, isIntersecting } of entries) {
          target.toggleAttribute("data-offscreen", !isIntersecting);
        }
      },
      { rootMargin: "80px" },
    );
    document
      .querySelectorAll("main > *, footer")
      .forEach((section) => seen.observe(section));
    return () => seen.disconnect();
  }, []);

  return null;
}
