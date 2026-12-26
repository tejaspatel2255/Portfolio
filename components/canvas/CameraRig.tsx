"use client";

import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export function getScrollProgress(): number {
  if (typeof window === "undefined") return 0;
  const maxScroll =
    document.documentElement.scrollHeight - window.innerHeight;
  if (maxScroll <= 0) return 0;
  return THREE.MathUtils.clamp(window.scrollY / maxScroll, 0, 1);
}

export function CameraRig() {
  useFrame((state, delta) => {
    const progress = getScrollProgress();
    // Travel from z = 10 (Request) to z = -86 (Response)
    const targetZ = THREE.MathUtils.lerp(10, -86, progress);
    const targetX = Math.sin(progress * Math.PI * 2) * 0.6;
    const targetY = Math.cos(progress * Math.PI * 3) * 0.25;

    const damp = 1 - Math.exp(-6 * delta);
    const cam = state.camera;
    cam.position.set(
      THREE.MathUtils.lerp(cam.position.x, targetX, damp),
      THREE.MathUtils.lerp(cam.position.y, targetY, damp),
      THREE.MathUtils.lerp(cam.position.z, targetZ, damp)
    );
    cam.lookAt(0, 0, cam.position.z - 12);
  });

  return null;
}
