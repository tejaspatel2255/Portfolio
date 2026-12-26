"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { stackProgressRef } from "@/lib/scrollProgress";
import { skillLayers } from "@/data/skills";

export function StackLayers3D() {
  const groupRef = useRef<THREE.Group>(null);
  const slabsRef = useRef<(THREE.Mesh | null)[]>([]);

  const layerCount = skillLayers.length;
  const edgeGeo = useMemo(
    () => new THREE.EdgesGeometry(new THREE.BoxGeometry(3.2, 0.14, 1.8)),
    []
  );

  useFrame((state) => {
    const p = THREE.MathUtils.clamp(stackProgressRef.current, 0, 1);
    const sep = THREE.MathUtils.lerp(0.24, 0.78, Math.sin(p * Math.PI));

    slabsRef.current.forEach((mesh, idx) => {
      if (!mesh) return;
      const centered = idx - (layerCount - 1) / 2;
      mesh.position.y = -centered * sep;
    });

    if (groupRef.current) {
      groupRef.current.rotation.y =
        -0.35 + Math.sin(state.clock.elapsedTime * 0.25) * 0.12;
      groupRef.current.rotation.x = 0.22;
    }
  });

  return (
    <group ref={groupRef} position={[2.2, 0.1, -50]}>
      {skillLayers.map((layer, idx) => (
        <mesh
          key={layer.id}
          ref={(el) => {
            slabsRef.current[idx] = el;
          }}
        >
          <boxGeometry args={[3.2, 0.14, 1.8]} />
          <meshBasicMaterial
            color={idx % 2 === 0 ? "#3DF5C5" : "#8A8F98"}
            transparent
            opacity={0.08}
          />
          <lineSegments geometry={edgeGeo}>
            <lineBasicMaterial
              color={idx % 2 === 0 ? "#3DF5C5" : "#F5F5F5"}
              transparent
              opacity={idx % 2 === 0 ? 0.65 : 0.35}
            />
          </lineSegments>
        </mesh>
      ))}
    </group>
  );
}
