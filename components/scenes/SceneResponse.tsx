"use client";

import React, { useState } from "react";
import { ArrowUpRight, CheckCircle2, Circle, RotateCcw, Send } from "lucide-react";
import { Heading } from "@/components/ui/Heading";
import { Button } from "@/components/ui/Button";
import { useAudience, type DemoId } from "@/components/ui/AudienceContext";
import { useLenis } from "@/components/ui/AnimationProvider";
import { siteConfig } from "@/data/site";

const DEMO_LABELS: { id: DemoId; label: string; href: string }[] = [
  { id: "erp-nexus", label: "ERP Nexus", href: "#flagships" },
  { id: "screenguard", label: "ScreenGuard", href: "#flagships" },
  { id: "paper-trading", label: "Paper Trading", href: "#flagships" },
  { id: "crisisswarm", label: "CrisisSwarm", href: "#network" },
];

export function SceneResponse() {
  const { mode, triedDemos } = useAudience();
  const lenis = useLenis();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState(""); // Honeypot field
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle"
  );
  const [feedback, setFeedback] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback("");

    if (!name.trim() || name.trim().length > 100) {
      setStatus("error");
      setFeedback("Name must be between 1 and 100 characters.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setStatus("error");
      setFeedback("Please enter a valid email address.");
      return;
    }

    if (message.trim().length < 10 || message.trim().length > 2000) {
      setStatus("error");
      setFeedback("Message must be between 10 and 2000 characters.");
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message, website }),
      });
      const data = (await res.json()) as { ok?: boolean; error?: string };

      if (!res.ok || !data.ok) {
        setStatus("error");
        setFeedback(data.error || "Failed to send. Please try direct email.");
        return;
      }

      if (website.trim() !== "") {
        // Honeypot tripped — do not claim real dispatch
        setStatus("idle");
        return;
      }

      setStatus("sent");
      setFeedback("200 OK, message received");
      setName("");
      setEmail("");
      setMessage("");
    } catch {
      setStatus("error");
      setFeedback("Network error. Please contact directly via email.");
    }
  };

  const replayJourney = () => {
    if (lenis) {
      lenis.scrollTo(0);
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const whatsappUrl = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
    "Hi Tejas, I'd like to discuss a project."
  )}`;

  return (
    <section
      id="response"
      className="relative min-h-screen flex flex-col justify-between px-4 sm:px-8 sm:pr-24 pt-24 pb-12 max-w-6xl mx-auto border-t border-border-subtle"
    >
      <div className="my-auto grid grid-cols-1 md:grid-cols-12 gap-12 items-start">
        <div className="md:col-span-5">
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-accent mb-3">
            07 / RESPONSE // 200 OK
          </p>
          <Heading tag="h2" size="h1" className="text-ink-primary">
            SEND A SIGNAL
          </Heading>
          <p className="mt-4 font-mono text-xs sm:text-sm text-ink-secondary leading-relaxed">
            The packet returns with a response. Leave a message or use any
            direct channel below.
          </p>

          <div className="mt-6 border border-border-subtle bg-black/90 p-4">
            <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted mb-2.5">
              <span>Simulations tried</span>
              <span className="text-accent">
                {triedDemos.length} / {DEMO_LABELS.length}
              </span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {DEMO_LABELS.map((item) => {
                const tried = triedDemos.includes(item.id);
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    className={`inline-flex items-center gap-1.5 font-mono text-xs transition-colors ${
                      tried
                        ? "text-accent"
                        : "text-ink-muted hover:text-ink-primary"
                    }`}
                  >
                    {tried ? (
                      <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                    ) : (
                      <Circle className="w-3.5 h-3.5 shrink-0" />
                    )}
                    <span>{item.label}</span>
                  </a>
                );
              })}
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            {mode === "hiring" && (
              <Button
                href={siteConfig.resumePath}
                target="_blank"
                rel="noopener noreferrer"
                variant="primary"
                size="md"
              >
                <span>Download Resume</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Button>
            )}
            {mode === "client" && (
              <Button
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                variant="primary"
                size="md"
              >
                <span>WhatsApp Enquiry</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Button>
            )}
            {mode === "exploring" && (
              <Button
                href={siteConfig.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                variant="primary"
                size="md"
              >
                <span>Explore GitHub</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Button>
            )}
          </div>

          <div className="mt-8 flex flex-wrap gap-x-5 gap-y-2 font-mono text-xs uppercase tracking-[0.16em] text-ink-muted">
            <a
              href={`mailto:${siteConfig.email}`}
              className="hover:text-accent transition-colors"
            >
              Email
            </a>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-accent transition-colors"
            >
              WhatsApp
            </a>
            <a
              href={siteConfig.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-accent transition-colors"
            >
              LinkedIn
            </a>
            <a
              href={siteConfig.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-accent transition-colors"
            >
              GitHub
            </a>
            <a
              href={siteConfig.resumePath}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-accent transition-colors"
            >
              Resume
            </a>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="md:col-span-7 flex flex-col gap-4 border border-border-subtle bg-black/80 p-6 sm:p-8"
        >
          {/* Honeypot field */}
          <div className="sr-only" aria-hidden="true">
            <label htmlFor="contact-website">Website</label>
            <input
              id="contact-website"
              name="website"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={website}
              onChange={(e) => setWebsite(e.target.value)}
            />
          </div>

          <div>
            <label
              htmlFor="contact-name"
              className="block font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted mb-2"
            >
              Name
            </label>
            <input
              id="contact-name"
              type="text"
              required
              maxLength={100}
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-black border border-border-subtle px-3 py-2.5 font-mono text-xs text-ink-primary focus:border-accent focus:outline-none"
              placeholder="Your name"
            />
          </div>

          <div>
            <label
              htmlFor="contact-email"
              className="block font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted mb-2"
            >
              Email
            </label>
            <input
              id="contact-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-black border border-border-subtle px-3 py-2.5 font-mono text-xs text-ink-primary focus:border-accent focus:outline-none"
              placeholder="you@example.com"
            />
          </div>

          <div>
            <label
              htmlFor="contact-message"
              className="block font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted mb-2"
            >
              Message (10–2000 characters)
            </label>
            <textarea
              id="contact-message"
              rows={4}
              required
              minLength={10}
              maxLength={2000}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="w-full bg-black border border-border-subtle px-3 py-2.5 font-mono text-xs text-ink-primary focus:border-accent focus:outline-none resize-none"
              placeholder="Tell me what you're building or hiring for..."
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <Button
              type="submit"
              variant="primary"
              size="md"
              disabled={status === "sending"}
            >
              <Send className="w-3.5 h-3.5" />
              <span>{status === "sending" ? "Sending..." : "Transmit"}</span>
            </Button>

            {status === "sent" && (
              <span className="font-mono text-xs text-accent">{feedback}</span>
            )}
            {status === "error" && (
              <span className="font-mono text-xs text-red-400">
                {feedback}
              </span>
            )}
          </div>
        </form>
      </div>

      {/* Request Complete moment at the bottom */}
      <div className="mt-16 pt-6 border-t border-border-subtle flex flex-wrap items-center justify-between gap-4">
        <div className="font-mono text-xs uppercase tracking-[0.18em]">
          <span className="text-accent">Request Complete</span>
          <span className="text-ink-muted ml-3">
            — End of system trace ({siteConfig.name})
          </span>
        </div>

        <button
          type="button"
          onClick={replayJourney}
          className="inline-flex items-center gap-2 border border-border-strong px-4 py-2 font-mono text-xs uppercase tracking-[0.16em] text-ink-primary hover:border-accent hover:text-accent transition-colors cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Replay</span>
        </button>
      </div>
    </section>
  );
}
