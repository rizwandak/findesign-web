"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ImageOff } from "lucide-react";
import { cn } from "@/lib/utils";
import { usePortfolio } from "@/components/providers/PortfolioProvider";

interface AssetImageProps {
  src?: string | null;
  alt: string;
  aspectClass?: string;
  className?: string;
  imgClassName?: string;
  sizes?: string;
  priority?: boolean;
  sample?: boolean;
}

export function AssetImage({
  src,
  alt,
  aspectClass = "aspect-[4/3]",
  className,
  imgClassName,
  sizes = "(max-width: 768px) 100vw, 480px",
  priority = false,
  sample = false,
}: AssetImageProps) {
  const { locale } = usePortfolio();
  const [failed, setFailed] = useState(false);

  const showPlaceholder = !src || failed;

  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-[18px] bg-mist",
        aspectClass,
        className
      )}
    >
      {showPlaceholder ? (
        <div className="bg-dot-grid flex h-full w-full flex-col items-center justify-center gap-2 p-4 text-center text-slate">
          <ImageOff className="h-6 w-6 opacity-60" aria-hidden="true" />
          <span className="text-xs font-medium">
            {locale === "id" ? "Foto menyusul" : "Image coming soon"}
          </span>
        </div>
      ) : (
        <>
          <Image
            src={src}
            alt={alt}
            fill
            priority={priority}
            sizes={sizes}
            onError={() => setFailed(true)}
            className={cn("object-cover", imgClassName)}
          />
          {sample && (
            <span className="absolute top-2.5 left-2.5 rounded-full bg-ink/80 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-sm">
              {locale === "id" ? "Contoh sementara" : "Temporary sample"}
            </span>
          )}
        </>
      )}
    </div>
  );
}
