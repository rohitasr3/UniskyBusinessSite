/**
 * Shared motion constants and reduced-motion utilities.
 * Keeps GSAP ScrollTrigger, Lenis, and Framer Motion synchronized.
 */

export const EASING = {
  /** Editorial reveal curve (equivalent to GSAP power4.out / expo.out) */
  editorial: [0.16, 1, 0.3, 1] as const,
  /** Structural UI transition curve */
  structural: [0.65, 0, 0.35, 1] as const,
  /** GSAP easing identifiers */
  gsapEditorial: "power4.out",
  gsapExpo: "expo.out",
} as const;

export const DURATION = {
  fast: 0.35,
  medium: 0.75,
  slow: 1.05,
} as const;

/**
 * Checks whether the user prefers reduced motion in the browser.
 */
export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
