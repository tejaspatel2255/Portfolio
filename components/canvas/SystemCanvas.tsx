"use client";

import React, { useEffect, useState, useSyncExternalStore } from "react";
import { Canvas } from "@react-three/fiber";
import { EffectComposer, Bloom } from "@react-three/postprocessing";
import { useMediaQuery } from "@/lib/useMediaQuery";
import { CameraRig } from "./CameraRig";
import { DataPacket } from "./DataPacket";
import { SystemGrid } from "./SystemGrid";
import { FlagshipWorlds } from "./worlds/FlagshipWorlds";
import { StackLayers3D } from "./StackLayers3D";
import { DebugHud } from "./DebugHud";
import { StaticFallbackBackdrop } from "./StaticFallbackBackdrop";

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

export default function SystemCanvas() {
  const canRender3D = useSyncExternalStore(
    subscribe,
    getClient3DSupport,
    () => false
  );
  const isMobile = useMediaQuery("(max-width: 767px)");
  const [isHidden, setIsHidden] = useState(false);

  useEffect(() => {
    const onVisibilityChange = () => {
      setIsHidden(document.hidden);
    };
    document.addEventListener("visibilitychange", onVisibilityChange);
    return () => {
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, []);

  if (!canRender3D) {
    return (
      <>
        <StaticFallbackBackdrop />
        <DebugHud />
      </>
    );
  }

  return (
    <>
      <div
        aria-hidden="true"
        className="fixed inset-0 z-0 pointer-events-none bg-black"
      >
        <Canvas
          camera={{ position: [0, 0.4, 16], fov: 50, near: 0.1, far: 120 }}
          dpr={[1, 1.5]}
          frameloop={isHidden ? "never" : "always"}
          gl={{ antialias: false, powerPreference: "high-performance" }}
        >
          <color attach="background" args={["#000000"]} />
          <fog attach="fog" args={["#000000", 8, 42]} />
          <CameraRig />
          <SystemGrid isMobile={isMobile} />
          <FlagshipWorlds isMobile={isMobile} />
          <StackLayers3D />
          <DataPacket />
          {!isMobile && (
            <EffectComposer>
              <Bloom
                intensity={0.45}
                luminanceThreshold={0.4}
                luminanceSmoothing={0.9}
              />
            </EffectComposer>
          )}
        </Canvas>
      </div>
      <DebugHud />
    </>
  );
}
