"use client";

import React from "react";
import { Button } from "./Button";
import { WhatsappIcon } from "./Icons";
import { cn } from "@/lib/utils";
import { whatsappNumber } from "@/data/site";

interface WhatsAppButtonProps {
  className?: string;
  variant?: "primary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  message?: string;
  children?: React.ReactNode;
}

export function WhatsAppButton({
  className,
  variant = "outline",
  size = "md",
  message = "Hello Tejas, I visited your portfolio and would love to connect!",
  children,
}: WhatsAppButtonProps) {
  const encodedMessage = encodeURIComponent(message);
  const href = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;

  return (
    <span className={cn("inline-block", className)}>
      <Button
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        variant={variant}
        size={size}
      >
        {children || (
          <>
            <span>WhatsApp</span>
            <WhatsappIcon className="w-3.5 h-3.5 inline-block transition-transform duration-200 ease-out group-hover:scale-110 group-hover:-rotate-6 group-focus-visible:scale-110 group-focus-visible:-rotate-6 motion-reduce:transition-none motion-reduce:transform-none" />
          </>
        )}
      </Button>
    </span>
  );
}
