import React from "react";
import { cn } from "@/lib/utils";

interface HeadingProps {
  tag?: "h1" | "h2" | "h3" | "h4";
  size?: "display" | "h1" | "h2" | "h3";
  children: React.ReactNode;
  className?: string;
}

export function Heading({
  tag: Tag = "h2",
  size = "h2",
  children,
  className,
}: HeadingProps) {
  const sizes = {
    display:
      "font-display uppercase tracking-[-0.03em] leading-[0.92] text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black",
    h1: "font-display uppercase tracking-[-0.025em] leading-[0.95] text-3xl sm:text-5xl md:text-6xl font-extrabold",
    h2: "font-display uppercase tracking-[-0.02em] leading-[1.0] text-2xl sm:text-4xl md:text-5xl font-bold",
    h3: "font-display uppercase tracking-[-0.015em] leading-[1.1] text-xl sm:text-2xl font-bold",
  };

  return <Tag className={cn(sizes[size], className)}>{children}</Tag>;
}
