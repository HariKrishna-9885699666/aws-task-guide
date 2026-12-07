import Link from "next/link";
import type { Task } from "@/lib/task-schema";
import type { StepProgress } from "@/lib/storage";
import { COPY } from "@/config/copy";
import { RichText } from "@/components/ui/RichText";

interface TaskStepListProps {
  task: Task;
  steps: Record<string, StepProgress>;
}

export function TaskStepList({ task, steps }: TaskStepListProps) {
  return (
    <section className="section space-y-3">
      <h2 className="text-base font-medium">
        {COPY.task.steps} ({task.steps.length})
      </h2>
      <ol className="divide-y divide-slate-800">
        {task.steps.map((step, index) => (
          <li key={step.id}>
            <Link
              href={`/tasks/${task.id}/steps/${step.id}/`}
              className="group flex items-start gap-3 rounded-sm py-4 hover:bg-slate-900"
            >
              <span className="w-6 shrink-0 pt-0.5 font-mono text-xs text-slate-400">
                {index + 1}
              </span>
              <div className="min-w-0 flex-1">
                <h3 className="text-sm font-medium group-hover:text-sky-200">
                  {step.title}
                </h3>
                <p className="mt-1 line-clamp-2 text-sm leading-relaxed text-slate-400">
                  <RichText text={step.whatThisDoes} enableGlossary={false} />
                </p>
                {step.costNote && (
                  <span className="mt-2 inline-block text-xs text-amber-200">
                    {COPY.task.cost}
                  </span>
                )}
              </div>
              <span
                className={`shrink-0 pt-0.5 text-xs ${steps[step.id]?.status === "done" ? "text-emerald-300" : "text-slate-400"}`}
              >
                {steps[step.id]?.status === "done"
                  ? COPY.task.done
                  : COPY.task.open}
              </span>
            </Link>
          </li>
        ))}
      </ol>
    </section>
  );
}
