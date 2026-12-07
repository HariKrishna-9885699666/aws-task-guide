"use client";
import { useEffect, useRef } from "react";
import Link from "next/link";
import type { Task } from "@/lib/task-schema";
import type { TaskProgress } from "@/lib/storage";
import { COPY } from "@/config/copy";

interface StepNavigationProps {
  task: Task;
  stepId: string;
  progress: TaskProgress;
}

export function StepNavigation({
  task,
  stepId,
  progress,
}: StepNavigationProps) {
  const navRef = useRef<HTMLElement>(null);
  const activeRef = useRef<HTMLAnchorElement>(null);
  useEffect(() => {
    const revealActiveStep = () => {
      const nav = navRef.current;
      const active = activeRef.current;
      if (!nav || !active || nav.scrollWidth <= nav.clientWidth) return;
      const navBounds = nav.getBoundingClientRect();
      const activeBounds = active.getBoundingClientRect();
      if (
        activeBounds.left < navBounds.left ||
        activeBounds.right > navBounds.right
      ) {
        nav.scrollBy({
          left: activeBounds.left - navBounds.left,
          behavior: "auto",
        });
      }
    };
    revealActiveStep();
    window.addEventListener("resize", revealActiveStep);
    return () => window.removeEventListener("resize", revealActiveStep);
  }, [stepId]);
  return (
    <nav
      ref={navRef}
      aria-label={COPY.step.steps}
      className="min-w-0 overflow-x-auto lg:self-start"
    >
      <ol className="flex gap-1 lg:flex-col lg:gap-2">
        {task.steps.map((step, index) => (
          <li key={step.id} className="shrink-0">
            <Link
              ref={step.id === stepId ? activeRef : undefined}
              href={`/tasks/${task.id}/steps/${step.id}/`}
              aria-current={step.id === stepId ? "step" : undefined}
              className={`block max-w-56 rounded-md border-l-2 px-3 py-3 text-sm lg:max-w-none ${
                step.id === stepId
                  ? "border-sky-400 bg-slate-900 text-slate-100"
                  : "border-transparent text-slate-400 hover:bg-slate-900 hover:text-slate-100"
              }`}
            >
              {index + 1}. {step.title}
              {progress.steps[step.id]?.status === "done"
                ? ` (${COPY.task.done})`
                : ""}
            </Link>
          </li>
        ))}
        <li className="shrink-0">
          <Link
            href={`/tasks/${task.id}/#cleanup`}
            className="block rounded-md px-3 py-3 text-sm text-slate-400 hover:bg-slate-900 hover:text-slate-100"
          >
            {COPY.step.cleanup}
          </Link>
        </li>
      </ol>
    </nav>
  );
}
