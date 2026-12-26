"use client";

import React, { useState } from "react";
import { ShieldAlert, ShieldCheck } from "lucide-react";
import { useAudience } from "@/components/ui/AudienceContext";

export function ScreenGuardDemo() {
  const { markDemoTried } = useAudience();
  const [operatorId, setOperatorId] = useState("");
  const [tempValue, setTempValue] = useState("");
  const [confirmed, setConfirmed] = useState(false);
  const [guardMsg, setGuardMsg] = useState<{
    status: "idle" | "stop" | "advance";
    text: string;
  }>({
    status: "idle",
    text: "Fill all 3 steps in order, or try skipping a step / entering an invalid number (valid: 10–100).",
  });

  const runGuardCheck = (e: React.FormEvent) => {
    e.preventDefault();
    markDemoTried("screenguard");

    if (!operatorId.trim()) {
      setGuardMsg({
        status: "stop",
        text: "STOP (Observe → Decide): Step 1 skipped — enter an Operator ID before proceeding.",
      });
      return;
    }

    const num = Number(tempValue);
    if (!tempValue.trim() || Number.isNaN(num) || num < 10 || num > 100) {
      setGuardMsg({
        status: "stop",
        text: "STOP (Verify → Act): Step 2 value is missing or out of safe range (must be 10–100).",
      });
      return;
    }

    if (!confirmed) {
      setGuardMsg({
        status: "stop",
        text: "STOP (Early Submit): Step 3 safety confirmation is unchecked.",
      });
      return;
    }

    setGuardMsg({
      status: "advance",
      text: "ADVANCE: All 3 steps verified in sequence. Safe to submit.",
    });
  };

  return (
    <form
      onSubmit={runGuardCheck}
      className="mt-5 border border-border-subtle bg-black/90 p-4 max-w-xl"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-accent">
          Simplified simulation — 3-step procedure guard
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
        <label className="block">
          <span className="block font-mono text-[10px] uppercase tracking-[0.12em] text-ink-muted mb-1">
            1. Operator ID
          </span>
          <input
            type="text"
            value={operatorId}
            onChange={(e) => setOperatorId(e.target.value)}
            placeholder="e.g. OP-12"
            className="w-full bg-black border border-border-subtle px-2.5 py-1.5 font-mono text-xs text-ink-primary focus:border-accent focus:outline-none"
          />
        </label>

        <label className="block">
          <span className="block font-mono text-[10px] uppercase tracking-[0.12em] text-ink-muted mb-1">
            2. Temp (10–100)
          </span>
          <input
            type="text"
            inputMode="numeric"
            value={tempValue}
            onChange={(e) => setTempValue(e.target.value)}
            placeholder="e.g. 45 or 999"
            className="w-full bg-black border border-border-subtle px-2.5 py-1.5 font-mono text-xs text-ink-primary focus:border-accent focus:outline-none"
          />
        </label>

        <div className="flex flex-col justify-end">
          <label className="inline-flex items-center gap-2 font-mono text-xs text-ink-secondary py-1.5 cursor-pointer">
            <input
              type="checkbox"
              checked={confirmed}
              onChange={(e) => setConfirmed(e.target.checked)}
              className="accent-[#3DF5C5] w-3.5 h-3.5"
            />
            <span>3. Confirmed</span>
          </label>
        </div>
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-3">
        <button
          type="submit"
          className="bg-accent text-accent-foreground px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] font-semibold hover:opacity-90 cursor-pointer"
        >
          Check step
        </button>

        <div
          role="status"
          className={`flex items-center gap-1.5 font-mono text-[11px] ${
            guardMsg.status === "stop"
              ? "text-red-400"
              : guardMsg.status === "advance"
              ? "text-accent"
              : "text-ink-muted"
          }`}
        >
          {guardMsg.status === "stop" && <ShieldAlert className="w-3.5 h-3.5 shrink-0" />}
          {guardMsg.status === "advance" && <ShieldCheck className="w-3.5 h-3.5 shrink-0" />}
          <span>{guardMsg.text}</span>
        </div>
      </div>
    </form>
  );
}
