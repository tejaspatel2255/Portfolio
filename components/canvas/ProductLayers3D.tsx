"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import {
  getActiveLayer,
  layersProgressRef,
  pointerRef,
  scrollProgressRef,
} from "@/lib/scrollProgress";

const BASE_LAYERS = [
  { id: "interface", baseColor: new THREE.Color("#EFECE4"), edge: "#111113" },
  { id: "api", baseColor: new THREE.Color("#E2DFD6"), edge: "#111113" },
  { id: "ai", baseColor: new THREE.Color("#D6D3C9"), edge: "#111113" },
  { id: "database", baseColor: new THREE.Color("#1E1F24"), edge: "#111113" },
];

const ACCENT_COLOR = new THREE.Color("#2743E3");

export function ProductLayers3D() {
  const groupRef = useRef<THREE.Group>(null);
  const slabsRef = useRef<(THREE.Mesh | null)[]>([]);
  const matsRef = useRef<(THREE.MeshStandardMaterial | null)[]>([]);
  const smoothGap = useRef(0.96);
  const introElapsed = useRef(0);

  const edgeGeo = useMemo(
    () => new THREE.EdgesGeometry(new THREE.BoxGeometry(2.7, 0.28, 1.85)),
    []
  );

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    introElapsed.current = Math.min(1.6, introElapsed.current + dt);
    const introT = introElapsed.current / 1.6;
    const introSpread = Math.pow(1 - introT, 3); // 1 -> 0 within 1.6s

    const lp = THREE.MathUtils.clamp(layersProgressRef.current, 0, 1);
    const sp = THREE.MathUtils.clamp(scrollProgressRef.current, 0, 1);
    const activeIdx = getActiveLayer();

    // Start spread apart & assemble within 2s -> Separate in How I build -> Reassemble at Contact
    const inBuild = lp > 0.02 && lp < 0.98 && sp < 0.86;
    const rejoin = sp >= 0.86 ? 1 - THREE.MathUtils.smoothstep(sp, 0.86, 0.95) : 1;
    const spreadFactor = inBuild ? Math.sin(lp * Math.PI) * rejoin : introSpread;
    const targetGap = THREE.MathUtils.lerp(0.31, 0.94, spreadFactor);

    const damp = 1 - Math.exp(-8 * dt);
    smoothGap.current = THREE.MathUtils.lerp(smoothGap.current, targetGap, damp);

    slabsRef.current.forEach((mesh, idx) => {
      if (!mesh) return;
      const offset = 1.5 - idx;
      const isHighlighted = activeIdx === idx && inBuild;

      mesh.position.y = THREE.MathUtils.lerp(
        mesh.position.y,
        offset * smoothGap.current,
        damp
      );
      mesh.position.z = THREE.MathUtils.lerp(
        mesh.position.z,
        isHighlighted ? 0.28 : 0,
        damp
      );
      const targetScale = isHighlighted ? 1.04 : 1.0;
      mesh.scale.setScalar(
        THREE.MathUtils.lerp(mesh.scale.x, targetScale, damp)
      );

      const mat = matsRef.current[idx];
      if (mat) {
        const targetColor = isHighlighted
          ? ACCENT_COLOR
          : BASE_LAYERS[idx].baseColor;
        mat.color.lerp(targetColor, damp);
      }
    });

    if (groupRef.current) {
      // Subtle pointer tilt while stacked in Hero
      const isHero = sp < 0.12 && !inBuild;
      const tiltY = isHero ? pointerRef.current.x * 0.16 : 0;
      const tiltX = isHero ? pointerRef.current.y * 0.09 : 0;

      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        -0.5 + tiltY,
        damp
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        0.28 + tiltX,
        damp
      );
    }
  });

  return (
    <group ref={groupRef} position={[-0.05, 0.1, 0]}>
      {BASE_LAYERS.map((layer, idx) => (
        <mesh
          key={layer.id}
          castShadow
          receiveShadow
          ref={(el) => {
            slabsRef.current[idx] = el;
          }}
        >
          <boxGeometry args={[2.7, 0.28, 1.85]} />
          <meshStandardMaterial
            ref={(el) => {
              matsRef.current[idx] = el;
            }}
            color={layer.baseColor}
            roughness={0.88}
            metalness={0.02}
          />
          <lineSegments geometry={edgeGeo}>
            <lineBasicMaterial color={layer.edge} transparent opacity={0.35} />
          </lineSegments>
        </mesh>
      ))}
    </group>
  );
}
