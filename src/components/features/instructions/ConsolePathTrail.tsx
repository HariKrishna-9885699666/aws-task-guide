"use client";
import { useSettings } from "@/components/layout/AppProvider";
import { applySettingsToCommand } from "@/lib/storage";
import { RichText } from "@/components/ui/RichText";
import { COPY } from "@/config/copy";

interface ConsolePathTrailProps {
  path: string[];
  instructions: string[];
  consoleLink: string;
}

export function ConsolePathTrail({
  path,
  instructions,
  consoleLink,
}: ConsolePathTrailProps) {
  const { settings } = useSettings();
  return (
    <section className="min-w-0">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-3">
        <h2 className="text-sm font-semibold">{COPY.command.consoleTitle}</h2>
        <a
          href={consoleLink}
          target="_blank"
          rel="noopener noreferrer"
          className="button-secondary"
        >
          {COPY.command.openConsole}
        </a>
      </div>
      <ol
        aria-label={COPY.command.consoleTitle}
        className="flex flex-wrap gap-x-2 gap-y-1 py-3 text-xs text-slate-400"
      >
        {path.map((segment, index) => (
          <li
            key={`${segment}-${index}`}
            className="min-w-0 break-words before:mr-2 before:text-slate-600 before:content-['/'] first:before:hidden"
          >
            {applySettingsToCommand(segment, settings)}
          </li>
        ))}
      </ol>
      <ol className="list-decimal space-y-3 py-2 pl-5 text-sm leading-relaxed text-slate-300 marker:text-slate-400">
        {instructions.map((instruction, index) => (
          <li key={index}>
            <RichText
              text={applySettingsToCommand(instruction, settings)}
              enableGlossary={false}
            />
          </li>
        ))}
      </ol>
    </section>
  );
}
