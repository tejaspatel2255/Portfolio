"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

/** 1. ERP Nexus: 13-module interconnected enterprise matrix */
function ErpWorld({ position }: { position: [number, number, number] }) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.25) * 0.25;
  });

  const modules: [number, number, number][] = [];
  for (let i = 0; i < 13; i++) {
    const angle = (i / 13) * Math.PI * 2;
    const radius = i % 2 === 0 ? 2.4 : 1.5;
    modules.push([
      Math.cos(angle) * radius,
      Math.sin(angle) * 1.4,
      Math.sin(angle * 2) * 0.6,
    ]);
  }

  return (
    <group ref={groupRef} position={position}>
      <mesh>
        <boxGeometry args={[0.9, 0.9, 0.9]} />
        <meshBasicMaterial color="#3DF5C5" wireframe />
      </mesh>
      {modules.map((pos, idx) => (
        <mesh key={idx} position={pos}>
          <boxGeometry args={[0.42, 0.42, 0.42]} />
          <meshBasicMaterial
            color={idx % 3 === 0 ? "#3DF5C5" : "#F5F5F5"}
            wireframe
            transparent
            opacity={idx % 3 === 0 ? 0.75 : 0.28}
          />
        </mesh>
      ))}
    </group>
  );
}

/** 2. ScreenGuard: 4-stage vision supervisor rings (Observe, Verify, Decide, Act) */
function ScreenGuardWorld({ position }: { position: [number, number, number] }) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.z += delta * 0.14;
    groupRef.current.rotation.y += delta * 0.18;
  });

  return (
    <group ref={groupRef} position={position}>
      {[1.3, 1.9, 2.5, 3.1].map((radius, idx) => (
        <mesh key={idx} rotation={[idx * 0.45, idx * 0.35, 0]}>
          <torusGeometry args={[radius, 0.02, 8, 64]} />
          <meshBasicMaterial
            color={idx === 1 ? "#3DF5C5" : "#F5F5F5"}
            transparent
            opacity={idx === 1 ? 0.7 : 0.22}
          />
        </mesh>
      ))}
    </group>
  );
}

/** 3. AI-Powered Paper Trading: procedural market bars */
function TradingWorld({ position }: { position: [number, number, number] }) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!groupRef.current) return;
    groupRef.current.children.forEach((child, i) => {
      const wave = Math.sin(state.clock.elapsedTime * 1.4 + i * 0.45);
      child.scale.y = 1 + wave * 0.45;
    });
  });

  const bars = Array.from({ length: 16 }, (_, i) => ({
    x: (i - 7.5) * 0.5,
    h: 1.1 + ((i * 7) % 5) * 0.42,
    isAccent: i % 3 === 0,
  }));

  return (
    <group ref={groupRef} position={position}>
      {bars.map((b, idx) => (
        <mesh key={idx} position={[b.x, 0, 0]}>
          <boxGeometry args={[0.2, b.h, 0.2]} />
          <meshBasicMaterial
            color={b.isAccent ? "#3DF5C5" : "#F5F5F5"}
            wireframe
            transparent
            opacity={b.isAccent ? 0.7 : 0.25}
          />
        </mesh>
      ))}
    </group>
  );
}

/** 4. Blazze Overseas LLP: 4 product category clusters around export core */
function BlazzeWorld({ position }: { position: [number, number, number] }) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y += delta * 0.25;
  });

  const clusters: [number, number, number][] = [
    [2.2, 1.1, 0],
    [-2.2, 1.1, 0],
    [2.2, -1.1, 0],
    [-2.2, -1.1, 0],
  ];

  return (
    <group ref={groupRef} position={position}>
      <mesh>
        <icosahedronGeometry args={[0.85, 1]} />
        <meshBasicMaterial color="#3DF5C5" wireframe />
      </mesh>
      {clusters.map((pos, idx) => (
        <mesh key={idx} position={pos}>
          <octahedronGeometry args={[0.45, 0]} />
          <meshBasicMaterial color="#F5F5F5" wireframe transparent opacity={0.55} />
        </mesh>
      ))}
    </group>
  );
}

export function FlagshipWorlds() {
  return (
    <>
      <ErpWorld position={[2.2, 0, -6]} />
      <ScreenGuardWorld position={[-2.2, 0, -20]} />
      <TradingWorld position={[2.2, 0, -34]} />
      <BlazzeWorld position={[-2.2, 0, -48]} />
    </>
  );
}
