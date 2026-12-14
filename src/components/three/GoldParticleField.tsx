"use client";

import { useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

const PARTICLE_COUNT = 180;

/**
 * Subtle #FDC403 golden particle field calibrated for light editorial canvas.
 */
export function GoldParticleField() {
  const pointsRef = useRef<THREE.Points>(null);
  const { pointer } = useThree();

  const positions = useMemo(() => {
    const arr = new Float32Array(PARTICLE_COUNT * 3);
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const seed1 = Math.sin(i * 12.9898) * 43758.5453;
      const seed2 = Math.sin(i * 78.233) * 43758.5453;
      const seed3 = Math.sin(i * 39.425) * 43758.5453;
      const rx = seed1 - Math.floor(seed1);
      const ry = seed2 - Math.floor(seed2);
      const rz = seed3 - Math.floor(seed3);

      arr[i * 3] = (rx - 0.5) * 11;
      arr[i * 3 + 1] = (ry - 0.5) * 6.5;
      arr[i * 3 + 2] = (rz - 0.5) * 3.5 - 1.2;
    }
    return arr;
  }, []);

  useFrame((state, delta) => {
    const points = pointsRef.current;
    if (!points) return;

    const lerpFactor = 1 - Math.exp(-2.0 * delta);
    points.rotation.y = THREE.MathUtils.lerp(
      points.rotation.y,
      pointer.x * 0.08 + state.clock.elapsedTime * 0.015,
      lerpFactor
    );
    points.rotation.x = THREE.MathUtils.lerp(
      points.rotation.x,
      -pointer.y * 0.05,
      lerpFactor
    );
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        color="#E5AC00"
        size={0.032}
        sizeAttenuation
        transparent
        opacity={0.52}
        depthWrite={false}
        blending={THREE.NormalBlending}
      />
    </points>
  );
}
