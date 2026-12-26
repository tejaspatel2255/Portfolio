"use client";

import React, { createContext, useCallback, useContext, useState } from "react";
import { playSystemTone } from "@/lib/sound";

export type AudienceMode = "exploring" | "hiring" | "client";

export type DemoId =
  | "erp-nexus"
  | "screenguard"
  | "paper-trading"
  | "crisisswarm";

interface AudienceContextValue {
  mode: AudienceMode;
  setMode: (mode: AudienceMode) => void;
  triedDemos: DemoId[];
  markDemoTried: (id: DemoId) => void;
  soundEnabled: boolean;
  toggleSound: () => void;
}

const AudienceContext = createContext<AudienceContextValue>({
  mode: "exploring",
  setMode: () => {},
  triedDemos: [],
  markDemoTried: () => {},
  soundEnabled: false,
  toggleSound: () => {},
});

export function AudienceProvider({ children }: { children: React.ReactNode }) {
  const [mode, setModeState] = useState<AudienceMode>("exploring");
  const [triedDemos, setTriedDemos] = useState<DemoId[]>([]);
  const [soundEnabled, setSoundEnabled] = useState(false);

  const setMode = useCallback(
    (next: AudienceMode) => {
      setModeState(next);
      if (soundEnabled) playSystemTone(620, 0.05);
    },
    [soundEnabled]
  );

  const markDemoTried = useCallback(
    (id: DemoId) => {
      setTriedDemos((prev) => (prev.includes(id) ? prev : [...prev, id]));
      if (soundEnabled) playSystemTone(740, 0.06);
    },
    [soundEnabled]
  );

  const toggleSound = useCallback(() => {
    setSoundEnabled((prev) => {
      const next = !prev;
      if (next) playSystemTone(520, 0.07);
      return next;
    });
  }, []);

  return (
    <AudienceContext.Provider
      value={{
        mode,
        setMode,
        triedDemos,
        markDemoTried,
        soundEnabled,
        toggleSound,
      }}
    >
      {children}
    </AudienceContext.Provider>
  );
}

export function useAudience() {
  return useContext(AudienceContext);
}
