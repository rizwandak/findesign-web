import React from "react";
import { cn } from "@/lib/utils";

interface GlassCardProps extends React.HTMLAttributes<HTMLDivElement> {
  elevated?: boolean;
  interactive?: boolean;
  xrayLabel?: string;
}

export function GlassCard({
  className,
  elevated = false,
  interactive = false,
  xrayLabel,
  children,
  ...props
}: GlassCardProps) {
  return (
    <div
      data-xray={xrayLabel}
      className={cn(
        "rounded-xl border border-white/[0.08] transition-colors duration-200",
        elevated ? "bg-[#15151A]/90 backdrop-blur-xl" : "bg-[#101014]/85 backdrop-blur-md",
        interactive &&
          "hover:border-white/[0.16] hover:bg-[#15151A] transition-all duration-200",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
