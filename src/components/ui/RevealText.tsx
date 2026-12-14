"use client";

import { useEffect, useRef, type ElementType } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { EASING, prefersReducedMotion } from "@/lib/motion";

gsap.registerPlugin(ScrollTrigger);

interface RevealTextProps {
  lines: readonly string[];
  as?: ElementType;
  className?: string;
  delay?: number;
  immediate?: boolean;
}

export function RevealText({
  lines,
  as: Component = "h2",
  className = "",
  delay = 0,
  immediate = false,
}: RevealTextProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || prefersReducedMotion()) return;

    const innerLines = el.querySelectorAll<HTMLElement>("[data-reveal-line]");

    const ctx = gsap.context(() => {
      gsap.fromTo(
        innerLines,
        { yPercent: 108, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 1.0,
          stagger: 0.1,
          delay,
          ease: EASING.gsapEditorial,
          ...(immediate
            ? {}
            : {
                scrollTrigger: {
                  trigger: el,
                  start: "top 86%",
                  once: true,
                },
              }),
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, [delay, immediate, lines]);

  return (
    <div ref={containerRef}>
      <Component className={className}>
        {lines.map((line, idx) => (
          <span key={`${line}-${idx}`} className="block overflow-hidden pb-[0.06em]">
            <span data-reveal-line className="block will-change-transform">
              {line}
            </span>
          </span>
        ))}
      </Component>
    </div>
  );
}
