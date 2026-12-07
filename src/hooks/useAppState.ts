"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  createEmptyProgress,
  createEmptyTaskProgress,
  DEFAULT_SETTINGS,
  parseSettings,
  PROGRESS_STORAGE_KEY,
  SETTINGS_STORAGE_KEY,
  ProgressSchema,
  type ProgressState,
  type TaskProgress,
  type UserSettings,
} from "@/lib/storage";
import { COPY } from "@/config/copy";

export type ImportResult = { ok: true } | { ok: false; error: string };

export function useAppState() {
  const [hydrated, setHydrated] = useState(false);
  const [progress, setProgress] = useState(createEmptyProgress);
  const [settings, setSettings] = useState<UserSettings>(DEFAULT_SETTINGS);
  const [storageErrors, setStorageErrors] = useState<Record<string, string>>(
    {},
  );
  const progressRef = useRef(progress);
  const settingsRef = useRef(settings);
  const ready = useRef(false);
  const progressReadFailed = useRef(false);

  useEffect(() => {
    try {
      const rawProgress = localStorage.getItem(PROGRESS_STORAGE_KEY);
      if (rawProgress) {
        progressRef.current = ProgressSchema.parse(JSON.parse(rawProgress));
        setProgress(progressRef.current);
      }
    } catch {
      progressReadFailed.current = true;
      setStorageErrors((prev) => ({
        ...prev,
        [PROGRESS_STORAGE_KEY]: COPY.storage.readError,
      }));
    }
    try {
      const rawSettings = localStorage.getItem(SETTINGS_STORAGE_KEY);
      if (rawSettings) {
        const input: unknown = JSON.parse(rawSettings);
        if (!input || typeof input !== "object" || Array.isArray(input)) {
          throw new Error(COPY.storage.readError);
        }
        settingsRef.current = parseSettings(rawSettings);
        setSettings(settingsRef.current);
      }
    } catch {
      setStorageErrors((prev) => ({
        ...prev,
        [SETTINGS_STORAGE_KEY]: COPY.storage.readError,
      }));
    }
    ready.current = true;
    setHydrated(true);
  }, []);

  const persist = useCallback(
    (key: string, value: ProgressState | UserSettings): boolean => {
      try {
        localStorage.setItem(key, JSON.stringify(value));
        setStorageErrors((prev) => {
          if (!prev[key]) return prev;
          const next = { ...prev };
          delete next[key];
          return next;
        });
        return true;
      } catch {
        setStorageErrors((prev) => ({
          ...prev,
          [key]: COPY.storage.writeError,
        }));
        return false;
      }
    },
    [],
  );

  // Refs serialize same-event updates without side effects inside React state updaters.
  const commitProgress = useCallback(
    (next: ProgressState) => {
      if (!ready.current) return false;
      progressReadFailed.current = false;
      progressRef.current = next;
      setProgress(next);
      return persist(PROGRESS_STORAGE_KEY, next);
    },
    [persist],
  );

  const updateTask = useCallback(
    (taskId: string, update: (task: TaskProgress) => TaskProgress) => {
      const prev = progressRef.current;
      const task = prev.tasks[taskId] ?? createEmptyTaskProgress();
      commitProgress({
        ...prev,
        tasks: { ...prev.tasks, [taskId]: update(task) },
      });
    },
    [commitProgress],
  );

  const setStepDone = useCallback(
    (taskId: string, stepId: string, done: boolean) => {
      updateTask(taskId, (task) => ({
        ...task,
        steps: {
          ...task.steps,
          [stepId]: done
            ? { status: "done", completedAt: new Date().toISOString() }
            : { status: "not_started" },
        },
      }));
    },
    [updateTask],
  );

  const toggleStepDone = useCallback(
    (taskId: string, stepId: string) => {
      const done =
        progressRef.current.tasks[taskId]?.steps[stepId]?.status !== "done";
      setStepDone(taskId, stepId, done);
      return done;
    },
    [setStepDone],
  );

  const togglePrerequisite = useCallback(
    (taskId: string, id: string) => {
      updateTask(taskId, (task) => ({
        ...task,
        prerequisites: { ...task.prerequisites, [id]: !task.prerequisites[id] },
      }));
    },
    [updateTask],
  );

  const toggleCleanupItem = useCallback(
    (taskId: string, id: string, itemIds: readonly string[]) => {
      updateTask(taskId, (task) => {
        const cleanup = { ...task.cleanup, [id]: !task.cleanup[id] };
        const complete =
          itemIds.length > 0 && itemIds.every((itemId) => cleanup[itemId]);
        return {
          ...task,
          cleanup,
          cleanedUpAt: complete
            ? (task.cleanedUpAt ?? new Date().toISOString())
            : undefined,
        };
      });
    },
    [updateTask],
  );

  const markVisited = useCallback(
    (taskId: string, stepId?: string) => {
      if (progressReadFailed.current) return;
      const prev = progressRef.current;
      if (
        prev.lastVisited?.taskId === taskId &&
        prev.lastVisited.stepId === stepId
      )
        return;
      commitProgress({
        ...prev,
        lastVisited: { taskId, stepId, visitedAt: new Date().toISOString() },
      });
    },
    [commitProgress],
  );

  const resetTaskProgress = useCallback(
    (taskId: string) => {
      const prev = progressRef.current;
      const tasks = { ...prev.tasks };
      delete tasks[taskId];
      commitProgress({
        ...prev,
        tasks,
        lastVisited:
          prev.lastVisited?.taskId === taskId ? undefined : prev.lastVisited,
      });
    },
    [commitProgress],
  );

  const resetAllProgress = useCallback(() => {
    commitProgress(createEmptyProgress());
  }, [commitProgress]);

  const updateSettings = useCallback(
    (patch: Partial<UserSettings>) => {
      if (!ready.current) return;
      const next = parseSettings(
        JSON.stringify({ ...settingsRef.current, ...patch }),
      );
      settingsRef.current = next;
      setSettings(next);
      persist(SETTINGS_STORAGE_KEY, next);
    },
    [persist],
  );

  const importProgressJson = useCallback(
    (text: string): ImportResult => {
      let next: ProgressState;
      try {
        next = ProgressSchema.parse(JSON.parse(text));
      } catch {
        return { ok: false, error: COPY.storage.invalidBackup };
      }
      return commitProgress(next)
        ? { ok: true }
        : { ok: false, error: COPY.storage.writeError };
    },
    [commitProgress],
  );

  return {
    hydrated,
    progress,
    settings,
    storageError: [...new Set(Object.values(storageErrors))].join(" ") || null,
    setStepDone,
    toggleStepDone,
    togglePrerequisite,
    toggleCleanupItem,
    markVisited,
    resetTaskProgress,
    resetAllProgress,
    updateSettings,
    importProgressJson,
  };
}
