"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export function NetworkNodes() {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.08;
    }
  });

  const positions: [number, number, number][] = [
    [-3.2, 1.4, -62],
    [3.0, -1.0, -64],
    [-1.8, -1.6, -66],
    [2.4, 1.6, -68],
    [0, 0.2, -65],
    [-2.8, 0.0, -69],
    [1.6, -1.8, -70],
  ];

  return (
    <group ref={groupRef}>
      {positions.map((pos, idx) => (
        <mesh key={idx} position={pos}>
          <sphereGeometry args={[0.2, 12, 12]} />
          <meshBasicMaterial
            color={idx % 2 === 0 ? "#3DF5C5" : "#F5F5F5"}
            wireframe
            transparent
            opacity={0.65}
          />
        </mesh>
      ))}
    </group>
  );
}
