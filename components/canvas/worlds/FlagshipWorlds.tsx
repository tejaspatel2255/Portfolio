"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

/** 1. AI Paper Trading: procedural market bars */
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
    x: (i - 7.5) * 0.55,
    h: 1.2 + ((i * 7) % 5) * 0.45,
    isAccent: i % 3 === 0,
  }));

  return (
    <group ref={groupRef} position={position}>
      {bars.map((b, idx) => (
        <mesh key={idx} position={[b.x, 0, 0]}>
          <boxGeometry args={[0.22, b.h, 0.22]} />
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

/** 2. CodeLens AI: procedural execution rings */
function CodeLensWorld({ position }: { position: [number, number, number] }) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.z += delta * 0.15;
    groupRef.current.rotation.y += delta * 0.2;
  });

  return (
    <group ref={groupRef} position={position}>
      {[1.6, 2.4, 3.2].map((radius, idx) => (
        <mesh key={idx} rotation={[idx * 0.6, idx * 0.4, 0]}>
          <torusGeometry args={[radius, 0.02, 8, 64]} />
          <meshBasicMaterial
            color={idx === 1 ? "#3DF5C5" : "#F5F5F5"}
            transparent
            opacity={idx === 1 ? 0.65 : 0.22}
          />
        </mesh>
      ))}
    </group>
  );
}

/** 3. Universal SaaS POS: procedural multi-tenant sync grid */
function PosWorld({ position }: { position: [number, number, number] }) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.3) * 0.25;
  });

  const nodes: [number, number, number][] = [];
  for (let x = -1; x <= 1; x++) {
    for (let y = -1; y <= 1; y++) {
      nodes.push([x * 1.4, y * 1.4, 0]);
    }
  }

  return (
    <group ref={groupRef} position={position}>
      {nodes.map((pos, idx) => (
        <mesh key={idx} position={pos}>
          <boxGeometry args={[0.75, 0.75, 0.75]} />
          <meshBasicMaterial
            color={idx === 4 ? "#3DF5C5" : "#F5F5F5"}
            wireframe
            transparent
            opacity={idx === 4 ? 0.8 : 0.22}
          />
        </mesh>
      ))}
    </group>
  );
}

/** 4. CrisisSwarm: 6-agent swarm orbiting coordinator */
function CrisisSwarmWorld({ position }: { position: [number, number, number] }) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y += delta * 0.35;
  });

  const agents = Array.from({ length: 6 }, (_, i) => {
    const angle = (i / 6) * Math.PI * 2;
    return [Math.cos(angle) * 2.6, Math.sin(angle) * 1.4, Math.sin(angle) * 0.8] as [
      number,
      number,
      number
    ];
  });

  return (
    <group ref={groupRef} position={position}>
      <mesh>
        <icosahedronGeometry args={[0.7, 0]} />
        <meshBasicMaterial color="#3DF5C5" wireframe />
      </mesh>
      {agents.map((pos, idx) => (
        <mesh key={idx} position={pos}>
          <octahedronGeometry args={[0.28, 0]} />
          <meshBasicMaterial color="#F5F5F5" wireframe transparent opacity={0.6} />
        </mesh>
      ))}
    </group>
  );
}

export function FlagshipWorlds() {
  return (
    <>
      <TradingWorld position={[2.2, 0, -6]} />
      <CodeLensWorld position={[-2.2, 0, -20]} />
      <PosWorld position={[2.2, 0, -34]} />
      <CrisisSwarmWorld position={[-2.2, 0, -48]} />
    </>
  );
}
