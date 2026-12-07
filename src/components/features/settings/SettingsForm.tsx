import { useId } from "react";
import { TextField } from "@/components/ui/TextField";
import { COMMON_AWS_REGIONS, SHELL_MODES, VIEW_MODES } from "@/config/settings";
import { COPY } from "@/config/copy";
import { applySettingsToCommand, type UserSettings } from "@/lib/storage";

interface SettingsFormProps {
  settings: UserSettings;
  onChange: (patch: Partial<UserSettings>) => void;
}

export function SettingsForm({ settings, onChange }: SettingsFormProps) {
  const regionId = useId();
  return (
    <div className="space-y-5">
      <section className="section space-y-4">
        <h2 className="text-base font-medium">{COPY.settings.defaults}</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-1.5">
            <label htmlFor={regionId} className="block text-sm font-medium">
              {COPY.settings.region}
            </label>
            <select
              id={regionId}
              value={
                COMMON_AWS_REGIONS.some(
                  (region) => region.value === settings.region,
                )
                  ? settings.region
                  : ""
              }
              onChange={(event) => {
                if (event.target.value)
                  onChange({ region: event.target.value });
              }}
              className="field"
            >
              <option value="" disabled>
                {COPY.settings.customOption}
              </option>
              {COMMON_AWS_REGIONS.map((region) => (
                <option key={region.value} value={region.value}>
                  {region.label}
                </option>
              ))}
            </select>
          </div>
          <TextField
            type="text"
            label={COPY.settings.customRegion}
            description={COPY.settings.regionHelp}
            value={settings.region}
            onChange={(event) => onChange({ region: event.target.value })}
            placeholder={COPY.settings.regionPlaceholder}
          />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <TextField
            type="text"
            label={COPY.settings.prefix}
            description={COPY.settings.prefixHelp}
            value={settings.prefix}
            onChange={(event) => onChange({ prefix: event.target.value })}
            placeholder={COPY.settings.prefixPlaceholder}
          />
          <TextField
            type="text"
            inputMode="numeric"
            maxLength={12}
            label={COPY.settings.account}
            description={COPY.settings.accountHelp}
            value={settings.accountId}
            onChange={(event) => onChange({ accountId: event.target.value })}
            placeholder={COPY.settings.accountPlaceholder}
          />
        </div>
        <div className="rounded-md border border-slate-800 bg-slate-900 p-3">
          <h3 className="text-xs font-medium text-slate-400">
            {COPY.settings.preview}
          </h3>
          <pre
            tabIndex={0}
            className="mt-2 overflow-x-auto text-xs leading-relaxed whitespace-pre-wrap break-words"
          >
            <code>
              {applySettingsToCommand(COPY.settings.previewCommand, settings)}
            </code>
          </pre>
        </div>
      </section>
      <section className="section space-y-4">
        <h2 className="text-base font-medium">{COPY.settings.preferences}</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <fieldset>
            <legend className="mb-2 text-sm font-medium">
              {COPY.settings.view}
            </legend>
            <div className="segmented-control">
              {VIEW_MODES.map((view) => (
                <button
                  key={view}
                  type="button"
                  aria-pressed={settings.preferredView === view}
                  onClick={() => onChange({ preferredView: view })}
                  className="segmented-option"
                >
                  {COPY.settings[view]}
                </button>
              ))}
            </div>
          </fieldset>
          <fieldset>
            <legend className="mb-2 text-sm font-medium">
              {COPY.settings.shell}
            </legend>
            <div className="segmented-control">
              {SHELL_MODES.map((shell) => (
                <button
                  key={shell}
                  type="button"
                  aria-pressed={settings.shell === shell}
                  onClick={() => onChange({ shell })}
                  className="segmented-option"
                >
                  {COPY.settings[shell]}
                </button>
              ))}
            </div>
          </fieldset>
        </div>
        <label className="flex min-h-11 cursor-pointer items-start gap-3 py-2">
          <input
            type="checkbox"
            checked={settings.showHintsByDefault}
            onChange={(event) =>
              onChange({ showHintsByDefault: event.target.checked })
            }
            className="mt-1 h-4 w-4 accent-sky-400"
          />
          <span>
            <span className="block text-sm font-medium">
              {COPY.settings.hints}
            </span>
            <span className="text-xs text-slate-400">
              {COPY.settings.hintsHelp}
            </span>
          </span>
        </label>
      </section>
    </div>
  );
}
