"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { getScrollProgress } from "./CameraRig";

export function DataPacket() {
  const groupRef = useRef<THREE.Group>(null);
  const coreRef = useRef<THREE.Mesh>(null);
  const ringRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    const progress = getScrollProgress();
    const targetZ = THREE.MathUtils.lerp(5, -91, progress);

    if (groupRef.current) {
      const damp = 1 - Math.exp(-7 * delta);
      groupRef.current.position.z = THREE.MathUtils.lerp(
        groupRef.current.position.z,
        targetZ,
        damp
      );
      groupRef.current.position.y =
        Math.sin(state.clock.elapsedTime * 1.6) * 0.15;
    }

    if (coreRef.current) {
      coreRef.current.rotation.y += delta * 0.9;
      coreRef.current.rotation.x += delta * 0.4;
    }

    if (ringRef.current) {
      ringRef.current.rotation.z -= delta * 0.6;
      ringRef.current.rotation.x = Math.PI / 3;
    }
  });

  return (
    <group ref={groupRef} position={[0, 0, 5]}>
      <mesh ref={coreRef}>
        <octahedronGeometry args={[0.35, 0]} />
        <meshBasicMaterial color="#3DF5C5" wireframe />
      </mesh>
      <mesh ref={ringRef}>
        <torusGeometry args={[0.65, 0.015, 8, 48]} />
        <meshBasicMaterial color="#3DF5C5" transparent opacity={0.55} />
      </mesh>
    </group>
  );
}
