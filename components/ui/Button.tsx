"use client";

import React, { useState } from "react";
import { cn } from "@/lib/utils";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost" | "glass";
  size?: "sm" | "md" | "lg";
  children: React.ReactNode;
}

interface RippleItem {
  id: number;
  x: number;
  y: number;
}

export function Button({
  variant = "primary",
  size = "md",
  className,
  children,
  onClick,
  ...props
}: ButtonProps) {
  const [ripples, setRipples] = useState<RippleItem[]>([]);

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (variant === "primary") {
      const rect = e.currentTarget.getBoundingClientRect();
      const id = Date.now() + Math.random();
      setRipples((prev) => [
        ...prev,
        { id, x: e.clientX - rect.left, y: e.clientY - rect.top },
      ]);
      window.setTimeout(() => {
        setRipples((prev) => prev.filter((item) => item.id !== id));
      }, 540);
    }
    onClick?.(e);
  };

  const variants = {
    primary:
      "bg-violet text-white hover:bg-plum shadow-[0_8px_24px_-8px_rgba(109,40,217,0.55)]",
    secondary:
      "bg-white text-ink border border-ink/15 hover:border-violet/40 hover:bg-mist",
    ghost:
      "bg-transparent text-ink hover:bg-mist",
    glass:
      "liquid-glass text-white hover:bg-white/20",
  };

  const sizes = {
    sm: "min-h-[44px] px-5 text-sm",
    md: "min-h-[46px] px-6 text-sm",
    lg: "min-h-[52px] px-7 text-base",
  };

  return (
    <button
      onClick={handleClick}
      className={cn(
        "relative inline-flex cursor-pointer items-center justify-center gap-2 overflow-hidden rounded-full font-medium transition-all duration-150 active:scale-[0.97] disabled:pointer-events-none disabled:opacity-50",
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    >
      {ripples.map((r) => (
        <span
          key={r.id}
          aria-hidden="true"
          className="btn-ripple-circle"
          style={{ left: r.x, top: r.y }}
        />
      ))}
      <span className="relative z-10 inline-flex items-center gap-2">
        {children}
      </span>
    </button>
  );
}
