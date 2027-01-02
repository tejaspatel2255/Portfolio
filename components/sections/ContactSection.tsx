"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Loader2,
  Send,
} from "lucide-react";
import { Heading } from "@/components/ui/Heading";
import { Button } from "@/components/ui/Button";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { siteConfig } from "@/data/site";

export function ContactSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState(""); // Honeypot field
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle"
  );
  const [feedback, setFeedback] = useState("");
  const [copiedEmail, setCopiedEmail] = useState(false);
  const copyTimerRef = useRef<number>(0);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    };
  }, []);

  const handleCopyEmail = async () => {
    if (typeof navigator === "undefined" || !navigator.clipboard?.writeText) {
      return;
    }
    try {
      await navigator.clipboard.writeText(siteConfig.email);
      setCopiedEmail(true);
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
      copyTimerRef.current = window.setTimeout(() => {
        setCopiedEmail(false);
      }, 2200);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (status === "sending") return;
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

      let data: { ok?: boolean; error?: string } = {};
      try {
        data = (await res.json()) as { ok?: boolean; error?: string };
      } catch {
        data = {};
      }

      if (website.trim() !== "") {
        setStatus("idle");
        return;
      }

      if (!res.ok || res.status !== 200 || data.ok !== true) {
        setStatus("error");
        setFeedback(data.error || "Failed to send. Please try direct email.");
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

  const isSending = status === "sending";

  return (
    <footer
      id="contact"
      className="py-24 sm:py-36 border-t border-border-subtle"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 xl:gap-16 items-start">
        <div data-stagger-group className="lg:col-span-7">
          <div>
            <p
              data-stagger-item
              className="inline-flex items-center gap-2 font-mono text-xs tracking-wide text-accent mb-3"
            >
              <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
                <span className="hero-pulse-ring absolute inline-flex h-full w-full rounded-full bg-accent" />
                <span className="hero-pulse-dot relative inline-flex h-2 w-2 rounded-full bg-accent" />
              </span>
              <span>06 · Contact</span>
            </p>
            <div data-heading-wipe>
              <Heading tag="h2" size="h1" className="text-ink-primary">
                Let&apos;s build or work together.
              </Heading>
            </div>
            <p data-stagger-item className="mt-4 text-base sm:text-lg text-ink-muted max-w-xl leading-relaxed">
              Looking for a Software Engineer role (full-stack or AI-focused).
              Reach out by form, email, or WhatsApp.
            </p>
          </div>

          <form
            data-stagger-item
            noValidate
            onSubmit={handleSubmit}
            aria-busy={isSending}
            className="mt-8 space-y-4 max-w-xl border border-border-subtle bg-surface/50 p-6 sm:p-8 rounded-sm transition-[border-color,box-shadow] duration-200 focus-within:border-border-strong motion-reduce:transition-none"
          >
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
                className="block font-mono text-xs text-ink-muted mb-1.5"
              >
                Name
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                required
                disabled={isSending}
                maxLength={100}
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full min-h-[44px] bg-background border border-border-subtle rounded-sm px-3 py-2 text-sm text-ink-primary transition-[border-color,box-shadow] duration-200 hover:border-border-strong focus:border-accent focus:shadow-[0_0_0_3px_rgba(39,67,227,0.12)] focus:outline-none disabled:opacity-60 motion-reduce:transition-none"
                placeholder="Your name"
              />
            </div>

            <div>
              <label
                htmlFor="contact-email"
                className="block font-mono text-xs text-ink-muted mb-1.5"
              >
                Email
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                required
                disabled={isSending}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full min-h-[44px] bg-background border border-border-subtle rounded-sm px-3 py-2 text-sm text-ink-primary transition-[border-color,box-shadow] duration-200 hover:border-border-strong focus:border-accent focus:shadow-[0_0_0_3px_rgba(39,67,227,0.12)] focus:outline-none disabled:opacity-60 motion-reduce:transition-none"
                placeholder="you@example.com"
              />
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block font-mono text-xs text-ink-muted mb-1.5"
              >
                Message (10–2000 characters)
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={4}
                required
                disabled={isSending}
                minLength={10}
                maxLength={2000}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full bg-background border border-border-subtle rounded-sm px-3 py-2.5 text-sm text-ink-primary transition-[border-color,box-shadow] duration-200 hover:border-border-strong focus:border-accent focus:shadow-[0_0_0_3px_rgba(39,67,227,0.12)] focus:outline-none resize-none disabled:opacity-60 motion-reduce:transition-none"
                placeholder="Tell me about the role or project..."
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
              <Button
                type="submit"
                variant="primary"
                size="md"
                disabled={isSending}
              >
                {isSending ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin motion-reduce:animate-none" />
                    <span>Sending message...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4 transition-transform duration-200 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-focus-visible:translate-x-0.5 group-focus-visible:-translate-y-0.5 motion-reduce:transition-none motion-reduce:transform-none" />
                    <span>Send message</span>
                  </>
                )}
              </Button>

              {isSending && (
                <span
                  role="status"
                  aria-live="polite"
                  className="font-mono text-xs text-ink-muted hero-fade-up"
                >
                  Submitting to server...
                </span>
              )}
            </div>

            {status === "sent" && (
              <div
                key={`sent-${feedback}`}
                role="status"
                aria-live="polite"
                className="mt-3 p-4 rounded-sm border border-accent/40 bg-accent/5 flex flex-wrap items-start justify-between gap-3 hero-fade-up"
              >
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-accent mt-0.5 shrink-0" />
                  <div>
                    <div className="flex flex-wrap items-center gap-2 font-mono text-xs font-semibold text-accent">
                      <span>request sent</span>
                      <span
                        aria-hidden="true"
                        className="inline-block h-[2px] w-6 bg-accent origin-left animate-[heroFadeSlideUp_350ms_ease-out_forwards] motion-reduce:animate-none"
                      />
                      <span>200 OK</span>
                    </div>
                    <p className="mt-1 text-xs text-ink-secondary">
                      {feedback}. Your message was confirmed by the server. I will
                      reply via email soon.
                    </p>
                  </div>
                </div>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    setStatus("idle");
                    setFeedback("");
                  }}
                >
                  Send another
                </Button>
              </div>
            )}

            {status === "error" && (
              <div
                key={`err-${feedback}`}
                role="alert"
                className="mt-3 p-3.5 rounded-sm border border-red-700/30 bg-red-700/5 flex items-start gap-2.5 hero-fade-up"
              >
                <AlertCircle className="w-4 h-4 text-red-700 mt-0.5 shrink-0" />
                <p className="font-mono text-xs text-red-700 font-medium">
                  {feedback}
                </p>
              </div>
            )}
          </form>

          <div
            data-stagger-item
            className="mt-8 flex flex-wrap items-center gap-3 sm:gap-4"
          >
            <WhatsAppButton variant="outline" size="md" />

            <a
              href={`mailto:${siteConfig.email}`}
              className="group/link inline-flex items-center gap-1 min-h-[44px] px-2.5 rounded-sm text-sm font-medium text-ink-primary hover:text-accent hover:bg-surface/40 focus-visible:text-accent focus-visible:bg-surface/40 transition-[transform,color,background-color] duration-200 hover:-translate-y-px focus-visible:-translate-y-px active:translate-y-0 active:scale-[0.98] motion-reduce:transition-none motion-reduce:transform-none"
            >
              <span>{siteConfig.email}</span>
              <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 group-focus-visible/link:translate-x-0.5 group-focus-visible/link:-translate-y-0.5 motion-reduce:transition-none motion-reduce:transform-none" />
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              aria-label={
                copiedEmail ? "Email address copied" : "Copy email address"
              }
              className="inline-flex items-center gap-1.5 min-h-[44px] px-3 rounded-sm border border-border-subtle text-xs font-mono text-ink-muted hover:border-border-strong hover:text-ink-primary hover:bg-surface/40 focus-visible:border-border-strong focus-visible:text-ink-primary focus-visible:bg-surface/40 transition-[transform,color,border-color,background-color] duration-200 hover:-translate-y-px focus-visible:-translate-y-px active:translate-y-0 active:scale-[0.98] motion-reduce:transition-none motion-reduce:transform-none cursor-pointer"
            >
              {copiedEmail ? (
                <>
                  <Check className="w-3.5 h-3.5 text-accent" />
                  <span className="text-accent font-medium">Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copy email</span>
                </>
              )}
            </button>
            <span className="sr-only" aria-live="polite">
              {copiedEmail ? `${siteConfig.email} copied to clipboard` : ""}
            </span>
          </div>

          <div
            data-stagger-item
            className="mt-6 pt-6 border-t border-border-subtle flex flex-wrap items-center gap-6 text-sm text-ink-muted"
          >
            <a
              href={siteConfig.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group/social min-h-[44px] px-1 inline-flex items-center gap-1 hover:text-ink-primary focus-visible:text-ink-primary transition-[transform,color] duration-200 hover:-translate-y-px focus-visible:-translate-y-px active:translate-y-0 active:scale-[0.98] motion-reduce:transition-none motion-reduce:transform-none"
            >
              <span>LinkedIn</span>
              <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 ease-out group-hover/social:translate-x-0.5 group-hover/social:-translate-y-0.5 group-focus-visible/social:translate-x-0.5 group-focus-visible/social:-translate-y-0.5 motion-reduce:transition-none motion-reduce:transform-none" />
            </a>
            <a
              href={siteConfig.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group/social min-h-[44px] px-1 inline-flex items-center gap-1 hover:text-ink-primary focus-visible:text-ink-primary transition-[transform,color] duration-200 hover:-translate-y-px focus-visible:-translate-y-px active:translate-y-0 active:scale-[0.98] motion-reduce:transition-none motion-reduce:transform-none"
            >
              <span>GitHub</span>
              <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 ease-out group-hover/social:translate-x-0.5 group-hover/social:-translate-y-0.5 group-focus-visible/social:translate-x-0.5 group-focus-visible/social:-translate-y-0.5 motion-reduce:transition-none motion-reduce:transform-none" />
            </a>
            <a
              href={siteConfig.resumePath}
              target="_blank"
              rel="noopener noreferrer"
              className="group/social min-h-[44px] px-1 inline-flex items-center gap-1 hover:text-ink-primary focus-visible:text-ink-primary transition-[transform,color] duration-200 hover:-translate-y-px focus-visible:-translate-y-px active:translate-y-0 active:scale-[0.98] motion-reduce:transition-none motion-reduce:transform-none"
            >
              <span>Resume (PDF)</span>
              <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 ease-out group-hover/social:translate-x-0.5 group-hover/social:-translate-y-0.5 group-focus-visible/social:translate-x-0.5 group-focus-visible/social:-translate-y-0.5 motion-reduce:transition-none motion-reduce:transform-none" />
            </a>
          </div>
        </div>

        {/* Right 5 columns reserved for the 3D layers reuniting at the end */}
        <div className="hidden lg:block lg:col-span-5" aria-hidden="true" />
      </div>
    </footer>
  );
}
