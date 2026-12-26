"use client";

import React, { createContext, useContext, useState } from "react";

export type AudienceMode = "exploring" | "hiring" | "client";

interface AudienceContextValue {
  mode: AudienceMode;
  setMode: (mode: AudienceMode) => void;
}

const AudienceContext = createContext<AudienceContextValue>({
  mode: "exploring",
  setMode: () => {},
});

export function AudienceProvider({ children }: { children: React.ReactNode }) {
  const [mode, setMode] = useState<AudienceMode>("exploring");

  return (
    <AudienceContext.Provider value={{ mode, setMode }}>
      {children}
    </AudienceContext.Provider>
  );
}

export function useAudience() {
  return useContext(AudienceContext);
}
