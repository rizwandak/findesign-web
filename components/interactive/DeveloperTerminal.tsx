"use client";

import React, { useEffect, useRef, useState } from "react";
import { RotateCcw, Terminal as TerminalIcon } from "lucide-react";
import { PROFILE, SOCIAL_LINKS } from "@/data/profile";
import { EXPERIENCE_GROUPS } from "@/data/experience";
import { SKILL_CATEGORIES } from "@/data/skills";
import { PROJECTS } from "@/data/projects";
import { usePortfolio } from "@/components/providers/PortfolioProvider";

interface TerminalEntry {
  id: string;
  command?: string;
  lines: Array<{
    text: string;
    tone?: "default" | "muted" | "blue" | "emerald" | "error";
    href?: string;
  }>;
}

const AVAILABLE_COMMANDS = [
  "help",
  "about",
  "experience",
  "skills",
  "projects",
  "design",
  "contact",
  "github",
  "clear",
] as const;

function createInitialHistory(): TerminalEntry[] {
  return [
    {
      id: "welcome",
      lines: [
        { text: "Welcome to Rizwanda.dev", tone: "emerald" },
        { text: "Type 'help' to explore the portfolio.", tone: "muted" },
      ],
    },
  ];
}

export function DeveloperTerminal() {
  const { locale } = usePortfolio();
  const [entries, setEntries] = useState<TerminalEntry[]>(createInitialHistory);
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState<number>(-1);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [entries]);

  const executeCommand = (rawCommand: string) => {
    const trimmed = rawCommand.trim();
    if (!trimmed) return;

    const cmd = trimmed.toLowerCase();
    setHistory((prev) => [...prev, trimmed]);
    setHistoryIndex(-1);
    setInput("");

    if (cmd === "clear") {
      setEntries([]);
      return;
    }

    let lines: TerminalEntry["lines"] = [];

    switch (cmd) {
      case "help":
        lines = [
          { text: "Available commands:", tone: "blue" },
          { text: "  help        — Show available commands" },
          { text: "  about       — Personal introduction & background" },
          { text: "  experience  — Organizational & leadership journey" },
          { text: "  skills      — Creative & engineering capabilities" },
          { text: "  projects    — Featured web development projects" },
          { text: "  design      — FinDesign Studios information" },
          { text: "  contact     — Direct contact & social links" },
          { text: "  github      — Open GitHub profile in a new tab" },
          { text: "  clear       — Clear terminal output" },
        ];
        break;

      case "about":
        lines = [
          {
            text: `${PROFILE.name} — ${PROFILE.role[locale]}`,
            tone: "emerald",
          },
          { text: `Brand: Founder of ${PROFILE.brand}` },
          {
            text: "Education: Information Technology Education (FILKOM UB) • Software Engineering (SMK Telkom Malang)",
            tone: "muted",
          },
          {
            text: "Experience: 7 years exploring graphic design + full-stack web product development.",
          },
          { text: `"${PROFILE.coreMessage[locale]}"`, tone: "blue" },
        ];
        break;

      case "experience":
        lines = EXPERIENCE_GROUPS.flatMap((group) => [
          { text: `[${group.year}]`, tone: "blue" as const },
          ...group.items.map((item) => ({
            text: `  • ${item.role[locale]} — ${item.organization}${
              item.subItems ? ` (${item.subItems.join(", ")})` : ""
            }`,
          })),
        ]);
        break;

      case "skills":
        lines = SKILL_CATEGORIES.flatMap((cat) => [
          { text: `${cat.index} / ${cat.title[locale]}`, tone: "emerald" as const },
          { text: `  ${cat.skills.join(" • ")}`, tone: "muted" as const },
        ]);
        break;

      case "projects":
        lines = [
          { text: "Featured Web Development Projects:", tone: "blue" },
          ...PROJECTS.map((p) => ({
            text: `  ${p.number}. ${p.title[locale]} — ${p.category[locale]}${
              p.liveUrl ? ` (${p.liveUrl})` : ""
            }`,
            tone: p.featured ? ("emerald" as const) : ("default" as const),
          })),
        ];
        break;

      case "design":
        lines = [
          { text: "FinDesign Studios", tone: "emerald" },
          {
            text: "Creative design practice founded by Rizwanda Keysha.",
          },
          {
            text: "Focus: Social Media Design, Branding & Visual Identity, Event & Campaign Design, Merchandise, Promotional Design, UI/UX.",
            tone: "muted",
          },
          {
            text: `Instagram: ${SOCIAL_LINKS.instagram}`,
            tone: "blue",
            href: SOCIAL_LINKS.instagram,
          },
        ];
        break;

      case "contact":
        lines = [
          { text: "Direct Channels:", tone: "emerald" },
          {
            text: `  WhatsApp  : ${SOCIAL_LINKS.whatsapp}`,
            tone: "blue",
            href: SOCIAL_LINKS.whatsapp,
          },
          {
            text: `  LinkedIn  : ${SOCIAL_LINKS.linkedin}`,
            tone: "blue",
            href: SOCIAL_LINKS.linkedin,
          },
          {
            text: `  GitHub    : ${SOCIAL_LINKS.github}`,
            tone: "blue",
            href: SOCIAL_LINKS.github,
          },
          {
            text: `  Instagram : ${SOCIAL_LINKS.instagram}`,
            tone: "blue",
            href: SOCIAL_LINKS.instagram,
          },
        ];
        break;

      case "github":
        if (typeof window !== "undefined") {
          window.open(SOCIAL_LINKS.github, "_blank", "noopener,noreferrer");
        }
        lines = [
          {
            text: `Opening ${SOCIAL_LINKS.github} in a new tab...`,
            tone: "emerald",
            href: SOCIAL_LINKS.github,
          },
        ];
        break;

      default:
        lines = [
          {
            text: `Command not found: '${trimmed}'. Type 'help' to see available commands.`,
            tone: "error",
          },
        ];
        break;
    }

    setEntries((prev) => [
      ...prev,
      {
        id: `${Date.now()}-${Math.random()}`,
        command: trimmed,
        lines,
      },
    ]);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      executeCommand(input);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (history.length === 0) return;
      const nextIdx =
        historyIndex === -1 ? history.length - 1 : Math.max(0, historyIndex - 1);
      setHistoryIndex(nextIdx);
      setInput(history[nextIdx]);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (historyIndex === -1) return;
      if (historyIndex >= history.length - 1) {
        setHistoryIndex(-1);
        setInput("");
      } else {
        const nextIdx = historyIndex + 1;
        setHistoryIndex(nextIdx);
        setInput(history[nextIdx]);
      }
    }
  };

  const handleReset = () => {
    setEntries(createInitialHistory());
    setInput("");
    setHistoryIndex(-1);
    inputRef.current?.focus();
  };

  return (
    <div
      data-xray="DeveloperTerminal"
      className="overflow-hidden rounded-2xl border border-white/[0.1] bg-[#0C0C10] shadow-2xl"
    >
      {/* Terminal chrome */}
      <div className="flex items-center justify-between border-b border-white/[0.08] bg-[#15151A] px-4 py-3">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-[#3F3F46]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#3F3F46]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#3F3F46]" />
          </div>
          <div className="flex items-center gap-1.5 font-mono text-xs text-[#A1A1AA]">
            <TerminalIcon className="h-3.5 w-3.5 text-[#10B981]" />
            <span>rizwanda@portfolio:~</span>
          </div>
        </div>

        <button
          type="button"
          onClick={handleReset}
          title="Reset terminal"
          className="inline-flex items-center gap-1.5 rounded-md border border-white/[0.08] bg-[#1C1C22] px-2.5 py-1 font-mono text-[11px] text-[#A1A1AA] transition-colors hover:border-white/[0.18] hover:text-[#FAFAFA] cursor-pointer"
        >
          <RotateCcw className="h-3 w-3" />
          <span>Reset</span>
        </button>
      </div>

      {/* Output area */}
      <div
        ref={scrollRef}
        onClick={() => inputRef.current?.focus()}
        className="h-[300px] sm:h-[340px] overflow-y-auto p-4 sm:p-5 font-mono text-xs sm:text-[13px] leading-relaxed cursor-text"
      >
        <div className="space-y-4">
          {entries.map((entry) => (
            <div key={entry.id} className="space-y-1">
              {entry.command && (
                <div className="flex items-center gap-2 text-[#FAFAFA]">
                  <span className="text-[#10B981] select-none">$</span>
                  <span>{entry.command}</span>
                </div>
              )}
              {entry.lines.map((line, i) => {
                const colorClass =
                  line.tone === "emerald"
                    ? "text-[#6EE7B7]"
                    : line.tone === "blue"
                      ? "text-[#93C5FD]"
                      : line.tone === "muted"
                        ? "text-[#71717A]"
                        : line.tone === "error"
                          ? "text-rose-400"
                          : "text-[#D4D4D8]";

                return (
                  <p key={i} className={`whitespace-pre-wrap break-words ${colorClass}`}>
                    {line.href ? (
                      <a
                        href={line.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline decoration-white/20 underline-offset-4 hover:text-[#FAFAFA]"
                      >
                        {line.text}
                      </a>
                    ) : (
                      line.text
                    )}
                  </p>
                );
              })}
            </div>
          ))}
        </div>

        {/* Active prompt line */}
        <div className="mt-4 flex items-center gap-2">
          <span className="text-[#10B981] select-none">$</span>
          <div className="relative flex-1 flex items-center">
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              aria-label="Terminal command input"
              autoComplete="off"
              autoCapitalize="off"
              spellCheck={false}
              placeholder="help"
              className="w-full bg-transparent font-mono text-xs sm:text-[13px] text-[#FAFAFA] placeholder:text-[#52525B] focus:outline-none"
            />
            {input.length === 0 && (
              <span
                aria-hidden="true"
                className="pointer-events-none absolute left-[34px] h-4 w-1.5 bg-[#3B82F6] animate-cursor-blink"
              />
            )}
          </div>
        </div>
      </div>

      {/* Quick command chips (great for mobile & discoverability) */}
      <div className="flex flex-wrap items-center gap-1.5 border-t border-white/[0.08] bg-[#101014] px-4 py-3">
        <span className="mr-1 font-mono text-[10px] uppercase tracking-wider text-[#71717A]">
          Quick:
        </span>
        {AVAILABLE_COMMANDS.map((cmd) => (
          <button
            key={cmd}
            type="button"
            onClick={() => executeCommand(cmd)}
            className="rounded-md border border-white/[0.08] bg-[#15151A] px-2 py-1 font-mono text-[11px] text-[#A1A1AA] transition-colors hover:border-[#3B82F6]/50 hover:text-[#FAFAFA] cursor-pointer"
          >
            {cmd}
          </button>
        ))}
      </div>
    </div>
  );
}
