"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useAudience } from "@/components/ui/AudienceContext";
import { flagshipProjects, type FlagshipProject } from "@/data/projects";
import { flagshipProgressRefs } from "@/lib/scrollProgress";

const SLOT_POSITIONS: [number, number, number][] = [
  [2.1, 0.2, -2],
  [-1.9, 0.1, -13],
  [2.1, 0.1, -24],
  [-1.9, 0.2, -36],
];

/** Floating 3D screen showing a real captured WebP screenshot (never a fake dashboard) */
function FloatingScreen({
  screenshotUrl,
  position,
}: {
  screenshotUrl?: string;
  position: [number, number, number];
}) {
  const [texture, setTexture] = useState<THREE.Texture | null>(null);
  const borderGeo = useMemo(
    () => new THREE.EdgesGeometry(new THREE.PlaneGeometry(3.0, 1.88)),
    []
  );

  useEffect(() => {
    if (!screenshotUrl) return;
    let active = true;
    const loader = new THREE.TextureLoader();
    loader.load(
      screenshotUrl,
      (tex) => {
        if (!active) {
          tex.dispose();
          return;
        }
        tex.colorSpace = THREE.SRGBColorSpace;
        setTexture(tex);
      },
      undefined,
      () => {
        if (active) setTexture(null);
      }
    );
    return () => {
      active = false;
    };
  }, [screenshotUrl]);

  return (
    <group position={position}>
      {texture ? (
        <mesh>
          <planeGeometry args={[3.0, 1.88]} />
          <meshBasicMaterial map={texture} transparent opacity={0.92} />
        </mesh>
      ) : (
        <mesh>
          <planeGeometry args={[3.0, 1.88]} />
          <meshBasicMaterial color="#0A0A0C" transparent opacity={0.45} />
        </mesh>
      )}
      <lineSegments geometry={borderGeo}>
        <lineBasicMaterial color="#3DF5C5" transparent opacity={0.65} />
      </lineSegments>
    </group>
  );
}

