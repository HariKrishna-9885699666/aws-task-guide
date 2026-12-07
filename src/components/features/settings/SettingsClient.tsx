"use client";
import { useState } from "react";
import { useProgress, useSettings } from "@/components/layout/AppProvider";
import { useProgressBackup } from "@/hooks/useProgressBackup";
import { ConfirmModal } from "@/components/ui/ConfirmModal";
import { SettingsForm } from "./SettingsForm";
import { ProgressBackup } from "./ProgressBackup";
import { COPY } from "@/config/copy";

export function SettingsClient() {
  const { settings, updateSettings } = useSettings();
  const { progress, importProgressJson, resetAllProgress } = useProgress();
  const backup = useProgressBackup(progress, importProgressJson);
  const [resetOpen, setResetOpen] = useState(false);
  return (
    <div className="mx-auto max-w-4xl space-y-5">
      <header className="space-y-2">
        <h1 className="page-title">{COPY.settings.title}</h1>
        <p className="text-sm leading-relaxed text-slate-400">
          {COPY.settings.description}
        </p>
      </header>
      <p className="border-l-2 border-slate-600 pl-3 text-xs leading-relaxed text-slate-400">
        <strong>{COPY.settings.securityTitle} </strong>
        {COPY.settings.securityDescription}
      </p>
      <SettingsForm settings={settings} onChange={updateSettings} />
      <ProgressBackup backup={backup} onReset={() => setResetOpen(true)} />
      <ConfirmModal
        open={resetOpen}
        title={COPY.catalog.resetTitle}
        description={COPY.catalog.resetDescription}
        confirmLabel={COPY.catalog.resetConfirm}
        onConfirm={() => {
          resetAllProgress();
          backup.setStatus({ type: "ok", text: COPY.settings.resetDone });
        }}
        onClose={() => setResetOpen(false)}
      />
    </div>
  );
}
