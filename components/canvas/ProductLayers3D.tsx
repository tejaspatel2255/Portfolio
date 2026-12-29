"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { layersProgressRef, scrollProgressRef } from "@/lib/scrollProgress";

const LAYER_CONFIGS = [
  { id: "interface", color: "#FFFFFF", edge: "#111113" },
  { id: "api", color: "#2743E3", edge: "#1E36C7" },
  { id: "ai", color: "#EFECE4", edge: "#111113" },
  { id: "database", color: "#111113", edge: "#111113" },
];

export function ProductLayers3D() {
  const groupRef = useRef<THREE.Group>(null);
  const slabsRef = useRef<(THREE.Mesh | null)[]>([]);
  const smoothGap = useRef(0.36);

  const edgeGeo = useMemo(
    () => new THREE.EdgesGeometry(new THREE.BoxGeometry(2.8, 0.28, 1.9)),
    []
  );

  useFrame((state, delta) => {
    const lp = THREE.MathUtils.clamp(layersProgressRef.current, 0, 1);
    const sp = THREE.MathUtils.clamp(scrollProgressRef.current, 0, 1);

    // Separate cleanly across #how-i-build, then come back together at the end (#contact)
    const archSpread = Math.sin(lp * Math.PI);
    const rejoin = sp > 0.85 ? 1 - THREE.MathUtils.smoothstep(sp, 0.85, 0.96) : 1;
    const targetGap = THREE.MathUtils.lerp(0.34, 0.92, archSpread * rejoin);

    const damp = 1 - Math.exp(-7 * Math.min(delta, 0.05));
    smoothGap.current = THREE.MathUtils.lerp(smoothGap.current, targetGap, damp);

    slabsRef.current.forEach((mesh, idx) => {
      if (!mesh) return;
      const offset = 1.5 - idx;
      mesh.position.y = offset * smoothGap.current;
    });

    if (groupRef.current) {
      groupRef.current.rotation.y =
        -0.52 + Math.sin(state.clock.elapsedTime * 0.35) * 0.08;
      groupRef.current.rotation.x = 0.28;
    }
  });

  return (
    <group ref={groupRef} position={[0, 0, 0]}>
      {LAYER_CONFIGS.map((layer, idx) => (
        <mesh
          key={layer.id}
          ref={(el) => {
            slabsRef.current[idx] = el;
          }}
        >
          <boxGeometry args={[2.8, 0.28, 1.9]} />
          <meshStandardMaterial
            color={layer.color}
            roughness={0.45}
            metalness={0.08}
          />
          <lineSegments geometry={edgeGeo}>
            <lineBasicMaterial color={layer.edge} transparent opacity={0.45} />
          </lineSegments>
        </mesh>
      ))}
    </group>
  );
}
