import { memo } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Task } from "@/lib/task-schema";
import type { TaskProgress } from "@/lib/storage";
import { CostBadge, DifficultyBadge } from "@/components/ui/Badges";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { COPY } from "@/config/copy";

interface TaskCardProps {
  task: Task;
  progress?: TaskProgress;
}

export const TaskCard = memo(function TaskCard({
  task,
  progress,
}: TaskCardProps) {
  const done = task.steps.filter(
    (step) => progress?.steps[step.id]?.status === "done",
  ).length;
  const percent = task.steps.length ? (done / task.steps.length) * 100 : 0;
  return (
    <Link
      href={`/tasks/${task.id}/`}
      className="group grid gap-3 rounded-sm px-2 py-4 transition-colors hover:bg-slate-900 sm:grid-cols-12 sm:items-center sm:gap-5"
    >
      <div className="flex min-w-0 items-start gap-3 sm:col-span-7">
        <span className="mt-0.5 w-5 shrink-0 font-mono text-xs text-slate-400">
          {task.order}
        </span>
        <div className="min-w-0">
          <h3 className="text-sm font-medium text-slate-100 group-hover:text-sky-200">
            {task.title}
          </h3>
          <p className="mt-1 text-sm leading-relaxed text-slate-400">
            {task.goal}
          </p>
          <ul
            className="mt-2 flex flex-wrap gap-x-3 gap-y-1"
            aria-label={task.category}
          >
            {task.services.map((service) => (
              <li key={service} className="text-xs text-slate-400">
                {service}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="flex flex-wrap gap-x-3 gap-y-1 text-xs text-slate-400 sm:col-span-3 sm:flex-col">
        <DifficultyBadge difficulty={task.difficulty} />
        <CostBadge costLabel={task.costLabel} />
        <span>
          {task.estimatedMinutes} {COPY.catalog.minutes}
        </span>
        {progress?.cleanedUpAt && (
          <span className="text-xs text-emerald-300">
            {COPY.catalog.cleaned}
          </span>
        )}
      </div>
      <div className="space-y-2 sm:col-span-2">
        <div className="text-xs text-slate-400">
          <span>
            {done} {COPY.catalog.of} {task.steps.length} {COPY.catalog.steps}
          </span>
        </div>
        <ProgressBar value={percent} label={task.title} />
        <div className="flex items-center justify-between text-xs text-slate-300">
          <span>
            {done === 0
              ? COPY.catalog.start
              : done === task.steps.length
                ? COPY.catalog.review
                : COPY.catalog.continue}
          </span>
          <ArrowRight className="h-4 w-4 text-slate-400" aria-hidden="true" />
        </div>
      </div>
    </Link>
  );
});
