"use client";

import React, { useEffect, useState } from "react";
import { Play, RotateCcw } from "lucide-react";
import { useAudience } from "@/components/ui/AudienceContext";

const STAGES = [
  { name: "Sales", note: "Order logged & customer verified" },
  { name: "Inventory", note: "Stock reserved across warehouse" },
  { name: "Production", note: "Work order & BOM scheduled" },
  { name: "QA", note: "Quality inspection passed" },
  { name: "Logistics", note: "Dispatch challan & shipment ready" },
];

export function ErpDemo() {
  const { markDemoTried } = useAudience();
  const [step, setStep] = useState<number>(-1);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return;
    const timer = setInterval(() => {
      setStep((prev) => {
        if (prev >= STAGES.length - 1) {
          setRunning(false);
          return prev;
        }
        return prev + 1;
      });
    }, 550);
    return () => clearInterval(timer);
  }, [running]);

  const startOrder = () => {
    markDemoTried("erp-nexus");
    setStep(0);
    setRunning(true);
  };

  const reset = () => {
    setRunning(false);
    setStep(-1);
  };

  return (
    <div className="mt-5 border border-border-subtle bg-black/90 p-4 max-w-xl">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-accent">
          Simplified simulation — Order flow
        </span>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={startOrder}
            className="inline-flex items-center gap-1.5 bg-accent text-accent-foreground px-3 py-1 font-mono text-[11px] uppercase tracking-[0.14em] font-semibold hover:opacity-90 cursor-pointer"
          >
            <Play className="w-3 h-3" />
            <span>New order</span>
          </button>
          {step >= 0 && (
            <button
              type="button"
              onClick={reset}
              aria-label="Reset ERP order simulation"
              className="p-1 border border-border-subtle text-ink-muted hover:text-ink-primary cursor-pointer"
            >
              <RotateCcw className="w-3 h-3" />
            </button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-5 gap-1.5">
        {STAGES.map((s, idx) => {
          const active = idx === step;
          const done = idx < step;
          return (
            <div
              key={s.name}
              className={`px-2 py-2 border text-center font-mono text-[10px] uppercase tracking-[0.1em] transition-colors ${
                active
                  ? "border-accent bg-accent/20 text-accent font-semibold"
                  : done
                  ? "border-accent/40 text-ink-primary"
                  : "border-border-subtle text-ink-muted"
              }`}
            >
              {s.name}
            </div>
          );
        })}
      </div>

      <p className="mt-2.5 font-mono text-[11px] text-ink-secondary min-h-[1.25rem]">
        {step >= 0
          ? `${STAGES[step].name}: ${STAGES[step].note}.`
          : 'Press "New order" to trace one order across 5 departments.'}
      </p>
    </div>
  );
}
