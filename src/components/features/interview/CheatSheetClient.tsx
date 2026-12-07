"use client";
import Link from "next/link";
import type { Task } from "@/lib/task-schema";
import { useInterviewCatalog } from "@/hooks/useInterviewCatalog";
import { SearchInput } from "@/components/ui/SearchInput";
import { EmptyState } from "@/components/ui/EmptyState";
import { InterviewSummaryCard } from "./InterviewSummaryCard";
import { COPY } from "@/config/copy";

interface CheatSheetClientProps {
  tasks: Task[];
}

export function CheatSheetClient({ tasks }: CheatSheetClientProps) {
  const state = useInterviewCatalog(tasks);
  return (
    <div className="mx-auto max-w-5xl space-y-5">
      <header className="space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-2">
            <h1 className="page-title">{COPY.interview.title}</h1>
            <p className="text-sm leading-relaxed text-slate-400">
              {COPY.interview.description}
            </p>
          </div>
          <button
            type="button"
            aria-pressed={state.memoryMode}
            onClick={state.toggleMemoryMode}
            className="button-primary"
          >
            {state.memoryMode ? COPY.interview.exit : COPY.interview.start}
          </button>
        </div>
        <SearchInput
          value={state.search}
          onChange={state.setSearch}
          label={COPY.interview.search}
        />
      </header>
      {state.filtered.length === 0 ? (
        <EmptyState />
      ) : (
        state.filtered.map((task) => (
          <div key={task.id}>
            <InterviewSummaryCard
              task={task}
              defaultHidden={state.memoryMode}
              compact
            />
            <Link
              href={`/tasks/${task.id}/`}
              className="inline-flex min-h-11 items-center text-xs text-slate-400 underline underline-offset-4 hover:text-slate-100 sm:min-h-8"
            >
              {COPY.interview.open}
            </Link>
          </div>
        ))
      )}
    </div>
  );
}
