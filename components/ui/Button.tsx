"use client";

import React from "react";
import { cn } from "@/lib/utils";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  asChild?: boolean;
  href?: string;
  target?: string;
  rel?: string;
}

export function Button({
  children,
  className,
  variant = "primary",
  size = "md",
  href,
  target,
  rel,
  ...props
}: ButtonProps) {
  const baseStyles =
    "inline-flex items-center justify-center gap-2 font-mono uppercase tracking-[0.18em] transition-transform duration-200 active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none cursor-pointer";

  const variants = {
    primary:
      "bg-accent text-accent-foreground hover:opacity-90 font-semibold",
    outline:
      "border border-border-strong text-ink-primary hover:border-accent hover:text-accent bg-transparent",
    ghost:
      "text-ink-muted hover:text-ink-primary bg-transparent",
  };

  const sizes = {
    sm: "text-[11px] px-4 py-2 min-h-[44px]",
    md: "text-xs px-6 py-3 min-h-[44px]",
    lg: "text-xs px-8 py-4 min-h-[48px]",
  };

  const classes = cn(baseStyles, variants[variant], sizes[size], className);

  if (href) {
    return (
      <a href={href} target={target} rel={rel} className={classes}>
        {children}
      </a>
    );
  }

  return (
    <button className={classes} {...props}>
      {children}
    </button>
  );
}
