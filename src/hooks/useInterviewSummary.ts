"use client";
import { useEffect, useState } from "react";
import type { Task } from "@/lib/task-schema";
import { COPY } from "@/config/copy";
import { useClipboard } from "./useClipboard";

export function useInterviewSummary(task: Task, defaultHidden: boolean) {
  const [memoryMode, setMemoryMode] = useState(defaultHidden);
  const [revealed, setRevealed] = useState<Record<number, boolean>>({});
  const [pointsRevealed, setPointsRevealed] = useState(false);
  const clipboard = useClipboard();
  useEffect(() => {
    setMemoryMode(defaultHidden);
    setRevealed({});
    setPointsRevealed(false);
  }, [defaultHidden, task.id]);
  const toggleMemory = () => {
    setMemoryMode((value) => !value);
    setRevealed({});
    setPointsRevealed(false);
  };
  const toggleStep = (index: number) =>
    setRevealed((prev) => ({ ...prev, [index]: !prev[index] }));
  const copySummary = () => {
    const summary = task.interviewSummary;
    if (!summary) return;
    void clipboard.copy(
      [
        task.title,
        `${COPY.interview.copyPitch}: ${summary.oneLiner}`,
        `${COPY.interview.copySteps}:`,
        ...summary.flowSteps.map((step, index) => `${index + 1}. ${step}`),
        `${COPY.interview.copyPoints}:`,
        ...summary.keyTalkingPoints.map((point) => `- ${point}`),
      ].join("\n"),
    );
  };
  return {
    memoryMode,
    revealed,
    pointsRevealed,
    toggleMemory,
    toggleStep,
    togglePoints: () => setPointsRevealed((value) => !value),
    copySummary,
    ...clipboard,
  };
}
