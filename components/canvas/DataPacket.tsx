"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { requestProgressRef, scrollProgressRef } from "@/lib/scrollProgress";
import { createCameraCurve } from "./CameraRig";

const TRAIL_POINTS = 28;

export function DataPacket() {
  const curve = useMemo(() => createCameraCurve(), []);
  const packetRef = useRef<THREE.Group>(null);
  const coreRef = useRef<THREE.Mesh>(null);
  const ringRef = useRef<THREE.Mesh>(null);
  const pulseRingRef = useRef<THREE.Mesh>(null);
  const pulseMatRef = useRef<THREE.MeshBasicMaterial>(null);
  const trailMatRef = useRef<THREE.LineBasicMaterial | null>(null);
  const smoothProgress = useRef(0);

  const packetPos = useMemo(() => new THREE.Vector3(), []);
  const trailSample = useMemo(() => new THREE.Vector3(), []);

  const { trailLine, trailGeometry, trailPositions } = useMemo(() => {
    const positions = new Float32Array(TRAIL_POINTS * 3);
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    const material = new THREE.LineBasicMaterial({
      color: "#3DF5C5",
      transparent: true,
      opacity: 0.15,
    });
    const line = new THREE.Line(geometry, material);
    return {
      trailLine: line,
      trailGeometry: geometry,
      trailPositions: positions,
    };
  }, []);

  trailMatRef.current = trailLine.material as THREE.LineBasicMaterial;

  useFrame((state, delta) => {
    const rawT = THREE.MathUtils.clamp(scrollProgressRef.current, 0, 1);
    const damp = 1 - Math.exp(-7 * Math.min(delta, 0.05));
    smoothProgress.current = THREE.MathUtils.lerp(
      smoothProgress.current,
      rawT,
      damp
    );

    const reqT = THREE.MathUtils.clamp(requestProgressRef.current, 0, 1);
    const returnT = THREE.MathUtils.smoothstep(
      smoothProgress.current,
      0.9,
      1.0
    );
    // Lead forward, then turn back toward user at the Response scene
    const packetT = THREE.MathUtils.clamp(
      smoothProgress.current + 0.032 * (1 - returnT * 1.4),
      0.01,
      0.995
    );
    curve.getPointAt(packetT, packetPos);

    if (packetRef.current) {
      packetRef.current.position.copy(packetPos);
      packetRef.current.position.y +=
        Math.sin(state.clock.elapsedTime * 1.8) * 0.08;
      const baseScale = THREE.MathUtils.lerp(0.65, 1.15, Math.min(1, reqT * 2));
      const openScale = THREE.MathUtils.lerp(baseScale, 1.9, returnT);
      packetRef.current.scale.setScalar(openScale);
    }

    if (coreRef.current) {
      coreRef.current.rotation.y += delta * (0.4 + reqT * 1.2);
      coreRef.current.rotation.x += delta * 0.45;
    }

    if (ringRef.current) {
      ringRef.current.rotation.z -= delta * 0.75;
      ringRef.current.rotation.x = Math.PI / 3;
    }

    // Outward firing shockwave ring scrubbed by requestProgress
    if (pulseRingRef.current && pulseMatRef.current) {
      const wave = THREE.MathUtils.clamp(reqT * 1.4, 0, 1);
      const scale = 1 + wave * 12;
      pulseRingRef.current.scale.setScalar(scale);
      pulseMatRef.current.opacity = wave > 0.02 ? (1 - wave) * 0.75 : 0;
    }

    if (trailMatRef.current) {
      trailMatRef.current.opacity = THREE.MathUtils.lerp(0.12, 0.85, reqT);
    }

    for (let i = 0; i < TRAIL_POINTS; i++) {
      const trailT = THREE.MathUtils.clamp(
        packetT - (i / (TRAIL_POINTS - 1)) * 0.055,
        0,
        1
      );
      curve.getPointAt(trailT, trailSample);
      const offset = i * 3;
      trailPositions[offset] = trailSample.x;
      trailPositions[offset + 1] = trailSample.y;
      trailPositions[offset + 2] = trailSample.z;
    }
    trailGeometry.attributes.position.needsUpdate = true;
  });

  return (
    <>
      <primitive object={trailLine} />
      <group ref={packetRef}>
        <mesh ref={coreRef}>
          <octahedronGeometry args={[0.26, 0]} />
          <meshBasicMaterial color="#3DF5C5" wireframe />
        </mesh>
        <mesh ref={ringRef}>
          <torusGeometry args={[0.48, 0.014, 8, 40]} />
          <meshBasicMaterial color="#3DF5C5" transparent opacity={0.65} />
        </mesh>
        <mesh ref={pulseRingRef}>
          <ringGeometry args={[0.52, 0.57, 48]} />
          <meshBasicMaterial
            ref={pulseMatRef}
            color="#3DF5C5"
            transparent
            opacity={0}
            side={THREE.DoubleSide}
          />
        </mesh>
      </group>
    </>
  );
}
