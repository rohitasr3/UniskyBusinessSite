"use client";

import { useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import eaglePoints from "@/data/eagle-points.json";

type EaglePointTuple = [number, number, number, number];

function createSoftParticleTexture(): THREE.CanvasTexture | null {
  if (typeof document === "undefined") return null;
  const size = 64;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  const grad = ctx.createRadialGradient(
    size / 2,
    size / 2,
    0,
    size / 2,
    size / 2,
    size / 2
  );
  grad.addColorStop(0, "rgba(255,255,255,1)");
  grad.addColorStop(0.55, "rgba(255,255,255,0.92)");
  grad.addColorStop(1, "rgba(255,255,255,0)");

  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

/**
 * Interactive 3D Eagle sculpture derived directly from the supplied Unisky logo,
 * calibrated for high-contrast editorial visibility on light (#F8F8F6) surfaces.
 * - Wings & body render in deep Obsidian Black (#111111)
 * - Outer wing feathers, talons, and beak contours gleam in #FDC403 Gold
 * - Eagle head & neck feathers render in crisp light silver-white (#EDEDEA)
 */
export function EagleSculpture() {
  const groupRef = useRef<THREE.Group>(null);
  const pointsRef = useRef<THREE.Points>(null);
  const { pointer, viewport } = useThree();
  const isCompact = viewport.width < 5.8;
  const targetX = isCompact ? 0 : 1.25;
  const baseY = isCompact ? 0.48 : 0.14;
  const targetScale = isCompact ? 0.72 : 1.12;

  const spriteTexture = useMemo(() => createSoftParticleTexture(), []);

  const { basePositions, livePositions, colors, count } = useMemo(() => {
    const raw = eaglePoints as EaglePointTuple[];
    const total = raw.length;
    const base = new Float32Array(total * 3);
    const live = new Float32Array(total * 3);
    const cols = new Float32Array(total * 3);

    const gold = new THREE.Color("#E5AC00");
    const headSilver = new THREE.Color("#D6D6D1");
    const obsidian = new THREE.Color("#111111");

    for (let i = 0; i < total; i++) {
      const [x, y, z, kind] = raw[i];
      const px = x * 2.15;
      const py = y * 2.15;
      const pz = z * 1.45;

      base[i * 3] = px;
      base[i * 3 + 1] = py;
      base[i * 3 + 2] = pz;

      live[i * 3] = px;
      live[i * 3 + 1] = py;
      live[i * 3 + 2] = pz;

      const c = kind === 1 ? headSilver : kind === 2 ? gold : obsidian;
      cols[i * 3] = c.r;
      cols[i * 3 + 1] = c.g;
      cols[i * 3 + 2] = c.b;
    }

    return {
      basePositions: base,
      livePositions: live,
      colors: cols,
      count: total,
    };
  }, []);

  useFrame((state, delta) => {
    const group = groupRef.current;
    const pts = pointsRef.current;
    if (!group || !pts) return;

    const elapsed = state.clock.elapsedTime;
    const lerpFactor = 1 - Math.exp(-3.4 * delta);

    group.rotation.y = THREE.MathUtils.lerp(
      group.rotation.y,
      pointer.x * 0.26 - 0.08,
      lerpFactor
    );
    group.rotation.x = THREE.MathUtils.lerp(
      group.rotation.x,
      -pointer.y * 0.14,
      lerpFactor
    );
    group.position.x = THREE.MathUtils.lerp(group.position.x, targetX, lerpFactor);
    group.position.y = Math.sin(elapsed * 0.9) * 0.06 + baseY;
    const nextScale = THREE.MathUtils.lerp(group.scale.x, targetScale, lerpFactor);
    group.scale.setScalar(nextScale);

    const posAttr = pts.geometry.attributes.position as THREE.BufferAttribute;
    const arr = posAttr.array as Float32Array;
    const pointerWorldX = pointer.x * 2.2;
    const pointerWorldY = pointer.y * 1.6;

    for (let i = 0; i < count; i++) {
      const bx = basePositions[i * 3];
      const by = basePositions[i * 3 + 1];
      const bz = basePositions[i * 3 + 2];

      const wingWave =
        Math.sin(elapsed * 1.3 + Math.abs(bx) * 1.4) * (Math.abs(bx) * 0.042);

      const dx = bx - pointerWorldX;
      const dy = by - pointerWorldY;
      const distSq = dx * dx + dy * dy;
      const influence = distSq < 0.72 ? (1 - distSq / 0.72) * 0.12 : 0;

      arr[i * 3] = bx + dx * influence;
      arr[i * 3 + 1] = by + dy * influence + wingWave * 0.22;
      arr[i * 3 + 2] = bz + wingWave + influence * 0.55;
    }

    posAttr.needsUpdate = true;
  });

  return (
    <group ref={groupRef} position={[targetX, baseY, 0]} scale={targetScale}>
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[livePositions, 3]} />
          <bufferAttribute attach="attributes-color" args={[colors, 3]} />
        </bufferGeometry>
        <pointsMaterial
          size={0.045}
          map={spriteTexture ?? undefined}
          vertexColors
          transparent
          opacity={0.94}
          sizeAttenuation
          depthWrite={false}
          blending={THREE.NormalBlending}
        />
      </points>
    </group>
  );
}
