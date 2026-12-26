"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { scrollProgressRef } from "@/lib/scrollProgress";
import { createCameraCurve } from "./CameraRig";

const TRAIL_POINTS = 28;

export function DataPacket() {
  const curve = useMemo(() => createCameraCurve(), []);
  const packetRef = useRef<THREE.Group>(null);
  const coreRef = useRef<THREE.Mesh>(null);
  const ringRef = useRef<THREE.Mesh>(null);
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
      opacity: 0.7,
    });
    const line = new THREE.Line(geometry, material);
    return {
      trailLine: line,
      trailGeometry: geometry,
      trailPositions: positions,
    };
  }, []);

  useFrame((state, delta) => {
    const rawT = THREE.MathUtils.clamp(scrollProgressRef.current, 0, 1);
    const damp = 1 - Math.exp(-7 * Math.min(delta, 0.05));
    smoothProgress.current = THREE.MathUtils.lerp(
      smoothProgress.current,
      rawT,
      damp
    );

    // Lead the camera slightly ahead on the path
    const packetT = THREE.MathUtils.clamp(
      smoothProgress.current + 0.032,
      0.01,
      0.995
    );
    curve.getPointAt(packetT, packetPos);

    if (packetRef.current) {
      packetRef.current.position.copy(packetPos);
      packetRef.current.position.y +=
        Math.sin(state.clock.elapsedTime * 1.8) * 0.08;
    }

    if (coreRef.current) {
      coreRef.current.rotation.y += delta * 1.1;
      coreRef.current.rotation.x += delta * 0.5;
    }

    if (ringRef.current) {
      ringRef.current.rotation.z -= delta * 0.75;
      ringRef.current.rotation.x = Math.PI / 3;
    }

    // Update trail points behind the packet along the curve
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
      </group>
    </>
  );
}
