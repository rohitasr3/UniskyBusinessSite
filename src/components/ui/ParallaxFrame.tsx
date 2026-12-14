"use client";

import { useEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { prefersReducedMotion } from "@/lib/motion";

gsap.registerPlugin(ScrollTrigger);

interface ParallaxFrameProps {
  children: ReactNode;
  aspectClass?: string;
  className?: string;
  speed?: number;
}

export function ParallaxFrame({
  children,
  aspectClass = "aspect-[4/5]",
  className = "",
  speed = 10,
}: ParallaxFrameProps) {
  const frameRef = useRef<HTMLDivElement>(null);
  const mediaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const frame = frameRef.current;
    const media = mediaRef.current;
    if (!frame || !media || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        media,
        { yPercent: -speed * 0.5, scale: 1.08 },
        {
          yPercent: speed * 0.5,
          ease: "none",
          scrollTrigger: {
            trigger: frame,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        }
      );
    }, frameRef);

    return () => ctx.revert();
  }, [speed]);

  return (
    <div
      ref={frameRef}
      className={`relative overflow-hidden ${aspectClass} ${className}`}
    >
      <div ref={mediaRef} className="h-full w-full will-change-transform">
        {children}
      </div>
    </div>
  );
}
