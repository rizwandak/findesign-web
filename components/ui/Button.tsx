"use client";

import React from "react";
import { cn } from "@/lib/utils";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost" | "emerald";
  size?: "sm" | "md" | "lg";
}

export function Button({
  className,
  variant = "primary",
  size = "md",
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-lg font-medium transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6] focus-visible:ring-offset-2 focus-visible:ring-offset-[#09090B] disabled:opacity-50 disabled:cursor-not-allowed active:scale-[0.98]",
        variant === "primary" &&
          "bg-[#FAFAFA] text-[#09090B] hover:bg-[#E4E4E7] shadow-[0_1px_0_0_rgba(255,255,255,0.25)_inset]",
        variant === "secondary" &&
          "bg-[#15151A] text-[#FAFAFA] border border-white/[0.1] hover:border-white/[0.22] hover:bg-[#1C1C22]",
        variant === "emerald" &&
          "bg-[#10B981] text-[#052E16] font-semibold hover:bg-[#34D399]",
        variant === "ghost" &&
          "bg-transparent text-[#A1A1AA] hover:text-[#FAFAFA] hover:bg-white/[0.05]",
        size === "sm" && "h-9 px-3.5 text-xs",
        size === "md" && "h-11 px-5 text-sm",
        size === "lg" && "h-12 px-6 text-sm",
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}
