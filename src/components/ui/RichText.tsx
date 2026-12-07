"use client";

import React, { useId, useLayoutEffect, useRef, useState } from "react";
import { GLOSSARY } from "@/data/glossary";

function GlossaryWord({ label, termKey }: { label: string; termKey: string }) {
  const [open, setOpen] = useState(false);
  const [left, setLeft] = useState(0);
  const anchorRef = useRef<HTMLSpanElement>(null);
  const tooltipRef = useRef<HTMLSpanElement>(null);
  const tooltipId = useId();
  const entry = GLOSSARY[termKey];
  useLayoutEffect(() => {
    if (!open) return;
    const positionTooltip = () => {
      const anchor = anchorRef.current;
      const tooltip = tooltipRef.current;
      if (!anchor || !tooltip) return;
      const anchorLeft = anchor.getBoundingClientRect().left;
      const width = tooltip.getBoundingClientRect().width;
      const maxLeft = document.documentElement.clientWidth - width - 16;
      setLeft(Math.max(16, Math.min(anchorLeft, maxLeft)) - anchorLeft);
    };
    positionTooltip();
    window.addEventListener("resize", positionTooltip);
    return () => window.removeEventListener("resize", positionTooltip);
  }, [open]);
  if (!entry) return <>{label}</>;

  return (
    <span
      ref={anchorRef}
      className="relative inline-block"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        type="button"
        onFocus={() => setOpen(true)}
        onBlur={() => setOpen(false)}
        onClick={() => setOpen((o) => !o)}
        onKeyDown={(event) => {
          if (event.key === "Escape") {
            setOpen(false);
            event.stopPropagation();
          }
        }}
        aria-describedby={open ? tooltipId : undefined}
        className="cursor-help border-b border-dashed border-sky-400/70 text-sky-200 transition-colors hover:border-sky-300 hover:text-white"
      >
        {label}
      </button>
      {open && (
        <span
          ref={tooltipRef}
          role="tooltip"
          id={tooltipId}
          style={{ left }}
          className="absolute bottom-full z-50 mb-2 w-56 rounded-md border border-slate-600 bg-slate-900 p-3 text-left text-xs leading-relaxed text-slate-200"
        >
          <span className="mb-1 block font-medium text-slate-100">
            {entry.term}
          </span>
          <span>{entry.definition}</span>
        </span>
      )}
    </span>
  );
}

const GLOSSARY_KEYS = Object.keys(GLOSSARY).sort((a, b) => b.length - a.length);
const GLOSSARY_REGEX = new RegExp(
  `\\b(${GLOSSARY_KEYS.map((k) => k.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})\\b`,
  "gi",
);

function renderGlossaryText(
  text: string,
  seen: Set<string>,
): React.ReactNode[] {
  const parts: React.ReactNode[] = [];
  let lastIndex = 0;
  GLOSSARY_REGEX.lastIndex = 0;

  let match: RegExpExecArray | null;
  while ((match = GLOSSARY_REGEX.exec(text)) !== null) {
    const matched = match[0];
    const key = matched.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);

    if (match.index > lastIndex) {
      parts.push(text.slice(lastIndex, match.index));
    }
    parts.push(
      <GlossaryWord
        key={`${key}-${match.index}`}
        label={matched}
        termKey={key}
      />,
    );
    lastIndex = match.index + matched.length;
  }

  if (lastIndex < text.length) {
    parts.push(text.slice(lastIndex));
  }
  return parts;
}

/**
 * Renders lightweight inline Markdown (**bold**, `code`, [links](url))
 * and highlights the first occurrence of glossary terms with interactive tooltips.
 */
export function RichText({
  text,
  enableGlossary = true,
  className = "",
}: {
  text: string;
  enableGlossary?: boolean;
  className?: string;
}) {
  const seen = new Set<string>();
  const tokenRegex = /(\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\(https?:\/\/[^)]+\))/g;
  const nodes: React.ReactNode[] = [];
  let lastIndex = 0;

  let match: RegExpExecArray | null;
  while ((match = tokenRegex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      const plain = text.slice(lastIndex, match.index);
      nodes.push(
        ...(enableGlossary ? renderGlossaryText(plain, seen) : [plain]),
      );
    }

    const token = match[0];
    if (token.startsWith("**") && token.endsWith("**")) {
      nodes.push(
        <strong key={match.index} className="font-semibold text-white">
          {token.slice(2, -2)}
        </strong>,
      );
    } else if (token.startsWith("`") && token.endsWith("`")) {
      nodes.push(
        <code
          key={match.index}
          className="rounded bg-slate-900 px-1 py-0.5 font-mono text-xs text-slate-200"
        >
          {token.slice(1, -1)}
        </code>,
      );
    } else if (token.startsWith("[")) {
      const linkMatch = token.match(/^\[([^\]]+)\]\((https?:\/\/[^)]+)\)$/);
      if (linkMatch) {
        nodes.push(
          <a
            key={match.index}
            href={linkMatch[2]}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-sky-400 underline decoration-sky-400/40 underline-offset-4 transition-colors hover:text-sky-300"
          >
            {linkMatch[1]}
          </a>,
        );
      } else {
        nodes.push(token);
      }
    }

    lastIndex = match.index + token.length;
  }

  if (lastIndex < text.length) {
    const rest = text.slice(lastIndex);
    nodes.push(...(enableGlossary ? renderGlossaryText(rest, seen) : [rest]));
  }

  return <span className={className}>{nodes}</span>;
}
