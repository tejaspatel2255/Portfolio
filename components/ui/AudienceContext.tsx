"use client";

import React, { createContext, useCallback, useContext, useState } from "react";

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
}

const AudienceContext = createContext<AudienceContextValue>({
  mode: "exploring",
  setMode: () => {},
  triedDemos: [],
  markDemoTried: () => {},
});

export function AudienceProvider({ children }: { children: React.ReactNode }) {
  const [mode, setMode] = useState<AudienceMode>("exploring");
  const [triedDemos, setTriedDemos] = useState<DemoId[]>([]);

  const markDemoTried = useCallback((id: DemoId) => {
    setTriedDemos((prev) => (prev.includes(id) ? prev : [...prev, id]));
  }, []);

  return (
    <AudienceContext.Provider
      value={{ mode, setMode, triedDemos, markDemoTried }}
    >
      {children}
    </AudienceContext.Provider>
  );
}

export function useAudience() {
  return useContext(AudienceContext);
}
