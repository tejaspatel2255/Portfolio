"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { scrollProgressRef } from "@/lib/scrollProgress";

// 7 keyframes matching the 7 scenes: Request -> Flagships -> Network -> Logs -> Stack -> Developer -> Response
export const SYSTEM_CURVE_POINTS = [
  new THREE.Vector3(0, 0.4, 16),     // 01 Request
  new THREE.Vector3(2.4, 0.7, 0),    // 02 Flagships
  new THREE.Vector3(-2.2, -0.4, -18),// 03 Network
  new THREE.Vector3(1.8, 0.9, -34),  // 04 Logs
  new THREE.Vector3(-1.6, -0.5, -50),// 05 Stack
  new THREE.Vector3(1.2, 0.4, -66),  // 06 Developer
  new THREE.Vector3(0, 0.2, -82),    // 07 Response
];

export function createCameraCurve() {
  return new THREE.CatmullRomCurve3(SYSTEM_CURVE_POINTS, false, "catmullrom", 0.5);
}

export function CameraRig() {
  const curve = useMemo(() => createCameraCurve(), []);
  const smoothProgress = useRef(0);
  const targetPos = useMemo(() => new THREE.Vector3(), []);
  const lookTarget = useMemo(() => new THREE.Vector3(), []);

  useFrame((state, delta) => {
    const rawT = THREE.MathUtils.clamp(scrollProgressRef.current, 0, 1);
    const damp = 1 - Math.exp(-6 * Math.min(delta, 0.05));
    smoothProgress.current = THREE.MathUtils.lerp(
      smoothProgress.current,
      rawT,
      damp
    );

    const t = THREE.MathUtils.clamp(smoothProgress.current, 0, 1);
    const lookT = THREE.MathUtils.clamp(t + 0.045, 0, 1);

    curve.getPointAt(t, targetPos);
    curve.getPointAt(lookT, lookTarget);

    // Subtle look-ahead offset at the very end of the curve
    if (t > 0.95) {
      lookTarget.z -= 4;
    }

    const cam = state.camera;
    cam.position.copy(targetPos);
    cam.lookAt(lookTarget);
  });

  return null;
}
