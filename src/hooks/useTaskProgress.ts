"use client";
import { useEffect, useMemo } from "react";
import { useProgress } from "@/components/layout/AppProvider";
import { createEmptyTaskProgress } from "@/lib/storage";
import type { Task } from "@/lib/task-schema";

export function useTaskProgress(task: Task, stepId?: string) {
  const { hydrated, progress, markVisited, ...actions } = useProgress();
  useEffect(() => {
    if (hydrated) markVisited(task.id, stepId);
  }, [hydrated, markVisited, task.id, stepId]);
  const taskProgress = useMemo(
    () => progress.tasks[task.id] ?? createEmptyTaskProgress(),
    [progress.tasks, task.id],
  );
  const doneCount = task.steps.filter(
    (step) => taskProgress.steps[step.id]?.status === "done",
  ).length;
  const cleanupCount = task.cleanup.filter(
    (item) => taskProgress.cleanup[item.id],
  ).length;
  return {
    taskProgress,
    doneCount,
    cleanupCount,
    cleaned: Boolean(taskProgress.cleanedUpAt),
    percent: task.steps.length ? (doneCount / task.steps.length) * 100 : 0,
    nextStep:
      task.steps.find(
        (step) => taskProgress.steps[step.id]?.status !== "done",
      ) ?? task.steps[0],
    ...actions,
  };
}
