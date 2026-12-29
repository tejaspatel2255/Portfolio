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
      "font-sans tracking-[-0.035em] leading-[0.95] text-[44px] sm:text-7xl lg:text-[92px] font-bold",
    h1: "font-sans tracking-[-0.03em] leading-[1.02] text-3xl sm:text-5xl lg:text-6xl font-bold",
    h2: "font-sans tracking-[-0.025em] leading-[1.08] text-2xl sm:text-4xl font-semibold",
    h3: "font-sans tracking-[-0.015em] leading-[1.2] text-xl sm:text-2xl font-semibold",
  };

  return <Tag className={cn(sizes[size], className)}>{children}</Tag>;
}
