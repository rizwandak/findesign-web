"use client";

import React, {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  Download,
  ExternalLink,
  FileText,
  Loader2,
  RotateCcw,
  X,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import { ASSETS, STUDIO } from "@/data/profile";
import { usePortfolio } from "@/components/providers/PortfolioProvider";
import { MOTION_EASE } from "@/lib/motion";
import { cn } from "@/lib/utils";

interface CvPreviewButtonProps {
  className?: string;
  variant?: "primary" | "light";
}

interface RenderedPage {
  pageNumber: number;
  dataUrl: string;
  width: number;
  height: number;
}

const emptySubscribe = () => () => {};

function useIsClient(): boolean {
  return useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
}

function useMediaQuery(query: string): boolean {
  const subscribe = useCallback(
    (onStoreChange: () => void) => {
      const mq = window.matchMedia(query);
      mq.addEventListener("change", onStoreChange);
      return () => mq.removeEventListener("change", onStoreChange);
    },
    [query]
  );

  const getSnapshot = useCallback(
    () => window.matchMedia(query).matches,
    [query]
  );

  return useSyncExternalStore(subscribe, getSnapshot, () => false);
}

interface MobilePdfCanvasViewerProps {
  src: string;
  locale: "id" | "en";
}

function MobilePdfCanvasViewer({ src, locale }: MobilePdfCanvasViewerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [pages, setPages] = useState<RenderedPage[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [zoom, setZoom] = useState(1);

  useEffect(() => {
    let cancelled = false;
    let destroyDoc: (() => Promise<void>) | null = null;

    async function loadPdf() {
      setLoading(true);
      setError(false);

      try {
        const pdfjsLib = await import("pdfjs-dist/legacy/build/pdf.mjs");
        if (cancelled) return;

        pdfjsLib.GlobalWorkerOptions.workerSrc = "/pdf.worker.min.mjs";

        const loadingTask = pdfjsLib.getDocument({
          url: src,
        });
        destroyDoc = () => loadingTask.destroy();
        const pdf = await loadingTask.promise;

        if (cancelled) {
          await loadingTask.destroy();
          return;
        }

        const containerWidth = Math.max(
          280,
          (containerRef.current?.clientWidth ?? window.innerWidth - 48) - 24
        );
        // Render at high resolution so zooming up to 200% stays crisp on Retina phones
        const dpr = Math.min(window.devicePixelRatio || 2, 2.5);
        const renderTargetWidth = Math.min(1800, Math.round(containerWidth * Math.max(dpr, 2)));

        const rendered: RenderedPage[] = [];

        for (let pageNum = 1; pageNum <= pdf.numPages; pageNum++) {
          if (cancelled) break;
          const page = await pdf.getPage(pageNum);
          const unscaledViewport = page.getViewport({ scale: 1 });
          const renderScale = renderTargetWidth / unscaledViewport.width;
          const viewport = page.getViewport({ scale: renderScale });

          const canvas = document.createElement("canvas");
          canvas.width = Math.floor(viewport.width);
          canvas.height = Math.floor(viewport.height);

          const renderTask = page.render({
            canvas,
            viewport,
          });
          await renderTask.promise;

          if (cancelled) {
            page.cleanup();
            break;
          }

          rendered.push({
            pageNumber: pageNum,
            dataUrl: canvas.toDataURL("image/png"),
            width: unscaledViewport.width,
            height: unscaledViewport.height,
          });
          page.cleanup();
        }

        if (!cancelled) {
          setPages(rendered);
          setLoading(false);
        }
      } catch {
        if (!cancelled) {
          setError(true);
          setLoading(false);
        }
      }
    }

    loadPdf();

    return () => {
      cancelled = true;
      if (destroyDoc) {
        void destroyDoc();
      }
    };
  }, [src]);

  const zoomOut = () => setZoom((z) => Math.max(1, Number((z - 0.25).toFixed(2))));
  const zoomIn = () => setZoom((z) => Math.min(2.25, Number((z + 0.25).toFixed(2))));
  const resetZoom = () => setZoom(1);

  if (loading) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center gap-3 px-6 text-center text-white/80">
        <Loader2 className="h-7 w-7 animate-spin text-lilac" aria-hidden="true" />
        <p className="text-sm font-medium">
          {locale === "id" ? "Memuat pratinjau CV..." : "Loading CV preview..."}
        </p>
      </div>
    );
  }

  if (error || pages.length === 0) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center gap-4 px-6 text-center">
        <p className="max-w-xs text-sm leading-relaxed text-white/80">
          {locale === "id"
            ? "Pratinjau tidak dapat dimuat di browser ini. Kamu bisa buka atau unduh file PDF langsung."
            : "Preview could not be loaded in this browser. You can open or download the PDF directly."}
        </p>
        <div className="flex flex-wrap items-center justify-center gap-2.5">
          <a
            href={src}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[42px] items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 text-xs font-semibold text-white transition-colors hover:bg-white/20"
          >
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
            <span>{locale === "id" ? "Buka PDF" : "Open PDF"}</span>
          </a>
          <a
            href={src}
            download="CV-Rizwanda-Keysha.pdf"
            className="inline-flex min-h-[42px] items-center gap-2 rounded-full bg-violet px-4 text-xs font-semibold text-white transition-colors hover:bg-lilac hover:text-ink"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            <span>{locale === "id" ? "Unduh PDF" : "Download PDF"}</span>
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="relative flex h-full w-full flex-col overflow-hidden">
      {/* Zoom controls bar */}
      <div className="flex items-center justify-between gap-2 border-b border-white/10 bg-[#120724] px-3.5 py-2 text-xs text-white/80">
        <span className="truncate text-[11px] text-lilac/85">
          {pages.length}{" "}
          {locale === "id"
            ? "halaman · cubit atau klik zoom"
            : pages.length > 1
              ? "pages · pinch or tap zoom"
              : "page · pinch or tap zoom"}
        </span>

        <div className="flex shrink-0 items-center gap-1">
          <button
            type="button"
            onClick={zoomOut}
            disabled={zoom <= 1}
            aria-label={locale === "id" ? "Perkecil" : "Zoom out"}
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ZoomOut className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
          <span className="min-w-[44px] text-center font-mono text-[11px] font-semibold text-white">
            {Math.round(zoom * 100)}%
          </span>
          <button
            type="button"
            onClick={zoomIn}
            disabled={zoom >= 2.25}
            aria-label={locale === "id" ? "Perbesar" : "Zoom in"}
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ZoomIn className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
          {zoom > 1 && (
            <button
              type="button"
              onClick={resetZoom}
              aria-label={locale === "id" ? "Reset zoom" : "Reset zoom"}
              className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-white/10 text-lilac transition-colors hover:bg-white/20"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      {/* Scrollable + zoomable PDF pages */}
      <div
        ref={containerRef}
        data-lenis-prevent
        style={{
          WebkitOverflowScrolling: "touch",
          touchAction: "pan-x pan-y pinch-zoom",
        }}
        className="flex-1 overflow-auto bg-[#0D061B] p-3"
      >
        <div
          style={{ width: `${zoom * 100}%` }}
          className="mx-auto flex flex-col items-center gap-3 transition-[width] duration-150 ease-out"
        >
          {pages.map((page) => (
            <div
              key={page.pageNumber}
              className="w-full overflow-hidden rounded-lg bg-white shadow-[0_14px_38px_-12px_rgba(0,0,0,0.75)]"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={page.dataUrl}
                alt={`CV ${STUDIO.founderName} - ${
                  locale === "id" ? "Halaman" : "Page"
                } ${page.pageNumber}`}
                width={Math.round(page.width)}
                height={Math.round(page.height)}
                className="block h-auto w-full select-none"
                draggable={false}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function CvPreviewButton({
  className,
  variant = "primary",
}: CvPreviewButtonProps) {
  const { locale, t, playSound } = usePortfolio();
  const [open, setOpen] = useState(false);
  const isClient = useIsClient();
  // Mobile screens and touch/coarse-pointer devices cannot reliably render PDFs inside <iframe>
  const useCanvasViewer = useMediaQuery("(max-width: 767px), (pointer: coarse)");

  useEffect(() => {
    if (!open) return;
    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevBodyOverflow;
      document.documentElement.style.overflow = prevHtmlOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const modalContent = (
    <AnimatePresence>
      {open && (
        <>
          {/* Dark backdrop */}
          <motion.div
            key="cv-backdrop"
            data-lenis-prevent
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={() => setOpen(false)}
            aria-hidden="true"
            style={{ backgroundColor: "rgba(8, 3, 18, 0.84)" }}
            className="fixed inset-0 z-[90]"
          />

          {/* PDF Preview Modal */}
          <motion.div
            key="cv-modal"
            data-lenis-prevent
            role="dialog"
            aria-modal="true"
            aria-label={`Preview CV ${STUDIO.founderName}`}
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.22, ease: MOTION_EASE }}
            style={{
              backgroundColor: "#160A2B",
              width: "min(920px, calc(100vw - 20px))",
              height: "min(90dvh, 880px)",
              left: "50%",
              top: "50%",
              x: "-50%",
              y: "-50%",
            }}
            className="fixed z-[95] flex flex-col overflow-hidden rounded-[22px] border border-white/20 text-white shadow-[0_32px_90px_-14px_rgba(0,0,0,0.9)] sm:rounded-[24px]"
          >
            {/* Header */}
            <div className="flex items-center justify-between gap-2 border-b border-white/15 px-3.5 py-3 sm:px-5 sm:py-3.5">
              <div className="min-w-0">
                <p className="truncate font-display text-sm font-bold text-white sm:text-lg">
                  CV · {STUDIO.founderName}
                </p>
                <p className="hidden text-xs text-lilac/80 sm:block">
                  {locale === "id"
                    ? "Pratinjau dokumen PDF"
                    : "PDF document preview"}
                </p>
              </div>

              <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
                <a
                  href={ASSETS.cvPath}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => playSound("primary")}
                  aria-label={locale === "id" ? "Buka PDF di tab baru" : "Open PDF in new tab"}
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 text-xs font-medium text-white transition-colors hover:bg-white/20 sm:min-h-[40px] sm:px-4"
                >
                  <ExternalLink className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
                  <span className="hidden sm:inline">
                    {locale === "id" ? "Buka PDF" : "Open PDF"}
                  </span>
                </a>

                <a
                  href={ASSETS.cvPath}
                  download="CV-Rizwanda-Keysha.pdf"
                  onClick={() => playSound("primary")}
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full bg-violet px-3.5 text-xs font-semibold text-white transition-colors hover:bg-lilac hover:text-ink sm:min-h-[40px] sm:gap-2 sm:px-5 sm:text-sm"
                >
                  <Download className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
                  <span>{locale === "id" ? "Unduh" : "Download"}</span>
                  <span className="hidden sm:inline">PDF</span>
                </a>

                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label={locale === "id" ? "Tutup pratinjau CV" : "Close CV preview"}
                  className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 sm:h-10 sm:w-10"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Embedded PDF Viewer */}
            <div className="relative min-h-0 flex-1 bg-[#0D061B]">
              {useCanvasViewer ? (
                <MobilePdfCanvasViewer src={ASSETS.cvPath} locale={locale} />
              ) : (
                <iframe
                  title={`CV ${STUDIO.founderName}`}
                  src={`${ASSETS.cvPath}#toolbar=0&navpanes=0`}
                  className="h-full w-full border-0"
                />
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );

  return (
    <>
      <button
        type="button"
        onClick={() => {
          playSound("primary");
          setOpen(true);
        }}
        className={cn(
          "inline-flex min-h-[48px] cursor-pointer items-center gap-2 rounded-full px-6 text-sm font-semibold transition-all duration-150 active:scale-[0.97]",
          variant === "primary"
            ? "bg-violet text-white shadow-[0_12px_28px_-10px_rgba(167,139,250,0.5)] hover:bg-lilac hover:text-ink"
            : "frosted-glass text-ink hover:bg-white",
          className
        )}
      >
        <FileText
          className={cn(
            "h-4 w-4",
            variant === "light" ? "text-violet" : undefined
          )}
          aria-hidden="true"
        />
        <span>{t.founder.viewCv}</span>
      </button>

      {isClient ? createPortal(modalContent, document.body) : null}
    </>
  );
}
