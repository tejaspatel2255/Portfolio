"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import {
  contactProgressRef,
  flowProgressRef,
  getActiveLayer,
  layerProjectionRef,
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
const SLAB_W = 2.15;
const SLAB_H = 0.21;
const SLAB_D = 1.45;
const FOV_DEG = 40;
const TAN_HALF_FOV = Math.tan(THREE.MathUtils.degToRad(FOV_DEG / 2));

const SLAB_CORNERS = [
  new THREE.Vector3(-SLAB_W / 2, 0, -SLAB_D / 2),
  new THREE.Vector3(SLAB_W / 2, 0, -SLAB_D / 2),
  new THREE.Vector3(-SLAB_W / 2, 0, SLAB_D / 2),
  new THREE.Vector3(SLAB_W / 2, 0, SLAB_D / 2),
];

export function ProductLayers3D() {
  const groupRef = useRef<THREE.Group>(null);
  const slabsRef = useRef<(THREE.Mesh | null)[]>([]);
  const matsRef = useRef<(THREE.MeshStandardMaterial | null)[]>([]);
  const dotGroupRef = useRef<THREE.Group>(null);
  const dotHaloMatRef = useRef<THREE.MeshBasicMaterial>(null);
  const railMeshRef = useRef<THREE.Mesh>(null);
  const railMatRef = useRef<THREE.MeshBasicMaterial>(null);
  const dotLightRef = useRef<THREE.PointLight>(null);

  const smoothGap = useRef(0.96);
  const smoothFlow = useRef(0);
  const smoothDotVis = useRef(0);
  const introElapsed = useRef(0);
  const floatClock = useRef(0);
  const smoothLookAt = useRef(new THREE.Vector3(0, 0, 0));
  const lookTarget = useMemo(() => new THREE.Vector3(), []);
  const projVec = useMemo(() => new THREE.Vector3(), []);

  const edgeGeo = useMemo(() => {
    const box = new THREE.BoxGeometry(SLAB_W, SLAB_H, SLAB_D);
    const edges = new THREE.EdgesGeometry(box);
    box.dispose();
    return edges;
  }, []);

  useEffect(() => {
    return () => {
      edgeGeo.dispose();
    };
  }, [edgeGeo]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    introElapsed.current = Math.min(1.6, introElapsed.current + dt);
    floatClock.current += dt;
    const introT = introElapsed.current / 1.6;
    const introSpread = Math.pow(1 - introT, 3);

    const lp = THREE.MathUtils.clamp(layersProgressRef.current, 0, 1);
    const sp = THREE.MathUtils.clamp(scrollProgressRef.current, 0, 1);
    const fp = THREE.MathUtils.clamp(flowProgressRef.current, 0, 1);
    const cp = THREE.MathUtils.clamp(contactProgressRef.current, 0, 1);
    const activeIdx = getActiveLayer();

    const inBuild = lp > 0.01 && lp < 0.99 && sp < 0.78;
    const inContactZone = sp >= 0.72;
    const isHero = sp < 0.12 && !inBuild;
    const heroFloatWeight = isHero ? THREE.MathUtils.smoothstep(introT, 0.55, 1.0) : 0;
    const heroLoopFlow = (floatClock.current % 4) / 4;
    const heroActiveLayer = isHero && introT > 0.35 ? Math.min(3, Math.floor(heroLoopFlow * 4)) : -1;

    let spreadFactor = introSpread;
    if (inContactZone) {
      spreadFactor = (1 - THREE.MathUtils.smoothstep(cp, 0.06, 0.9)) * 0.56;
    } else if (inBuild) {
      const enter = THREE.MathUtils.smoothstep(lp, 0.01, 0.14);
      const tail = 1 - THREE.MathUtils.smoothstep(lp, 0.9, 1.0) * 0.44;
      spreadFactor = enter * tail;
    }

    const targetGap = THREE.MathUtils.lerp(0.3, 0.98, spreadFactor);
    const damp = 1 - Math.exp(-8 * dt);
    smoothGap.current = THREE.MathUtils.lerp(smoothGap.current, targetGap, damp);
    smoothFlow.current = THREE.MathUtils.lerp(smoothFlow.current, fp, damp);

    const aspect = state.size.width / Math.max(1, state.size.height);
    const reqWorldW = 2.57 / 0.52;
    const reqWorldH = 3.72 / 0.68;
    const camZForWidth = reqWorldW / (2 * TAN_HALF_FOV * Math.max(0.35, aspect));
    const camZForHeight = reqWorldH / (2 * TAN_HALF_FOV);
    const targetCamZ = Math.max(camZForWidth, camZForHeight, 7.6);
    const visibleWorldW = 2 * targetCamZ * TAN_HALF_FOV * aspect;

    const groupX = -0.17 * visibleWorldW;
    if (groupRef.current) {
      groupRef.current.position.x = THREE.MathUtils.lerp(
        groupRef.current.position.x,
        groupX,
        damp
      );

      const tiltY = isHero ? pointerRef.current.x * 0.14 : 0;
      const tiltX = isHero ? pointerRef.current.y * 0.08 : 0;
      const idleRock = Math.sin(floatClock.current * 0.95) * 0.018 * heroFloatWeight;

      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        -0.46 + tiltY + idleRock,
        damp
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        0.22 + tiltX,
        damp
      );
    }

    // Update camera to turn slightly toward active layer in How I build
    const hasActiveInBuild = inBuild && activeIdx >= 0 && activeIdx < 4;
    const activeSlabY = hasActiveInBuild
      ? (1.5 - activeIdx) * smoothGap.current + 0.08
      : 0;
    const camTargetX = hasActiveInBuild ? 0.28 : 0;
    const camTargetY = 0.26 + (hasActiveInBuild ? activeSlabY * 0.2 : 0);

    state.camera.position.x = THREE.MathUtils.lerp(
      state.camera.position.x,
      camTargetX,
      damp
    );
    state.camera.position.y = THREE.MathUtils.lerp(
      state.camera.position.y,
      camTargetY,
      damp
    );
    state.camera.position.z = THREE.MathUtils.lerp(
      state.camera.position.z,
      targetCamZ,
      damp
    );

    if (hasActiveInBuild) {
      lookTarget.set(groupX * 0.12, activeSlabY * 0.45 + 0.06, 0.14);
    } else {
      lookTarget.set(0, 0.04, 0);
    }
    smoothLookAt.current.lerp(lookTarget, damp);
    state.camera.lookAt(smoothLookAt.current);

    // Animate each slab (progressive intro cascade + gentle hero float + pointer parallax depth)
    slabsRef.current.forEach((mesh, idx) => {
      if (!mesh) return;
      const offset = 1.5 - idx;
      const isHighlighted =
        (activeIdx === idx && inBuild) || (isHero && heroActiveLayer === idx);

      const floatWave =
        Math.sin(floatClock.current * 1.15 + idx * 0.65) * 0.018 * heroFloatWeight;
      const layerCascade = !inBuild && !inContactZone
        ? Math.pow(
            1 - THREE.MathUtils.clamp((introElapsed.current - idx * 0.08) / 1.25, 0, 1),
            3
          ) * 0.16
        : 0;
      const parallaxZ = isHero
        ? pointerRef.current.x * 0.045 * offset * heroFloatWeight
        : 0;

      mesh.position.y = THREE.MathUtils.lerp(
        mesh.position.y,
        offset * smoothGap.current + floatWave + layerCascade,
        damp
      );
      mesh.position.z = THREE.MathUtils.lerp(
        mesh.position.z,
        isHighlighted ? 0.26 : parallaxZ,
        damp
      );
      const targetScale = isHighlighted ? 1.035 : 1.0;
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

    // Update traveling glowing dot (Interface -> API -> AI -> Database)
    const targetDotVis =
      (inBuild && lp > 0.04 && lp < 0.96) || (isHero && introT > 0.35) ? 1 : 0;
    smoothDotVis.current = THREE.MathUtils.lerp(
      smoothDotVis.current,
      targetDotVis,
      damp
    );
    const dotVis = smoothDotVis.current;
    const activeFlow = isHero ? heroLoopFlow : smoothFlow.current;

    if (dotGroupRef.current) {
      dotGroupRef.current.visible = dotVis > 0.02;
      const dotY = (1.5 - activeFlow * 3) * smoothGap.current;
      const nearestIdx = Math.round(
        THREE.MathUtils.clamp(activeFlow * 3, 0, 3)
      );
      const nearestMesh = slabsRef.current[nearestIdx];
      const frontOffset = (nearestMesh ? nearestMesh.position.z : 0) + SLAB_D / 2 + 0.14;
      dotGroupRef.current.position.set(-0.76, dotY, frontOffset);
      dotGroupRef.current.scale.setScalar(Math.max(0.01, dotVis));
    }
    if (dotHaloMatRef.current) {
      dotHaloMatRef.current.opacity = 0.45 * dotVis;
    }
    if (dotLightRef.current) {
      dotLightRef.current.intensity = 1.2 * dotVis;
    }
    if (railMeshRef.current && railMatRef.current) {
      railMeshRef.current.visible = dotVis > 0.02;
      railMeshRef.current.position.set(-0.76, 0, SLAB_D / 2 + 0.12);
      railMeshRef.current.scale.y = Math.max(0.1, 3 * smoothGap.current);
      railMatRef.current.opacity = 0.28 * dotVis;
    }

    // Update world matrices once and project exact 2D coordinates for labels & connector line
    state.camera.updateMatrixWorld();
    if (groupRef.current) {
      groupRef.current.updateWorldMatrix(true, true);
    }

    const w = state.size.width;
    const h = state.size.height;
    layerProjectionRef.width = w;
    layerProjectionRef.height = h;

    slabsRef.current.forEach((mesh, idx) => {
      if (!mesh) return;
      let minX = Infinity;
      let minXY = h / 2;
      let maxX = -Infinity;
      let maxXY = h / 2;

      for (let i = 0; i < SLAB_CORNERS.length; i++) {
        projVec
          .copy(SLAB_CORNERS[i])
          .applyMatrix4(mesh.matrixWorld)
          .project(state.camera);
        const sx = (projVec.x * 0.5 + 0.5) * w;
        const sy = (-projVec.y * 0.5 + 0.5) * h;
        if (sx < minX) {
          minX = sx;
          minXY = sy;
        }
        if (sx > maxX) {
          maxX = sx;
          maxXY = sy;
        }
      }

      projVec.set(0, 0, 0).applyMatrix4(mesh.matrixWorld).project(state.camera);
      const centerY = (-projVec.y * 0.5 + 0.5) * h;

      layerProjectionRef.slabs[idx] = {
        leftX: minX,
        leftY: minXY,
        rightX: maxX,
        rightY: maxXY,
        centerY,
      };
    });
  });

  return (
    <group ref={groupRef} position={[-0.75, 0.08, 0]}>
      {BASE_LAYERS.map((layer, idx) => (
        <mesh
          key={layer.id}
          castShadow
          receiveShadow
          ref={(el) => {
            slabsRef.current[idx] = el;
          }}
        >
          <boxGeometry args={[SLAB_W, SLAB_H, SLAB_D]} />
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

      {/* Subtle spine rail connecting Interface > API > AI > Database */}
      <mesh ref={railMeshRef} visible={false}>
        <cylinderGeometry args={[0.007, 0.007, 1, 8]} />
        <meshBasicMaterial
          ref={railMatRef}
          color="#2743E3"
          transparent
          opacity={0}
          depthWrite={false}
        />
      </mesh>

      {/* Traveling glowing signal dot */}
      <group ref={dotGroupRef} visible={false}>
        <mesh>
          <sphereGeometry args={[0.055, 20, 20]} />
          <meshBasicMaterial color="#FFFFFF" />
        </mesh>
        <mesh>
          <sphereGeometry args={[0.135, 20, 20]} />
          <meshBasicMaterial
            ref={dotHaloMatRef}
            color="#2743E3"
            transparent
            opacity={0}
            depthWrite={false}
          />
        </mesh>
        <pointLight ref={dotLightRef} color="#2743E3" intensity={0} distance={2.2} />
      </group>
    </group>
  );
}
