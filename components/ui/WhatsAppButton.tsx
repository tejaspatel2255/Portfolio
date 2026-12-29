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
            WhatsApp <WhatsappIcon className="w-3.5 h-3.5 inline-block" />
          </>
        )}
      </Button>
    </span>
  );
}
