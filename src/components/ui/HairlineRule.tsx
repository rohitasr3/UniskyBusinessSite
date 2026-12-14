"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { EASING, prefersReducedMotion } from "@/lib/motion";

gsap.registerPlugin(ScrollTrigger);

interface HairlineRuleProps {
  tone?: "dark" | "light" | "gold";
  className?: string;
  immediate?: boolean;
}

export function HairlineRule({
  tone = "dark",
  className = "",
  immediate = false,
}: HairlineRuleProps) {
  const ruleRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ruleRef.current;
    if (!el || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 0.95,
          ease: EASING.gsapEditorial,
          ...(immediate
            ? {}
            : {
                scrollTrigger: {
                  trigger: el,
                  start: "top 90%",
                  once: true,
                },
              }),
        }
      );
    }, ruleRef);

    return () => ctx.revert();
  }, [immediate]);

  const toneClass =
    tone === "gold"
      ? "bg-brand-gold"
      : tone === "light"
        ? "bg-black/12"
        : "bg-white/12";

  return (
    <div
      ref={ruleRef}
      aria-hidden="true"
      className={`h-[1px] w-full origin-left ${toneClass} ${className}`}
    />
  );
}
