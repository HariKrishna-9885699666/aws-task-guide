"use client";
import { useRef, useState } from "react";
import type { ProgressState } from "@/lib/storage";
import type { ImportResult } from "./useAppState";
import { COPY } from "@/config/copy";
import { BACKUP_FILENAME_PREFIX } from "@/config/settings";

export interface BackupStatus {
  type: "ok" | "error";
  text: string;
}

export function useProgressBackup(
  progress: ProgressState,
  importProgressJson: (text: string) => ImportResult,
) {
  const [status, setStatus] = useState<BackupStatus | null>(null);
  const [importing, setImporting] = useState(false);
  const busy = useRef(false);
  const exportProgress = () => {
    let url: string | undefined;
    try {
      url = URL.createObjectURL(
        new Blob([JSON.stringify(progress, null, 2)], {
          type: "application/json",
        }),
      );
      const anchor = document.createElement("a");
      anchor.href = url;
      anchor.download = `${BACKUP_FILENAME_PREFIX}-${new Date().toISOString().slice(0, 10)}.json`;
      document.body.append(anchor);
      anchor.click();
      anchor.remove();
      setStatus({ type: "ok", text: COPY.settings.exported });
    } catch {
      setStatus({ type: "error", text: COPY.settings.exportError });
    } finally {
      if (url) URL.revokeObjectURL(url);
    }
  };
  const importFile = async (file: File) => {
    if (busy.current) return;
    busy.current = true;
    setImporting(true);
    setStatus(null);
    try {
      const result = importProgressJson(await file.text());
      setStatus(
        result.ok
          ? { type: "ok", text: COPY.settings.imported }
          : { type: "error", text: result.error },
      );
    } catch {
      setStatus({ type: "error", text: COPY.settings.importError });
    } finally {
      busy.current = false;
      setImporting(false);
    }
  };
  return { status, setStatus, importing, exportProgress, importFile };
}
