"use client";
import { useState } from "react";
import Link from "next/link";
import type { Task } from "@/lib/task-schema";
import { useProgress } from "@/components/layout/AppProvider";
import { useTaskCatalog } from "@/hooks/useTaskCatalog";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { ConfirmModal } from "@/components/ui/ConfirmModal";
import { EmptyState } from "@/components/ui/EmptyState";
import { CatalogFilters } from "./CatalogFilters";
import { TaskCard } from "./TaskCard";
import { COPY } from "@/config/copy";
import { BILLING_ALARM_TASK_ID } from "@/config/tasks";

interface TaskCatalogClientProps {
  tasks: Task[];
}

export function TaskCatalogClient({ tasks }: TaskCatalogClientProps) {
  const { progress, resetAllProgress } = useProgress();
  const catalog = useTaskCatalog(tasks, progress);
  const [resetOpen, setResetOpen] = useState(false);
  const alarmTask = tasks.find((task) => task.id === BILLING_ALARM_TASK_ID);
  return (
    <div className="space-y-5">
      <header className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
        <div className="max-w-2xl space-y-2">
          <h1 className="page-title">{COPY.catalog.title}</h1>
          <p className="text-sm leading-relaxed text-slate-400">
            {COPY.catalog.description}
          </p>
        </div>
        <section
          aria-label={COPY.catalog.progress}
          className="min-w-56 space-y-2 text-xs"
        >
          <div className="flex items-center justify-between gap-4">
            <h2 className="font-medium text-slate-300">
              {COPY.catalog.progress}
            </h2>
            <button
              type="button"
              onClick={() => setResetOpen(true)}
              className="min-h-11 shrink-0 text-xs text-slate-400 underline underline-offset-4 hover:text-slate-100 sm:min-h-8"
            >
              {COPY.catalog.reset}
            </button>
          </div>
          <div className="flex flex-wrap gap-x-3 gap-y-1 sm:flex-col">
            <p className="text-slate-400">
              {catalog.stats.doneSteps} {COPY.catalog.of}{" "}
              {catalog.stats.totalSteps} {COPY.catalog.steps}
            </p>
            <p className="text-slate-400">
              {catalog.stats.cleanedTasks} {COPY.catalog.of} {tasks.length}{" "}
              {COPY.catalog.tasks}
            </p>
          </div>
          <ProgressBar
            value={catalog.stats.percent}
            label={COPY.catalog.progress}
          />
        </section>
      </header>
      {alarmTask && (
        <section className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-l-2 border-amber-500 bg-amber-950/20 px-3 py-2.5">
          <div className="min-w-0 flex-1">
            <h2 className="text-sm font-medium text-amber-200">
              {COPY.catalog.safetyTitle}
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-slate-400">
              {COPY.catalog.safetyDescription}
            </p>
          </div>
          <Link
            href={`/tasks/${alarmTask.id}/`}
            className="inline-flex min-h-11 shrink-0 items-center text-sm text-amber-200 underline underline-offset-4 sm:min-h-8"
          >
            {COPY.catalog.alarm}
          </Link>
        </section>
      )}
      {catalog.resume && (
        <section className="flex items-center justify-between gap-4 border-y border-slate-800 py-3">
          <div className="min-w-0">
            <h2 className="text-xs text-slate-400">{COPY.catalog.resume}</h2>
            <p
              className="mt-1 line-clamp-1 text-sm font-medium"
              title={catalog.resume.task.title}
            >
              {catalog.resume.task.title}
            </p>
          </div>
          <Link
            href={catalog.resume.href}
            className="button-secondary shrink-0"
          >
            {COPY.catalog.resumeAction}
          </Link>
        </section>
      )}
      <CatalogFilters catalog={catalog} />
      {catalog.groups.length === 0 ? (
        <EmptyState />
      ) : (
        catalog.groups.map((group) => (
          <section key={group.category} className="space-y-2">
            <h2 className="flex items-center gap-2 text-sm font-medium text-slate-300">
              {group.category}
              <span className="text-xs text-slate-400">
                ({group.tasks.length})
              </span>
            </h2>
            <ul className="divide-y divide-slate-800 border-y border-slate-800">
              {group.tasks.map((task) => (
                <li key={task.id}>
                  <TaskCard task={task} progress={progress.tasks[task.id]} />
                </li>
              ))}
            </ul>
          </section>
        ))
      )}
      <ConfirmModal
        open={resetOpen}
        title={COPY.catalog.resetTitle}
        description={COPY.catalog.resetDescription}
        confirmLabel={COPY.catalog.resetConfirm}
        onConfirm={resetAllProgress}
        onClose={() => setResetOpen(false)}
      />
    </div>
  );
}
