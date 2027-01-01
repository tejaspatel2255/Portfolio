"use client";

import React from "react";
import { cn } from "@/lib/utils";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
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
    "group inline-flex items-center justify-center gap-2 font-sans font-medium transition-[transform,background-color,border-color,color] duration-200 ease-out hover:-translate-y-px focus-visible:-translate-y-px active:translate-y-0 active:scale-[0.98] motion-reduce:transition-none motion-reduce:hover:translate-y-0 motion-reduce:focus-visible:translate-y-0 motion-reduce:active:scale-100 disabled:opacity-50 disabled:pointer-events-none cursor-pointer rounded-sm";

  const variants = {
    primary:
      "bg-accent text-accent-foreground hover:bg-[#1E36C7] focus-visible:bg-[#1E36C7]",
    outline:
      "border border-border-strong text-ink-primary hover:border-accent hover:text-accent hover:bg-surface/40 focus-visible:border-accent focus-visible:text-accent focus-visible:bg-surface/40 bg-transparent",
    ghost:
      "text-ink-muted hover:text-ink-primary hover:bg-surface/60 focus-visible:text-ink-primary focus-visible:bg-surface/60 bg-transparent",
  };

  const sizes = {
    sm: "text-xs px-4 py-2 min-h-[44px]",
    md: "text-sm px-5 py-2.5 min-h-[44px]",
    lg: "text-sm px-6 py-3 min-h-[48px]",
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
