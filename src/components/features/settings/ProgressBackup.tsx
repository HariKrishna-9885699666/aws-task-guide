import { useRef } from "react";
import type { useProgressBackup } from "@/hooks/useProgressBackup";
import { COPY } from "@/config/copy";

interface ProgressBackupProps {
  backup: ReturnType<typeof useProgressBackup>;
  onReset: () => void;
}

export function ProgressBackup({ backup, onReset }: ProgressBackupProps) {
  const fileInput = useRef<HTMLInputElement>(null);
  return (
    <section className="section space-y-3" aria-busy={backup.importing}>
      <h2 className="text-base font-medium">{COPY.settings.backup}</h2>
      <p className="text-sm text-slate-400">{COPY.settings.backupHelp}</p>
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={backup.exportProgress}
          className="button-secondary"
        >
          {COPY.settings.export}
        </button>
        <button
          type="button"
          disabled={backup.importing}
          onClick={() => fileInput.current?.click()}
          className="button-secondary"
        >
          {backup.importing ? COPY.settings.importing : COPY.settings.import}
        </button>
        <input
          ref={fileInput}
          type="file"
          accept="application/json,.json"
          aria-label={COPY.settings.import}
          className="hidden"
          onChange={(event) => {
            const file = event.currentTarget.files?.[0];
            event.currentTarget.value = "";
            if (file) void backup.importFile(file);
          }}
        />
        <button
          type="button"
          disabled={backup.importing}
          onClick={onReset}
          className="button-secondary text-rose-300"
        >
          {COPY.settings.reset}
        </button>
      </div>
      <div
        role={backup.status?.type === "error" ? "alert" : "status"}
        aria-live="polite"
        className="text-sm"
      >
        {backup.importing
          ? COPY.settings.importing
          : backup.status && (
              <p
                className={
                  backup.status.type === "error"
                    ? "text-rose-300"
                    : "text-emerald-300"
                }
              >
                {backup.status.text}
              </p>
            )}
      </div>
    </section>
  );
}
