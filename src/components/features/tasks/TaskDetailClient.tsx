"use client";
import { useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import type { Task } from "@/lib/task-schema";
import { useSettings } from "@/components/layout/AppProvider";
import { useTaskProgress } from "@/hooks/useTaskProgress";
import { CostBadge, DifficultyBadge } from "@/components/ui/Badges";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { ConfirmModal } from "@/components/ui/ConfirmModal";
import { RichText } from "@/components/ui/RichText";
import { LoadingState } from "@/components/ui/LoadingState";
import { TaskInputs } from "./TaskInputs";
import { PrerequisiteChecklist } from "./PrerequisiteChecklist";
import { CleanupChecklist } from "./CleanupChecklist";
import { TaskStepList } from "./TaskStepList";
import { COPY } from "@/config/copy";

const InterviewSummaryCard = dynamic(
  () =>
    import("@/components/features/interview/InterviewSummaryCard").then(
      (module) => module.InterviewSummaryCard,
    ),
  { loading: () => <LoadingState /> },
);
interface TaskDetailClientProps {
  task: Task;
}

export function TaskDetailClient({ task }: TaskDetailClientProps) {
  const state = useTaskProgress(task);
  const { settings } = useSettings();
  const [resetOpen, setResetOpen] = useState(false);
  return (
    <div className="space-y-5">
      <div className="flex flex-wrap justify-between gap-3">
        <Link
          href="/"
          className="inline-flex min-h-11 items-center text-sm text-slate-400 hover:text-slate-100 sm:min-h-8"
        >
          {COPY.task.back}
        </Link>
        <button
          type="button"
          onClick={() => setResetOpen(true)}
          className="min-h-11 px-2 text-xs text-slate-400 underline underline-offset-4 hover:text-slate-100 sm:min-h-8"
        >
          {COPY.task.reset}
        </button>
      </div>
      <header className="space-y-4">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
          <span className="text-xs text-slate-400">{task.category}</span>
          <DifficultyBadge difficulty={task.difficulty} />
          <CostBadge costLabel={task.costLabel} />
          <span className="text-xs text-slate-400">
            {task.estimatedMinutes} {COPY.catalog.minutes} ·{" "}
            {COPY.task.verified} {task.lastVerified}
          </span>
        </div>
        <div className="flex flex-col justify-between gap-6 lg:flex-row">
          <div className="max-w-3xl space-y-3">
            <h1 className="page-title">{task.title}</h1>
            <p className="text-sm leading-relaxed text-slate-300">
              {task.goal}
            </p>
            <h2 className="text-sm font-medium">{COPY.task.build}</h2>
            <p className="text-sm leading-relaxed text-slate-300">
              <RichText text={task.whatYouWillBuild} />
            </p>
            {task.costNote && (
              <p className="border-l-2 border-amber-500 pl-3 text-sm leading-relaxed text-amber-200">
                <strong>{COPY.task.cost}: </strong>
                {task.costNote}
              </p>
            )}
          </div>
          <div className="flex shrink-0 flex-col items-start gap-3 lg:w-56">
            <p className="text-xs text-slate-400">
              {state.doneCount} {COPY.catalog.of} {task.steps.length}{" "}
              {COPY.catalog.steps}
            </p>
            <ProgressBar value={state.percent} label={task.title} />
            <p className="text-xs text-slate-400">
              {state.cleaned
                ? COPY.task.cleaned
                : `${COPY.task.cleanup}: ${state.cleanupCount}/${task.cleanup.length}`}
            </p>
            {state.nextStep && (
              <Link
                href={`/tasks/${task.id}/steps/${state.nextStep.id}/`}
                className="button-primary"
              >
                {state.doneCount === 0
                  ? COPY.task.start
                  : state.doneCount === task.steps.length
                    ? COPY.task.review
                    : COPY.task.continue}
              </Link>
            )}
          </div>
        </div>
      </header>
      <div className="grid gap-6 lg:grid-cols-3">
        <aside className="min-w-0 space-y-2 lg:order-last">
          <PrerequisiteChecklist
            items={task.prerequisites}
            checked={state.taskProgress.prerequisites}
            onToggle={(id) => state.togglePrerequisite(task.id, id)}
          />
          <TaskInputs inputs={task.inputs} settings={settings} />
        </aside>
        <div className="min-w-0 space-y-5 lg:col-span-2">
          <TaskStepList task={task} steps={state.taskProgress.steps} />
          <CleanupChecklist
            items={task.cleanup}
            checked={state.taskProgress.cleanup}
            settings={settings}
            cleaned={state.cleaned}
            onToggle={(id) =>
              state.toggleCleanupItem(
                task.id,
                id,
                task.cleanup.map((item) => item.id),
              )
            }
          />
          {task.interviewSummary && <InterviewSummaryCard task={task} />}
        </div>
      </div>
      <ConfirmModal
        open={resetOpen}
        title={`${COPY.task.reset}: ${task.title}?`}
        description={COPY.task.resetDescription}
        confirmLabel={COPY.task.resetConfirm}
        onConfirm={() => state.resetTaskProgress(task.id)}
        onClose={() => setResetOpen(false)}
      />
    </div>
  );
}
