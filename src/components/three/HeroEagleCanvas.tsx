"use client";

import { useEffect, useRef, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { EagleSculpture } from "@/components/three/EagleSculpture";
import { GoldParticleField } from "@/components/three/GoldParticleField";
import { BRAND_IDENTITY } from "@/data/company";
import { assetUrl } from "@/lib/assets";
import { isWebGLAvailable } from "@/lib/webgl";
import { prefersReducedMotion } from "@/lib/motion";

function HeroFallbackEmblem() {
  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 flex items-center justify-center lg:justify-end lg:pr-[6%] pointer-events-none opacity-25 lg:opacity-35"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={assetUrl(BRAND_IDENTITY.eagleFallbackSrc)}
        alt=""
        className="w-[78vw] max-w-[540px] h-auto object-contain"
      />
    </div>
  );
}

export function HeroEagleCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [canRenderWebGL, setCanRenderWebGL] = useState(false);
  const [inView, setInView] = useState(true);

  useEffect(() => {
    const reduced = prefersReducedMotion();
    if (!reduced && isWebGLAvailable()) {
      setCanRenderWebGL(true);
    }
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
      },
      { threshold: 0.05 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="absolute inset-0 z-0 pointer-events-none"
    >
      {canRenderWebGL ? (
        <Canvas
          dpr={[1, 1.75]}
          frameloop={inView ? "always" : "demand"}
          camera={{ position: [0, 0, 5.4], fov: 42 }}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: "high-performance",
          }}
        >
          <ambientLight intensity={0.6} />
          <EagleSculpture />
          <GoldParticleField />
        </Canvas>
      ) : (
        <HeroFallbackEmblem />
      )}
    </div>
  );
}
