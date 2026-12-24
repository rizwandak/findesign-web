import React from "react";

export function TechLogo({ id, className }: { id: string; className?: string }) {
  const base = className ?? "h-5 w-5 shrink-0";

  switch (id) {
    case "react":
      return (
        <svg viewBox="0 0 24 24" className={base} fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="2.2" fill="#61DAFB" />
          <ellipse cx="12" cy="12" rx="10" ry="4" stroke="#61DAFB" strokeWidth="1.6" />
          <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)" stroke="#61DAFB" strokeWidth="1.6" />
          <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)" stroke="#61DAFB" strokeWidth="1.6" />
        </svg>
      );
    case "vite":
      return (
        <svg viewBox="0 0 24 24" className={base} fill="none" aria-hidden="true">
          <path d="M21 4L12.5 20.5L3 4L12 6.5L21 4Z" fill="#646CFF" />
          <path d="M16.5 2.5L9.5 14L12.5 13.2L10.8 20L17.8 9.2L14.5 10L16.5 2.5Z" fill="#FFD62E" />
        </svg>
      );
    case "tailwind":
      return (
        <svg viewBox="0 0 24 24" className={base} fill="#38BDF8" aria-hidden="true">
          <path d="M12 6C9.3 6 7.6 7.3 7 10C8 8.7 9.1 8.2 10.5 8.5C11.3 8.7 11.8 9.3 12.4 9.9C13.4 10.9 14.5 12 17 12C19.7 12 21.4 10.7 22 8C21 9.3 19.9 9.8 18.5 9.5C17.7 9.3 17.2 8.7 16.6 8.1C15.6 7.1 14.5 6 12 6ZM7 12C4.3 12 2.6 13.3 2 16C3 14.7 4.1 14.2 5.5 14.5C6.3 14.7 6.8 15.3 7.4 15.9C8.4 16.9 9.5 18 12 18C14.7 18 16.4 16.7 17 14C16 15.3 14.9 15.8 13.5 15.5C12.7 15.3 12.2 14.7 11.6 14.1C10.6 13.1 9.5 12 7 12Z" />
        </svg>
      );
    case "javascript":
      return (
        <svg viewBox="0 0 24 24" className={base} aria-hidden="true">
          <rect width="20" height="20" x="2" y="2" rx="4" fill="#F7DF1E" />
          <path d="M10.5 15.8C10.5 17.1 9.7 17.8 8.4 17.8C7.4 17.8 6.8 17.3 6.5 16.6L7.9 15.8C8.1 16.2 8.3 16.4 8.7 16.4C9.1 16.4 9.3 16.2 9.3 15.7V11.2H10.5V15.8ZM14.6 17.8C13.2 17.8 12.4 17.2 12 16.3L13.4 15.5C13.7 16 14.1 16.4 14.7 16.4C15.3 16.4 15.7 16.1 15.7 15.7C15.7 15.2 15.3 15 14.4 14.6L14 14.4C12.8 13.9 12.2 13.3 12.2 12.2C12.2 11.1 13.1 10.3 14.5 10.3C15.5 10.3 16.3 10.7 16.7 11.5L15.4 12.3C15.2 11.9 14.9 11.7 14.5 11.7C14 11.7 13.7 11.9 13.7 12.2C13.7 12.6 14 12.8 14.8 13.1L15.2 13.3C16.6 13.9 17.2 14.5 17.2 15.6C17.2 16.9 16.2 17.8 14.6 17.8Z" fill="#160A2B" />
        </svg>
      );
    case "typescript":
      return (
        <svg viewBox="0 0 24 24" className={base} aria-hidden="true">
          <rect width="20" height="20" x="2" y="2" rx="4" fill="#3178C6" />
          <path d="M7.5 11.5H12.5V12.8H10.7V17.5H9.2V12.8H7.5V11.5ZM15.7 17.6C14.3 17.6 13.4 17 13 16.1L14.2 15.3C14.5 15.9 15 16.2 15.7 16.2C16.4 16.2 16.8 15.9 16.8 15.5C16.8 15 16.4 14.8 15.4 14.4L15 14.2C13.8 13.7 13.2 13.1 13.2 12C13.2 10.9 14.1 10.1 15.5 10.1C16.6 10.1 17.4 10.5 17.9 11.3L16.7 12.1C16.4 11.7 16 11.5 15.5 11.5C15 11.5 14.7 11.7 14.7 12C14.7 12.4 15 12.6 15.8 12.9L16.2 13.1C17.6 13.7 18.2 14.3 18.2 15.4C18.2 16.7 17.2 17.6 15.7 17.6Z" fill="#FFFFFF" />
        </svg>
      );
    case "nodejs":
      return (
        <svg viewBox="0 0 24 24" className={base} aria-hidden="true">
          <path d="M12 2L20.5 6.9V17.1L12 22L3.5 17.1V6.9L12 2Z" fill="#539E43" />
          <path d="M12 6.5L16.5 9.1V14.9L12 17.5L7.5 14.9V9.1L12 6.5Z" fill="#FFFFFF" fillOpacity="0.22" />
        </svg>
      );
    case "nextjs":
      return (
        <svg viewBox="0 0 24 24" className={base} aria-hidden="true">
          <circle cx="12" cy="12" r="10" fill="#160A2B" />
          <path d="M8.5 16.5V7.5L16.8 18" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M15.5 7.5V12.5" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case "figma":
      return (
        <svg viewBox="0 0 24 24" className={base} aria-hidden="true">
          <path d="M9 2H12V8H9C7.3 8 6 6.7 6 5C6 3.3 7.3 2 9 2Z" fill="#F24E1E" />
          <path d="M12 2H15C16.7 2 18 3.3 18 5C18 6.7 16.7 8 15 8H12V2Z" fill="#FF7262" />
          <path d="M9 8H12V14H9C7.3 14 6 12.7 6 11C6 9.3 7.3 8 9 8Z" fill="#A259FF" />
          <circle cx="15" cy="11" r="3" fill="#1ABCFE" />
          <path d="M9 14H12V17C12 18.7 10.7 20 9 20C7.3 20 6 18.7 6 17C6 15.3 7.3 14 9 14Z" fill="#0ACF83" />
        </svg>
      );
    case "supabase":
      return (
        <svg viewBox="0 0 24 24" className={base} aria-hidden="true">
          <path d="M13.3 21.3C12.7 22 11.5 21.6 11.5 20.6V13.8H19.4C20.4 13.8 20.9 15 20.2 15.7L13.3 21.3Z" fill="#3ECF8E" />
          <path d="M10.7 2.7C11.3 2 12.5 2.4 12.5 3.4V10.2H4.6C3.6 10.2 3.1 9 3.8 8.3L10.7 2.7Z" fill="#3ECF8E" fillOpacity="0.72" />
        </svg>
      );
    case "antigravity":
      return (
        <svg viewBox="0 0 24 24" className={base} aria-hidden="true">
          <circle cx="12" cy="12" r="9.5" fill="#6D28D9" />
          <path d="M12 5.5C12.6 9 15 11.4 18.5 12C15 12.6 12.6 15 12 18.5C11.4 15 9 12.6 5.5 12C9 11.4 11.4 9 12 5.5Z" fill="#C4B5FD" />
        </svg>
      );
    case "html":
      return (
        <svg viewBox="0 0 24 24" className={base} aria-hidden="true">
          <path d="M4 3H20L18.5 18.5L12 21L5.5 18.5L4 3Z" fill="#E34F26" />
          <path d="M8 7H16L15.7 10H10.5L10.7 12.3H15.5L15 16.5L12 17.4L9 16.5L8.8 14H10.8L10.9 15L12 15.3L13.1 15L13.3 13.7H8.8L8 7Z" fill="#FFFFFF" />
        </svg>
      );
    case "css":
      return (
        <svg viewBox="0 0 24 24" className={base} aria-hidden="true">
          <path d="M4 3H20L18.5 18.5L12 21L5.5 18.5L4 3Z" fill="#1572B6" />
          <path d="M8 7H16L15.5 10H10.8L11 12H15.3L14.8 16.2L12 17.1L9.2 16.2L9 13.8H11L11.1 14.8L12 15.1L12.9 14.8L13.1 13.4H8.9L8 7Z" fill="#FFFFFF" />
        </svg>
      );
    case "git":
      return (
        <svg viewBox="0 0 24 24" className={base} aria-hidden="true">
          <rect x="4" y="4" width="16" height="16" rx="3" transform="rotate(45 12 12)" fill="#F05032" />
          <circle cx="12" cy="9" r="1.6" fill="#FFFFFF" />
          <circle cx="12" cy="15.5" r="1.6" fill="#FFFFFF" />
          <circle cx="15" cy="12" r="1.6" fill="#FFFFFF" />
          <path d="M12 9V15.5M12 10.5L15 12" stroke="#FFFFFF" strokeWidth="1.4" />
        </svg>
      );
    case "sony":
      return (
        <svg viewBox="0 0 24 24" className={base} aria-hidden="true">
          <rect width="22" height="14" x="1" y="5" rx="3" fill="#18181B" stroke="#FFFFFF" strokeOpacity="0.35" strokeWidth="1" />
          <text x="12" y="14.6" textAnchor="middle" fill="#FFFFFF" fontFamily="serif" fontWeight="700" fontSize="6.6" letterSpacing="0.8">
            SONY
          </text>
        </svg>
      );
    case "canon":
      return (
        <svg viewBox="0 0 24 24" className={base} aria-hidden="true">
          <rect width="22" height="14" x="1" y="5" rx="3" fill="#FFFFFF" />
          <text x="12" y="14.4" textAnchor="middle" fill="#CC0000" fontFamily="serif" fontWeight="700" fontSize="6.1">
            Canon
          </text>
        </svg>
      );
    case "godox":
      return (
        <svg viewBox="0 0 24 24" className={base} aria-hidden="true">
          <rect width="20" height="20" x="2" y="2" rx="5" fill="#F97316" />
          <path d="M13.5 4.5L7.5 13H12L10.5 19.5L16.5 11H12L13.5 4.5Z" fill="#FFFFFF" />
        </svg>
      );
    case "lightroom":
      return (
        <svg viewBox="0 0 24 24" className={base} aria-hidden="true">
          <rect width="20" height="20" x="2" y="2" rx="4.5" fill="#001E36" stroke="#31A8FF" strokeWidth="1.2" />
          <text x="12" y="15.8" textAnchor="middle" fill="#31A8FF" fontFamily="sans-serif" fontWeight="700" fontSize="10.2">
            Lr
          </text>
        </svg>
      );
    case "affinity":
      return (
        <svg viewBox="0 0 24 24" className={base} aria-hidden="true">
          <rect width="20" height="20" x="2" y="2" rx="5" fill="#4E2A8E" />
          <path d="M12.2 5L18.5 16.5H13.5L12 13.7L10.2 16.5H5.5L12.2 5Z" fill="#E9D5FF" />
        </svg>
      );
    default:
      return (
        <span
          aria-hidden="true"
          className="inline-block h-3.5 w-3.5 shrink-0 rounded-full bg-violet"
        />
      );
  }
}
