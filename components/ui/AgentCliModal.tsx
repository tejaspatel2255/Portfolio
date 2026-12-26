"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Terminal, X, CornerDownLeft } from "lucide-react";
import { useLenis } from "@/components/ui/AnimationProvider";
import { email, resumePath } from "@/data/site";

interface LogEntry {
  id: string;
  type: "input" | "output" | "system" | "success" | "error";
  text: string;
}

const SCENE_ALIASES: Record<string, string> = {
  request: "request",
  home: "request",
  top: "request",
  flagships: "flagships",
  work: "flagships",
  projects: "flagships",
  network: "network",
  other: "network",
  logs: "logs",
  experience: "logs",
  stack: "stack",
  skills: "stack",
  developer: "developer",
  about: "developer",
  response: "response",
  contact: "response",
};

export function AgentCliModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [inputVal, setInputVal] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [historyIdx, setHistoryIdx] = useState<number>(-1);

  const bottomRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const nextIdRef = useRef(3);
  const lenis = useLenis();

  const [logs, setLogs] = useState<LogEntry[]>([
    { id: "1", type: "system", text: "SYSTEM CONSOLE // TEJAS PATEL" },
    {
      id: "2",
      type: "system",
      text: "Type 'help' or 'goto <scene>' (request, flagships, network, logs, stack, developer, response).",
    },
  ]);

  useEffect(() => {
    if (typeof window !== "undefined") {
      console.log(
        "%c[SYSTEM CONSOLE] Press Ctrl+K or ~ to open System Console.",
        "color: #3DF5C5; font-family: monospace; font-size: 12px; font-weight: bold; background: #000000; padding: 6px 12px; border: 1px solid #3DF5C5;"
      );
    }
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setIsOpen((prev) => !prev);
      } else if (e.key === "`" || e.key === "~") {
        if (
          document.activeElement?.tagName !== "INPUT" &&
          document.activeElement?.tagName !== "TEXTAREA"
        ) {
          e.preventDefault();
          setIsOpen((prev) => !prev);
        }
      } else if (e.key === "Escape" && isOpen) {
        setIsOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  useEffect(() => {
    if (isOpen) {
      lenis?.stop();
      setTimeout(() => inputRef.current?.focus(), 100);
      return () => {
        lenis?.start();
      };
    }
  }, [isOpen, lenis]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [logs]);

  const addLog = (type: LogEntry["type"], text: string) => {
    const id = String(nextIdRef.current++);
    setLogs((prev) => [...prev, { id, type, text }]);
  };

  const scrollToSection = (sectionId: string) => {
    const target = document.getElementById(sectionId);
    if (target) {
      if (lenis) {
        lenis.scrollTo(target);
      } else {
        target.scrollIntoView({ behavior: "smooth" });
      }
      addLog("success", `200 OK — Jumped to #${sectionId}`);
      setTimeout(() => setIsOpen(false), 350);
    } else {
      addLog("error", `404 — Scene #${sectionId} not found.`);
    }
  };

  const handleCommandSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const cmd = inputVal.trim();
    if (!cmd) return;

    setHistory((prev) => [cmd, ...prev]);
    setHistoryIdx(-1);
    addLog("input", `> ${cmd}`);
    setInputVal("");

    const lowerCmd = cmd.toLowerCase();

    if (lowerCmd === "clear") {
      setLogs([]);
      inputRef.current?.focus();
      return;
    }

    if (lowerCmd === "exit" || lowerCmd === "close") {
      setIsOpen(false);
      return;
    }

    if (lowerCmd === "help") {
      addLog("output", "SYSTEM CONSOLE COMMANDS:");
      addLog(
        "output",
        "  goto <scene>         — Jump to request, flagships, network, logs, stack, developer, response"
      );
      addLog("output", "  copy email           — Copy email address");
      addLog("output", "  resume               — Open Resume PDF");
      addLog("output", "  clear / exit         — Clear console or close");
      inputRef.current?.focus();
      return;
    }

    if (lowerCmd.startsWith("goto ")) {
      const targetKey = lowerCmd.slice(5).trim();
      const mapped = SCENE_ALIASES[targetKey];
      if (mapped) {
        scrollToSection(mapped);
      } else {
        addLog(
          "error",
          `Unknown scene '${targetKey}'. Try: request, flagships, network, logs, stack, developer, response.`
        );
      }
      inputRef.current?.focus();
      return;
    }

    if (SCENE_ALIASES[lowerCmd]) {
      scrollToSection(SCENE_ALIASES[lowerCmd]);
      inputRef.current?.focus();
      return;
    }

    if (lowerCmd === "copy email" || lowerCmd === "email") {
      if (typeof navigator !== "undefined" && navigator.clipboard) {
        try {
          await navigator.clipboard.writeText(email);
          addLog("success", `Copied '${email}' to clipboard.`);
        } catch {
          addLog("output", `Email: ${email}`);
        }
      } else {
        addLog("output", `Email: ${email}`);
      }
      inputRef.current?.focus();
      return;
    }

    if (lowerCmd === "resume" || lowerCmd === "view resume") {
      window.open(resumePath, "_blank");
      addLog("success", `Opened ${resumePath} in a new tab.`);
      inputRef.current?.focus();
      return;
    }

    addLog(
      "error",
      `Command not recognized: '${cmd}'. Type 'help' or 'goto <scene>'.`
    );
    inputRef.current?.focus();
  };

  const handleKeyDownHistory = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowUp") {
      e.preventDefault();
      if (history.length > 0 && historyIdx < history.length - 1) {
        const nextIdx = historyIdx + 1;
        setHistoryIdx(nextIdx);
        setInputVal(history[nextIdx]);
      }
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (historyIdx > 0) {
        const prevIdx = historyIdx - 1;
        setHistoryIdx(prevIdx);
        setInputVal(history[prevIdx]);
      } else if (historyIdx === 0) {
        setHistoryIdx(-1);
        setInputVal("");
      }
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85"
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="System Console"
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl border border-border-strong bg-black flex flex-col overflow-hidden max-h-[80vh]"
          >
            <div className="bg-surface border-b border-border-subtle px-4 py-3 flex items-center justify-between font-mono text-xs select-none">
              <div className="flex items-center gap-2">
                <Terminal className="w-3.5 h-3.5 text-accent" />
                <span className="font-bold uppercase tracking-[0.14em] text-ink-primary">
                  SYSTEM CONSOLE
                </span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-[11px] text-ink-muted hidden sm:inline whitespace-nowrap">
                  ESC TO CLOSE
                </span>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  aria-label="Close System Console"
                  className="p-1 hover:text-accent text-ink-muted transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div
              data-lenis-prevent
              className="p-4 sm:p-6 flex-1 overflow-y-auto font-mono text-xs leading-relaxed space-y-2 max-h-[50vh] bg-black"
            >
              {logs.map((log) => (
                <div
                  key={log.id}
                  className={`flex items-start gap-2 ${
                    log.type === "input"
                      ? "text-ink-primary font-bold"
                      : log.type === "system"
                      ? "text-accent font-semibold"
                      : log.type === "success"
                      ? "text-accent"
                      : log.type === "error"
                      ? "text-red-400"
                      : "text-ink-secondary"
                  }`}
                >
                  <span>{log.text}</span>
                </div>
              ))}
              <div ref={bottomRef} />
            </div>

            <form
              onSubmit={handleCommandSubmit}
              className="border-t border-border-subtle bg-surface p-3 flex items-center gap-2"
            >
              <span className="font-mono text-accent text-xs font-bold pl-2">
                &gt;
              </span>
              <input
                ref={inputRef}
                type="text"
                aria-label="System Console command input"
                value={inputVal}
                onChange={(e) => setInputVal(e.target.value)}
                onKeyDown={handleKeyDownHistory}
                placeholder="Type 'goto flagships', 'goto network', 'copy email', 'resume'..."
                className="flex-1 bg-transparent font-mono text-xs text-ink-primary focus:outline-none placeholder:text-ink-muted/60 cursor-text"
              />
              <button
                type="submit"
                className="px-3 py-1.5 border border-border-strong bg-black hover:border-accent hover:text-accent font-mono text-xs uppercase text-ink-primary flex items-center gap-1 transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>RUN</span>
                <CornerDownLeft className="w-3 h-3" />
              </button>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
