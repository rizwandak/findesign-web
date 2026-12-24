import React from "react";
import { cn } from "@/lib/utils";

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "default" | "blue" | "emerald" | "outline";
}

export function Badge({
  className,
  variant = "default",
  children,
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 font-mono text-[11px] font-medium tracking-wide transition-colors",
        variant === "default" &&
          "bg-[#1C1C22] text-[#A1A1AA] border border-white/[0.08]",
        variant === "blue" &&
          "bg-[#3B82F6]/12 text-[#93C5FD] border border-[#3B82F6]/30",
        variant === "emerald" &&
          "bg-[#10B981]/12 text-[#6EE7B7] border border-[#10B981]/30",
        variant === "outline" &&
          "bg-transparent text-[#A1A1AA] border border-white/[0.12]",
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}
