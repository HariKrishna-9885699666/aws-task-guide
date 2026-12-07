"use client";

import { createContext, useContext, useMemo, type ReactNode } from "react";
import { useAppState } from "@/hooks/useAppState";
import { LoadingState } from "@/components/ui/LoadingState";
import { ErrorBoundary } from "@/components/ui/ErrorBoundary";

type AppState = ReturnType<typeof useAppState>;
type ProgressContextValue = Omit<
  AppState,
  "settings" | "updateSettings" | "storageError"
>;
type SettingsContextValue = Pick<
  AppState,
  "settings" | "updateSettings" | "hydrated"
>;

const ProgressContext = createContext<ProgressContextValue | null>(null);
const SettingsContext = createContext<SettingsContextValue | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const state = useAppState();
  const {
    hydrated,
    progress,
    setStepDone,
    toggleStepDone,
    togglePrerequisite,
    toggleCleanupItem,
    markVisited,
    resetTaskProgress,
    resetAllProgress,
    importProgressJson,
  } = state;
  const progressValue = useMemo<ProgressContextValue>(
    () => ({
      hydrated,
      progress,
      setStepDone,
      toggleStepDone,
      togglePrerequisite,
      toggleCleanupItem,
      markVisited,
      resetTaskProgress,
      resetAllProgress,
      importProgressJson,
    }),
    [
      hydrated,
      progress,
      setStepDone,
      toggleStepDone,
      togglePrerequisite,
      toggleCleanupItem,
      markVisited,
      resetTaskProgress,
      resetAllProgress,
      importProgressJson,
    ],
  );
  const settingsValue = useMemo<SettingsContextValue>(
    () => ({
      hydrated,
      settings: state.settings,
      updateSettings: state.updateSettings,
    }),
    [hydrated, state.settings, state.updateSettings],
  );

  return (
    <SettingsContext.Provider value={settingsValue}>
      <ProgressContext.Provider value={progressValue}>
        {state.storageError && (
          <div
            role="alert"
            className="border-b border-amber-700 bg-amber-950 px-4 py-3 text-sm text-amber-100"
          >
            {state.storageError}
          </div>
        )}
        {!hydrated && <LoadingState />}
        <ErrorBoundary>
          <div aria-busy={!hydrated} inert={!hydrated}>
            {children}
          </div>
        </ErrorBoundary>
      </ProgressContext.Provider>
    </SettingsContext.Provider>
  );
}

export function useProgress(): ProgressContextValue {
  const value = useContext(ProgressContext);
  if (!value) throw new Error("useProgress must be used inside AppProvider");
  return value;
}

export function useSettings(): SettingsContextValue {
  const value = useContext(SettingsContext);
  if (!value) throw new Error("useSettings must be used inside AppProvider");
  return value;
}
