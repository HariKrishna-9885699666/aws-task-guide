"use client";
import { useMemo, useState } from "react";
import {
  CATEGORIES,
  type Category,
  type CostLabel,
  type Difficulty,
  type Task,
} from "@/lib/task-schema";
import type { ProgressState } from "@/lib/storage";

export type FilterValue<T extends string> = T | "All";

export function useTaskCatalog(tasks: Task[], progress: ProgressState) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<FilterValue<Category>>("All");
  const [difficulty, setDifficulty] = useState<FilterValue<Difficulty>>("All");
  const [cost, setCost] = useState<FilterValue<CostLabel>>("All");
  const filteredTasks = useMemo(() => {
    const query = search.trim().toLowerCase();
    return tasks.filter(
      (task) =>
        (category === "All" || category === task.category) &&
        (difficulty === "All" || difficulty === task.difficulty) &&
        (cost === "All" || cost === task.costLabel) &&
        [task.title, task.goal, task.category, ...task.services].some((text) =>
          text.toLowerCase().includes(query),
        ),
    );
  }, [tasks, search, category, difficulty, cost]);
  const groups = useMemo(
    () =>
      CATEGORIES.map((name) => ({
        category: name,
        tasks: filteredTasks.filter((task) => task.category === name),
      })).filter((group) => group.tasks.length),
    [filteredTasks],
  );
  const categories = useMemo(
    () =>
      CATEGORIES.filter((name) => tasks.some((task) => task.category === name)),
    [tasks],
  );
  const stats = useMemo(() => {
    const totalSteps = tasks.reduce(
      (total, task) => total + task.steps.length,
      0,
    );
    const doneSteps = tasks.reduce(
      (total, task) =>
        total +
        task.steps.filter(
          (step) => progress.tasks[task.id]?.steps[step.id]?.status === "done",
        ).length,
      0,
    );
    const cleanedTasks = tasks.filter(
      (task) => progress.tasks[task.id]?.cleanedUpAt,
    ).length;
    return {
      totalSteps,
      doneSteps,
      cleanedTasks,
      percent: totalSteps ? (doneSteps / totalSteps) * 100 : 0,
    };
  }, [tasks, progress.tasks]);
  const resume = useMemo(() => {
    const task = tasks.find((item) => item.id === progress.lastVisited?.taskId);
    if (!task) return null;
    const step = task.steps.find(
      (item) => item.id === progress.lastVisited?.stepId,
    );
    return {
      task,
      href: step ? `/tasks/${task.id}/steps/${step.id}/` : `/tasks/${task.id}/`,
    };
  }, [tasks, progress.lastVisited]);
  const clearFilters = () => {
    setSearch("");
    setCategory("All");
    setDifficulty("All");
    setCost("All");
  };
  return {
    search,
    setSearch,
    category,
    setCategory,
    difficulty,
    setDifficulty,
    cost,
    setCost,
    filteredTasks,
    groups,
    categories,
    stats,
    resume,
    clearFilters,
  };
}
