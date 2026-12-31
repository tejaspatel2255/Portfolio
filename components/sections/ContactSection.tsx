"use client";

import React, { useState } from "react";
import { ArrowUpRight, Send } from "lucide-react";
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

  return (
    <footer
      id="contact"
      className="py-24 sm:py-36 border-t border-border-subtle"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 xl:gap-16 items-start">
        <div data-stagger-group className="lg:col-span-7">
          <div>
            <p data-stagger-item className="font-mono text-xs tracking-wide text-accent mb-3">
              06 · Contact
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
            onSubmit={handleSubmit}
            className="mt-8 space-y-4 max-w-xl border border-border-subtle bg-surface/50 p-6 sm:p-8 rounded-sm"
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
                type="text"
                required
                maxLength={100}
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full min-h-[44px] bg-background border border-border-subtle rounded-sm px-3 py-2 text-sm text-ink-primary focus:border-accent focus:outline-none"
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
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full min-h-[44px] bg-background border border-border-subtle rounded-sm px-3 py-2 text-sm text-ink-primary focus:border-accent focus:outline-none"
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
                rows={4}
                required
                minLength={10}
                maxLength={2000}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full bg-background border border-border-subtle rounded-sm px-3 py-2.5 text-sm text-ink-primary focus:border-accent focus:outline-none resize-none"
                placeholder="Tell me about the role or project..."
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
              <Button
                type="submit"
                variant="primary"
                size="md"
                disabled={status === "sending"}
              >
                <Send className="w-4 h-4" />
                <span>{status === "sending" ? "Sending..." : "Send message"}</span>
              </Button>

              {status === "sent" && (
                <span className="font-mono text-xs text-accent font-medium">
                  {feedback}
                </span>
              )}
              {status === "error" && (
                <span className="font-mono text-xs text-red-700 font-medium">
                  {feedback}
                </span>
              )}
            </div>
          </form>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <WhatsAppButton variant="outline" size="md" />
            <a
              href={`mailto:${siteConfig.email}`}
              className="inline-flex items-center gap-1 min-h-[44px] px-2 text-sm font-medium text-ink-primary hover:text-accent"
            >
              <span>{siteConfig.email}</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="mt-6 pt-6 border-t border-border-subtle flex flex-wrap items-center gap-6 text-sm text-ink-muted">
            <a
              href={siteConfig.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] inline-flex items-center hover:text-ink-primary"
            >
              LinkedIn
            </a>
            <a
              href={siteConfig.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] inline-flex items-center hover:text-ink-primary"
            >
              GitHub
            </a>
            <a
              href={siteConfig.resumePath}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] inline-flex items-center hover:text-ink-primary"
            >
              Resume (PDF)
            </a>
          </div>
        </div>

        {/* Right 5 columns reserved for the 3D layers reuniting at the end */}
        <div className="hidden lg:block lg:col-span-5" aria-hidden="true" />
      </div>
    </footer>
  );
}
