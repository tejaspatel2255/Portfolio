"use client";

import React, { useSyncExternalStore } from "react";
import { Canvas } from "@react-three/fiber";
import { EffectComposer, Bloom } from "@react-three/postprocessing";
import { CameraRig } from "./CameraRig";
import { DataPacket } from "./DataPacket";
import { FlagshipWorlds } from "./worlds/FlagshipWorlds";
import { NetworkNodes } from "./NetworkNodes";

function subscribe() {
  return () => {};
}

function getClient3DSupport(): boolean {
  if (typeof window === "undefined") return false;
  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;
  if (reducedMotion) return false;
  try {
    const canvas = document.createElement("canvas");
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext("webgl") || canvas.getContext("experimental-webgl"))
    );
  } catch {
    return false;
  }
}

export function SystemCanvas() {
  const canRender3D = useSyncExternalStore(
    subscribe,
    getClient3DSupport,
    () => false
  );

  if (!canRender3D) {
    return (
      <div
        aria-hidden="true"
        className="fixed inset-0 z-0 pointer-events-none bg-black"
      >
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "radial-gradient(circle at 50% 45%, rgba(61, 245, 197, 0.18), transparent 55%)",
          }}
        />
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none bg-black"
    >
      <Canvas
        camera={{ position: [0, 0, 10], fov: 50, near: 0.1, far: 160 }}
        dpr={[1, 1.5]}
        gl={{ antialias: false, powerPreference: "high-performance" }}
      >
        <color attach="background" args={["#000000"]} />
        <fog attach="fog" args={["#000000", 12, 55]} />
        <CameraRig />
        <DataPacket />
        <FlagshipWorlds />
        <NetworkNodes />
        <EffectComposer>
          <Bloom
            intensity={0.45}
            luminanceThreshold={0.4}
            luminanceSmoothing={0.9}
          />
        </EffectComposer>
      </Canvas>
    </div>
  );
}
