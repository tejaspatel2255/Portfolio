"use client";

import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";

const COLS = 5;
const ROWS = 4;
const SLICES = 18;
const SPACING_X = 4.2;
const SPACING_Y = 3.2;
const SPACING_Z = 6.2;

export function SystemGrid() {
  const instancedRef = useRef<THREE.InstancedMesh>(null);

  const { nodeMatrices, lineGeometry, count } = useMemo(() => {
    const matrices: THREE.Matrix4[] = [];
    const linePoints: number[] = [];
    const dummy = new THREE.Object3D();

    const getPos = (ix: number, iy: number, iz: number): [number, number, number] => [
      (ix - (COLS - 1) / 2) * SPACING_X,
      (iy - (ROWS - 1) / 2) * SPACING_Y,
      20 - iz * SPACING_Z,
    ];

    for (let iz = 0; iz < SLICES; iz++) {
      for (let iy = 0; iy < ROWS; iy++) {
        for (let ix = 0; ix < COLS; ix++) {
          const [x, y, z] = getPos(ix, iy, iz);
          dummy.position.set(x, y, z);
          dummy.scale.setScalar(1);
          dummy.updateMatrix();
          matrices.push(dummy.matrix.clone());

          // Connect along X
          if (ix < COLS - 1) {
            const [nx, ny, nz] = getPos(ix + 1, iy, iz);
            linePoints.push(x, y, z, nx, ny, nz);
          }
          // Connect along Y
          if (iy < ROWS - 1) {
            const [nx, ny, nz] = getPos(ix, iy + 1, iz);
            linePoints.push(x, y, z, nx, ny, nz);
          }
          // Connect along Z
          if (iz < SLICES - 1) {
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

    return {
      nodeMatrices: matrices,
      lineGeometry: geom,
      count: matrices.length,
    };
  }, []);

  useEffect(() => {
    const mesh = instancedRef.current;
    if (!mesh) return;
    const accent = new THREE.Color("#3DF5C5");
    const muted = new THREE.Color("#8A8F98");

    nodeMatrices.forEach((mat, idx) => {
      mesh.setMatrixAt(idx, mat);
      mesh.setColorAt(idx, idx % 7 === 0 ? accent : muted);
    });
    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  }, [nodeMatrices]);

  return (
    <group>
      <instancedMesh ref={instancedRef} args={[undefined, undefined, count]}>
        <boxGeometry args={[0.06, 0.06, 0.06]} />
        <meshBasicMaterial transparent opacity={0.55} />
      </instancedMesh>

      <lineSegments geometry={lineGeometry}>
        <lineBasicMaterial color="#F5F5F5" transparent opacity={0.075} />
      </lineSegments>
    </group>
  );
}
