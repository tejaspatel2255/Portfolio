"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { requestProgressRef } from "@/lib/scrollProgress";

const DESKTOP_GRID = { cols: 5, rows: 4, slices: 18 };
const MOBILE_GRID = { cols: 3, rows: 3, slices: 10 };
const SPACING_X = 4.2;
const SPACING_Y = 3.2;
const SPACING_Z = 6.2;

const ORIGIN = new THREE.Vector3(0, 0.4, 14);

const lineVertexShader = /* glsl */ `
  varying vec3 vWorldPos;
  void main() {
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldPos = wp.xyz;
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`;

const lineFragmentShader = /* glsl */ `
  uniform float uPulse;
  uniform vec3 uOrigin;
  uniform vec3 uAccent;
  uniform vec3 uDim;
  varying vec3 vWorldPos;

  void main() {
    float dist = distance(vWorldPos, uOrigin);
    float waveRadius = mix(-2.0, 42.0, uPulse);
    float lit = 1.0 - smoothstep(waveRadius - 6.0, waveRadius + 2.0, dist);
    float activeGlow = lit * smoothstep(0.02, 0.18, uPulse);

    vec3 color = mix(uDim, uAccent, activeGlow * 0.85);
    float alpha = mix(0.045, 0.38, activeGlow);
    gl_FragColor = vec4(color, alpha);
  }
`;

export function SystemGrid({ isMobile = false }: { isMobile?: boolean }) {
  const instancedRef = useRef<THREE.InstancedMesh>(null);
  const nodeMatRef = useRef<THREE.MeshBasicMaterial>(null);
  const { cols, rows, slices } = isMobile ? MOBILE_GRID : DESKTOP_GRID;

  const { nodeMatrices, lineGeometry, count, lineMaterial } = useMemo(() => {
    const matrices: THREE.Matrix4[] = [];
    const linePoints: number[] = [];
    const dummy = new THREE.Object3D();

    const getPos = (
      ix: number,
      iy: number,
      iz: number
    ): [number, number, number] => [
      (ix - (cols - 1) / 2) * SPACING_X,
      (iy - (rows - 1) / 2) * SPACING_Y,
      20 - iz * SPACING_Z,
    ];

    for (let iz = 0; iz < slices; iz++) {
      for (let iy = 0; iy < rows; iy++) {
        for (let ix = 0; ix < cols; ix++) {
          const [x, y, z] = getPos(ix, iy, iz);
          dummy.position.set(x, y, z);
          dummy.scale.setScalar(1);
          dummy.updateMatrix();
          matrices.push(dummy.matrix.clone());

          if (ix < cols - 1) {
            const [nx, ny, nz] = getPos(ix + 1, iy, iz);
            linePoints.push(x, y, z, nx, ny, nz);
          }
          if (iy < rows - 1) {
            const [nx, ny, nz] = getPos(ix, iy + 1, iz);
            linePoints.push(x, y, z, nx, ny, nz);
          }
          if (iz < slices - 1) {
            const [nx, ny, nz] = getPos(ix, iy, iz + 1);
            linePoints.push(x, y, z, nx, ny, nz);
          }
        }
      }
    }

    const geom = new THREE.BufferGeometry();
    geom.setAttribute(
      "position",
      new THREE.Float32BufferAttribute(linePoints, 3)
    );

    const mat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      uniforms: {
        uPulse: { value: 0 },
        uOrigin: { value: ORIGIN },
        uAccent: { value: new THREE.Color("#3DF5C5") },
        uDim: { value: new THREE.Color("#8A8F98") },
      },
      vertexShader: lineVertexShader,
      fragmentShader: lineFragmentShader,
    });

    return {
      nodeMatrices: matrices,
      lineGeometry: geom,
      count: matrices.length,
      lineMaterial: mat,
    };
  }, [cols, rows, slices]);

  useEffect(() => {
    const mesh = instancedRef.current;
    if (!mesh) return;
    const accent = new THREE.Color("#3DF5C5");
    const muted = new THREE.Color("#8A8F98");

    nodeMatrices.forEach((mat, idx) => {
      mesh.setMatrixAt(idx, mat);
      mesh.setColorAt(idx, idx % 6 === 0 ? accent : muted);
    });
    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  }, [nodeMatrices]);

  useFrame((_, delta) => {
    const targetPulse = THREE.MathUtils.clamp(requestProgressRef.current, 0, 1);
    const damp = 1 - Math.exp(-8 * Math.min(delta, 0.05));
    lineMaterial.uniforms.uPulse.value = THREE.MathUtils.lerp(
      lineMaterial.uniforms.uPulse.value,
      targetPulse,
      damp
    );

    if (nodeMatRef.current) {
      nodeMatRef.current.opacity = THREE.MathUtils.lerp(
        0.16,
        0.68,
        lineMaterial.uniforms.uPulse.value
      );
    }
  });

  return (
    <group>
      <instancedMesh ref={instancedRef} args={[undefined, undefined, count]}>
        <boxGeometry args={[0.065, 0.065, 0.065]} />
        <meshBasicMaterial ref={nodeMatRef} transparent opacity={0.16} />
      </instancedMesh>

      <lineSegments geometry={lineGeometry} material={lineMaterial} />
    </group>
  );
}
