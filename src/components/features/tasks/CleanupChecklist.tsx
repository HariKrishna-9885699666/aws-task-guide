import type { CleanupItem } from "@/lib/task-schema";
import type { UserSettings } from "@/lib/storage";
import { applySettingsToCommand } from "@/lib/storage";
import { CliCommandBlock } from "@/components/features/instructions/CliCommandBlock";
import { RichText } from "@/components/ui/RichText";
import { COPY } from "@/config/copy";

interface CleanupChecklistProps {
  items: CleanupItem[];
  checked: Record<string, boolean>;
  settings: UserSettings;
  cleaned: boolean;
  onToggle: (id: string) => void;
}

export function CleanupChecklist({
  items,
  checked,
  settings,
  cleaned,
  onToggle,
}: CleanupChecklistProps) {
  return (
    <section id="cleanup" className="section scroll-mt-28">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-base font-medium">{COPY.task.cleanup}</h2>
        {cleaned && (
          <span className="text-xs text-emerald-300">{COPY.task.cleaned}</span>
        )}
      </div>
      <p className="mt-2 text-sm text-slate-400">
        {COPY.task.cleanupDescription}
      </p>
      <div className="mt-4 divide-y divide-slate-800">
        {items.map((item) => (
          <article key={item.id} className="min-w-0 space-y-3 py-4">
            <div className="flex flex-col justify-between gap-3 sm:flex-row">
              <div className="min-w-0">
                <h3 className="text-sm font-medium">{item.resource}</h3>
                <p className="mt-1 text-sm text-slate-300">
                  <RichText
                    text={applySettingsToCommand(item.description, settings)}
                    enableGlossary={false}
                  />
                </p>
              </div>
              <button
                type="button"
                aria-pressed={Boolean(checked[item.id])}
                onClick={() => onToggle(item.id)}
                className={`button-secondary self-start whitespace-nowrap ${checked[item.id] ? "text-emerald-300" : ""}`}
              >
                {checked[item.id]
                  ? COPY.task.cleanedItem
                  : COPY.task.markCleaned}
              </button>
            </div>
            <CliCommandBlock
              command={item.cliCommand}
              powerShellCommand={item.cliCommandPowerShell}
              forceDestructive
              label={COPY.task.cleanupCommand}
            />
            <p className="text-sm text-slate-300">
              <strong className="font-medium text-slate-200">
                {COPY.task.consoleVerify} ({item.consolePath.join(" → ")}):{" "}
              </strong>
              <RichText
                text={applySettingsToCommand(item.consoleVerify, settings)}
                enableGlossary={false}
              />
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
