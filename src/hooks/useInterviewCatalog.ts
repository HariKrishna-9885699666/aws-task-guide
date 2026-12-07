"use client";
import { useMemo, useState } from "react";
import type { Task } from "@/lib/task-schema";

export function useInterviewCatalog(tasks: Task[]) {
  const [search, setSearch] = useState("");
  const [memoryMode, setMemoryMode] = useState(false);
  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase();
    return tasks.filter(
      (task) =>
        task.interviewSummary &&
        [
          task.title,
          task.category,
          ...task.services,
          task.interviewSummary.oneLiner,
        ].some((value) => value.toLowerCase().includes(query)),
    );
  }, [tasks, search]);
  return {
    search,
    setSearch,
    memoryMode,
    toggleMemoryMode: () => setMemoryMode((value) => !value),
    filtered,
  };
}
