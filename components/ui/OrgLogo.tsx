"use client";

import React, { useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

interface OrgLogoProps {
  src?: string;
  alt: string;
  initials: string;
  accent?: string;
  className?: string;
}

export function OrgLogo({
  src,
  alt,
  initials,
  accent = "#6D28D9",
  className,
}: OrgLogoProps) {
  const [failed, setFailed] = useState(false);

  if (src && !failed) {
    return (
      <div
        className={cn(
          "relative flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-white/15 bg-white p-1.5",
          className
        )}
      >
        <Image
          src={src}
          alt={alt}
          fill
          sizes="44px"
          onError={() => setFailed(true)}
          className="object-contain p-1"
        />
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      style={{
        background: `linear-gradient(135deg, ${accent} 0%, #2E1065 100%)`,
      }}
      className={cn(
        "flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/20 font-display text-sm font-bold tracking-tight text-white shadow-sm",
        className
      )}
    >
      {initials}
    </div>
  );
}