/** 1. ERP Nexus: 13 module blocks fly in and lock into one connected structure */
function ErpWorld({
  position,
  project,
}: {
  position: [number, number, number];
  project: FlagshipProject;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const blocksRef = useRef<(THREE.Mesh | null)[]>([]);
  const linesMatRef = useRef<THREE.LineBasicMaterial>(null);

  const { starts, targets, lineGeo } = useMemo(() => {
    const startPts: THREE.Vector3[] = [];
    const targetPts: THREE.Vector3[] = [];
    const lineCoords: number[] = [];

    // 13 modules: 1 central core + 12 surrounding locked nodes
    for (let i = 0; i < 13; i++) {
      const angle = (i / 12) * Math.PI * 2;
      const scatterR = 3.6 + (i % 3) * 0.9;
      startPts.push(
        new THREE.Vector3(
          Math.cos(angle) * scatterR,
          ((i % 5) - 2) * 1.1,
          Math.sin(angle) * scatterR
        )
      );

      if (i === 0) {
        targetPts.push(new THREE.Vector3(0, 0, 0));
      } else {
        const ringR = i <= 6 ? 0.95 : 1.55;
        const yOff = i <= 6 ? 0.45 : -0.45;
        targetPts.push(
          new THREE.Vector3(
            Math.cos(angle) * ringR,
            yOff,
            Math.sin(angle) * ringR
          )
        );
        lineCoords.push(0, 0, 0, targetPts[i].x, targetPts[i].y, targetPts[i].z);
      }
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute(
      "position",
      new THREE.Float32BufferAttribute(lineCoords, 3)
    );
    return { starts: startPts, targets: targetPts, lineGeo: geo };
  }, []);

  useFrame((state, delta) => {
    const p = THREE.MathUtils.clamp(flagshipProgressRefs[project.id] ?? 0, 0, 1);
    const lockT = THREE.MathUtils.smoothstep(p, 0.08, 0.85);

    blocksRef.current.forEach((mesh, idx) => {
      if (!mesh) return;
      mesh.position.lerpVectors(starts[idx], targets[idx], lockT);
      mesh.rotation.y += delta * (idx === 0 ? 0.4 : 0.2);
    });

    if (linesMatRef.current) {
      linesMatRef.current.opacity = THREE.MathUtils.lerp(0.04, 0.65, lockT);
    }

    if (groupRef.current) {
      groupRef.current.rotation.y =
        Math.sin(state.clock.elapsedTime * 0.25) * 0.2;
    }
  });

  return (
    <group position={position}>
      <group ref={groupRef}>
        {targets.map((_, idx) => (
          <mesh
            key={idx}
            ref={(el) => {
              blocksRef.current[idx] = el;
            }}
          >
            <boxGeometry args={idx === 0 ? [0.65, 0.65, 0.65] : [0.34, 0.34, 0.34]} />
            <meshBasicMaterial
              color={idx % 3 === 0 ? "#3DF5C5" : "#F5F5F5"}
              wireframe
              transparent
              opacity={idx === 0 ? 0.9 : 0.65}
            />
          </mesh>
        ))}
        <lineSegments geometry={lineGeo}>
          <lineBasicMaterial ref={linesMatRef} color="#3DF5C5" transparent opacity={0.1} />
        </lineSegments>
      </group>
      <FloatingScreen screenshotUrl={project.screenshotUrl} position={[0, -1.75, 0.5]} />
    </group>
  );
}

/** 2. ScreenGuard: scanning beam passes across Observe/Verify/Decide/Act and stops on a wrong step */
function ScreenGuardWorld({
  position,
  project,
}: {
  position: [number, number, number];
  project: FlagshipProject;
}) {
  const beamRef = useRef<THREE.Mesh>(null);
  const stopBarRef = useRef<THREE.Mesh>(null);
  const stopMatRef = useRef<THREE.MeshBasicMaterial>(null);

  const stageBoxes = useMemo(() => [-0.9, -0.3, 0.3, 0.9], []);

  useFrame(() => {
    const p = THREE.MathUtils.clamp(flagshipProgressRefs[project.id] ?? 0, 0, 1);
    // Beam sweeps top (+0.85) down to wrong step (-0.42) and halts
    const sweepT = THREE.MathUtils.clamp(p / 0.78, 0, 1);
    const beamY = THREE.MathUtils.lerp(0.85, -0.42, sweepT);

    if (beamRef.current) {
      beamRef.current.position.y = beamY;
    }

    const stopped = p >= 0.72;
    if (stopBarRef.current && stopMatRef.current) {
      stopMatRef.current.opacity = stopped ? 0.85 : 0.15;
    }
  });

  return (
    <group position={position}>
      <FloatingScreen screenshotUrl={project.screenshotUrl} position={[0, 0, 0]} />

      {/* 4 Stage indicator nodes along top: Observe, Verify, Decide, Act */}
      {stageBoxes.map((x, idx) => (
        <mesh key={idx} position={[x, 1.18, 0.05]}>
          <boxGeometry args={[0.28, 0.12, 0.05]} />
          <meshBasicMaterial
            color={idx === 3 ? "#EF4444" : "#3DF5C5"}
            wireframe
            transparent
            opacity={0.7}
          />
        </mesh>
      ))}

      {/* Scanning beam */}
      <mesh ref={beamRef} position={[0, 0.85, 0.08]}>
        <boxGeometry args={[2.9, 0.045, 0.04]} />
        <meshBasicMaterial color="#3DF5C5" transparent opacity={0.9} />
      </mesh>

      {/* Wrong-step STOP marker */}
      <mesh ref={stopBarRef} position={[0, -0.42, 0.06]}>
        <boxGeometry args={[2.5, 0.18, 0.02]} />
        <meshBasicMaterial
          ref={stopMatRef}
          color="#EF4444"
          wireframe
          transparent
          opacity={0.15}
        />
      </mesh>
    </group>
  );
}

/** 3. Paper Trading: illustrative 3D candlestick landscape ending on Buy/Hold/Sell */
function TradingWorld({
  position,
  project,
}: {
  position: [number, number, number];
  project: FlagshipProject;
}) {
  const landscapeRef = useRef<THREE.Group>(null);
  const buyRef = useRef<THREE.Mesh>(null);

  const candles = useMemo(
    () =>
      Array.from({ length: 16 }, (_, i) => ({
        x: (i - 7.5) * 0.42,
        y: Math.sin(i * 0.65) * 0.35,
        h: 0.45 + ((i * 5) % 4) * 0.28,
        bullish: i % 3 !== 1,
      })),
    []
  );

  useFrame(() => {
    const p = THREE.MathUtils.clamp(flagshipProgressRefs[project.id] ?? 0, 0, 1);
    if (landscapeRef.current) {
      // Fly across the candlestick landscape
      landscapeRef.current.position.x = THREE.MathUtils.lerp(1.4, -1.4, p);
    }
    if (buyRef.current) {
      const pulse = p > 0.7 ? 1.25 : 0.9;
      buyRef.current.scale.setScalar(pulse);
    }
  });

  return (
    <group position={position}>
      <group ref={landscapeRef} position={[0, 0.7, 0]}>
        {candles.map((c, idx) => (
          <group key={idx} position={[c.x, c.y, 0]}>
            <mesh>
              <boxGeometry args={[0.16, c.h, 0.16]} />
              <meshBasicMaterial
                color={c.bullish ? "#3DF5C5" : "#8A8F98"}
                wireframe
                transparent
                opacity={c.bullish ? 0.8 : 0.45}
              />
            </mesh>
            <mesh>
              <boxGeometry args={[0.02, c.h + 0.38, 0.02]} />
              <meshBasicMaterial
                color={c.bullish ? "#3DF5C5" : "#8A8F98"}
                transparent
                opacity={0.5}
              />
            </mesh>
          </group>
        ))}
      </group>

      {/* Buy / Hold / Sell signal triad */}
      <group position={[0, -0.35, 0.2]}>
        <mesh ref={buyRef} position={[-0.9, 0, 0]}>
          <octahedronGeometry args={[0.22, 0]} />
          <meshBasicMaterial color="#3DF5C5" wireframe />
        </mesh>
        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[0.28, 0.28, 0.28]} />
          <meshBasicMaterial color="#8A8F98" wireframe transparent opacity={0.5} />
        </mesh>
        <mesh position={[0.9, 0, 0]}>
          <octahedronGeometry args={[0.22, 0]} />
          <meshBasicMaterial color="#8A8F98" wireframe transparent opacity={0.35} />
        </mesh>
      </group>

      <FloatingScreen screenshotUrl={project.screenshotUrl} position={[0, -1.65, 0.3]} />
    </group>
  );
}

/** 4. Blazze Overseas: point-cloud globe + 4 spice/grain category clusters (no unconfirmed export arcs) */
function BlazzeWorld({
  position,
  project,
  isMobile,
}: {
  position: [number, number, number];
  project: FlagshipProject;
  isMobile: boolean;
}) {
  const globeRef = useRef<THREE.Points>(null);
  const clustersRef = useRef<THREE.Group>(null);

  const { globeGeo, clusterPositions } = useMemo(() => {
    const count = isMobile ? 140 : 360;
    const pts = new Float32Array(count * 3);
    const phi = Math.PI * (3 - Math.sqrt(5));

    for (let i = 0; i < count; i++) {
      const y = 1 - (i / (count - 1)) * 2;
      const radius = Math.sqrt(1 - y * y);
      const theta = phi * i;
      pts[i * 3] = Math.cos(theta) * radius * 1.15;
      pts[i * 3 + 1] = y * 1.15;
      pts[i * 3 + 2] = Math.sin(theta) * radius * 1.15;
    }

    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(pts, 3));

    const clusters: [number, number, number][] = [
      [1.75, 0.65, 0.2],
      [-1.75, 0.65, -0.2],
      [1.55, -0.65, -0.3],
      [-1.55, -0.65, 0.3],
    ];

    return { globeGeo: g, clusterPositions: clusters };
  }, [isMobile]);

  useFrame((_, delta) => {
    const p = THREE.MathUtils.clamp(flagshipProgressRefs[project.id] ?? 0, 0, 1);
    if (globeRef.current) {
      globeRef.current.rotation.y += delta * 0.18 + p * 0.005;
    }
    if (clustersRef.current) {
      clustersRef.current.rotation.y -= delta * 0.22;
    }
  });

  return (
    <group position={position}>
      <group position={[0, 0.55, 0]}>
        <points ref={globeRef} geometry={globeGeo}>
          <pointsMaterial color="#F5F5F5" size={0.04} transparent opacity={0.55} />
        </points>
        <group ref={clustersRef}>
          {clusterPositions.map((pos, idx) => (
            <group key={idx} position={pos}>
              {[0, 1, 2, 3, 4].map((gIdx) => (
                <mesh
                  key={gIdx}
                  position={[
                    Math.cos(gIdx * 1.3) * 0.2,
                    Math.sin(gIdx * 1.7) * 0.18,
                    Math.sin(gIdx * 0.9) * 0.15,
                  ]}
                >
                  <dodecahedronGeometry args={[0.075, 0]} />
                  <meshBasicMaterial
                    color={idx % 2 === 0 ? "#3DF5C5" : "#F5F5F5"}
                    wireframe
                  />
                </mesh>
              ))}
            </group>
          ))}
        </group>
      </group>

      <FloatingScreen screenshotUrl={project.screenshotUrl} position={[0, -1.55, 0.3]} />
    </group>
  );
}

export function FlagshipWorlds({ isMobile = false }: { isMobile?: boolean }) {
  const { mode } = useAudience();

  const ordered =
    mode === "client"
      ? [...flagshipProjects].sort(
          (a, b) => Number(!!b.isClientWork) - Number(!!a.isClientWork)
        )
      : flagshipProjects;

  return (
    <>
      {ordered.map((project, index) => {
        const pos = SLOT_POSITIONS[index] ?? [0, 0, -10 * index];
        if (project.worldType === "erp") {
          return <ErpWorld key={project.id} position={pos} project={project} />;
        }
        if (project.worldType === "screenguard") {
          return (
            <ScreenGuardWorld key={project.id} position={pos} project={project} />
          );
        }
        if (project.worldType === "trading") {
          return <TradingWorld key={project.id} position={pos} project={project} />;
        }
        return (
          <BlazzeWorld
            key={project.id}
            position={pos}
            project={project}
            isMobile={isMobile}
          />
        );
      })}
    </>
  );
}
