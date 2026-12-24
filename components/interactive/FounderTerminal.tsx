"use client";

import React, { useRef, useState } from "react";
import { Terminal } from "lucide-react";
import { SOCIAL_LINKS, STUDIO } from "@/data/profile";
import { EXPERIENCE_ITEMS } from "@/data/experience";
import { SKILL_ITEMS } from "@/data/skills";
import { usePortfolio } from "@/components/providers/PortfolioProvider";
import { cn } from "@/lib/utils";

interface HistoryEntry {
  id: number;
  command: string;
  lines: string[];
}

const QUICK_COMMANDS = ["help", "whoami", "exp", "skills", "links", "clear"];

export function FounderTerminal() {
  const { locale, playSound } = usePortfolio();
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<HistoryEntry[]>([
    {
      id: 0,
      command: "whoami",
      lines: [
        `${STUDIO.founderName} — ${STUDIO.founderRole[locale]}`,
        `${STUDIO.location} • ${STUDIO.name}`,
      ],
    },
  ]);
  const inputRef = useRef<HTMLInputElement>(null);

  const runCommand = (raw: string) => {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;
    playSound("primary");

    if (cmd === "clear") {
      setHistory([]);
      setInput("");
      return;
    }

    let lines: string[] = [];
    switch (cmd) {
      case "help":
        lines =
          locale === "id"
            ? [
                "Perintah tersedia:",
                "  whoami   — Profil singkat founder",
                "  exp      — Daftar pengalaman utama",
                "  skills   — Tools & teknologi",
                "  links    — Tautan kontak & profil",
                "  clear    — Bersihkan layar terminal",
              ]
            : [
                "Available commands:",
                "  whoami   — Short founder profile",
                "  exp      — Key experience list",
                "  skills   — Tools & technologies",
                "  links    — Contact & social links",
                "  clear    — Clear terminal output",
              ];
        break;
      case "whoami":
        lines = [
          `${STUDIO.founderName}`,
          `${STUDIO.founderRole[locale]}`,
          `${STUDIO.founderBio[locale]}`,
        ];
        break;
      case "exp":
        lines = EXPERIENCE_ITEMS.map(
          (item) => `• [${item.period}] ${item.role[locale]} — ${item.organization}`
        );
        break;
      case "skills":
        lines = [SKILL_ITEMS.map((s) => s.name).join(" • ")];
        break;
      case "links":
        lines = [
          `WhatsApp  : ${SOCIAL_LINKS.whatsapp}`,
          `Instagram : ${SOCIAL_LINKS.instagram}`,
          `LinkedIn  : ${SOCIAL_LINKS.linkedin}`,
          `GitHub    : ${SOCIAL_LINKS.github}`,
          `Merch     : ${SOCIAL_LINKS.filkomMerch}`,
        ];
        break;
      default:
        lines = [
          locale === "id"
            ? `Perintah tidak dikenal: "${cmd}". Ketik "help" untuk daftar perintah.`
            : `Unknown command: "${cmd}". Type "help" for available commands.`,
        ];
    }

    setHistory((prev) => [
      ...prev,
      { id: Date.now() + Math.random(), command: cmd, lines },
    ]);
    setInput("");
  };

  return (
    <div
      data-xray="DeveloperTerminal"
      className="overflow-hidden rounded-[22px] border border-white/15 bg-ink text-white shadow-[0_24px_60px_-24px_rgba(22,10,43,0.7)]"
    >
      {/* Terminal header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 bg-plum/60 px-4 py-3">
        <div className="flex items-center gap-2 font-mono text-xs text-lilac">
          <Terminal className="h-4 w-4" aria-hidden="true" />
          <span>rizwanda@findesign:~</span>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {QUICK_COMMANDS.map((cmd) => (
            <button
              key={cmd}
              type="button"
              onClick={() => runCommand(cmd)}
              className="min-h-[32px] cursor-pointer rounded-full border border-white/15 bg-white/5 px-3 font-mono text-[11px] text-white/85 transition-colors hover:border-select hover:bg-white/15"
            >
              {cmd}
            </button>
          ))}
        </div>
      </div>

      {/* Terminal body */}
      <div
        onClick={() => inputRef.current?.focus()}
        className="max-h-[340px] space-y-4 overflow-y-auto p-5 font-mono text-xs leading-relaxed sm:text-[13px]"
      >
        {history.map((entry) => (
          <div key={entry.id}>
            <div className="flex items-center gap-2 text-select">
              <span>$</span>
              <span className="text-white">{entry.command}</span>
            </div>
            <div className="mt-1.5 space-y-1 pl-4 text-lilac/90">
              {entry.lines.map((line, i) => (
                <div key={i} className="break-words whitespace-pre-wrap">
                  {line}
                </div>
              ))}
            </div>
          </div>
        ))}

        <form
          onSubmit={(e) => {
            e.preventDefault();
            runCommand(input);
          }}
          className="flex items-center gap-2 pt-1"
        >
          <span className="text-select">$</span>
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            aria-label={
              locale === "id" ? "Ketik perintah terminal" : "Type terminal command"
            }
            placeholder="help"
            className="w-full bg-transparent font-mono text-xs text-white placeholder:text-white/35 focus:outline-none sm:text-[13px]"
          />
          <span
            aria-hidden="true"
            className={cn(
              "animate-cursor-blink inline-block h-4 w-2 bg-lilac"
            )}
          />
        </form>
      </div>
    </div>
  );
}
