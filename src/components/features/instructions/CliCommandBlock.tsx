"use client";
import { useMemo } from "react";
import { AlertTriangle, Check, Copy } from "lucide-react";
import { useSettings } from "@/components/layout/AppProvider";
import { useClipboard } from "@/hooks/useClipboard";
import {
  applySettingsToCommand,
  extractPlaceholders,
  isDestructiveCommand,
} from "@/lib/storage";
import { COPY } from "@/config/copy";
import { SHELL_MODES } from "@/config/settings";

interface CliCommandBlockProps {
  command: string;
  powerShellCommand?: string;
  forceDestructive?: boolean;
  label?: string;
}

export function CliCommandBlock({
  command,
  powerShellCommand,
  forceDestructive = false,
  label = COPY.command.title,
}: CliCommandBlockProps) {
  const { settings, updateSettings } = useSettings();
  const { copied, error, copy } = useClipboard();
  const raw =
    settings.shell === "powershell" && powerShellCommand
      ? powerShellCommand
      : command;
  const resolved = useMemo(
    () => applySettingsToCommand(raw, settings),
    [raw, settings],
  );
  const placeholders = useMemo(() => extractPlaceholders(resolved), [resolved]);
  const destructive = forceDestructive || isDestructiveCommand(resolved);
  return (
    <section
      className={`min-w-0 overflow-hidden rounded-md border bg-slate-900 ${destructive ? "border-rose-900" : "border-slate-800"}`}
    >
      {destructive && (
        <div className="flex items-start gap-2 border-b border-rose-900 bg-rose-950/20 p-3 text-xs leading-relaxed text-rose-200">
          <AlertTriangle className="h-4 w-4 shrink-0" aria-hidden="true" />
          <p>
            <strong>{COPY.command.warning}</strong> {COPY.command.warningHelp}
          </p>
        </div>
      )}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 px-3 py-2">
        <h2 className="text-sm font-semibold">{label}</h2>
        <div className="flex flex-wrap items-center gap-2">
          {powerShellCommand && powerShellCommand !== command && (
            <div
              role="group"
              aria-label={COPY.command.shell}
              className="flex gap-1"
            >
              {SHELL_MODES.map((shell) => (
                <button
                  key={shell}
                  type="button"
                  aria-pressed={settings.shell === shell}
                  onClick={() => updateSettings({ shell })}
                  className="segmented-option px-2 text-xs"
                >
                  {COPY.command[shell]}
                </button>
              ))}
            </div>
          )}
          <button
            type="button"
            onClick={() => void copy(resolved)}
            aria-label={COPY.command.copyLabel}
            className="button-secondary inline-flex items-center gap-2"
          >
            {copied ? (
              <Check className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Copy className="h-4 w-4" aria-hidden="true" />
            )}
            {copied ? COPY.feedback.copied : COPY.feedback.copy}
          </button>
        </div>
      </div>
      <pre
        tabIndex={0}
        aria-label={label}
        className="max-w-full overflow-x-auto p-4 text-xs leading-6 text-slate-200"
      >
        <code>{resolved}</code>
      </pre>
      <div
        role={error ? "alert" : "status"}
        aria-live="polite"
        className={error ? "px-4 pb-3 text-sm text-rose-300" : "sr-only"}
      >
        {error ?? (copied ? COPY.feedback.copied : "")}
      </div>
      {placeholders.length > 0 && (
        <div className="flex flex-wrap gap-2 border-t border-slate-800 p-3 text-xs text-slate-300">
          <span>{COPY.command.replace}</span>
          {placeholders.map((placeholder) => (
            <code key={placeholder} className="text-amber-300">
              {placeholder}
            </code>
          ))}
        </div>
      )}
    </section>
  );
}
