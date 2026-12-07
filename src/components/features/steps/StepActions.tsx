import Link from "next/link";
import { COPY } from "@/config/copy";

interface StepActionsProps {
  taskId: string;
  previous?: string;
  next?: string;
  done: boolean;
  onToggleDone: () => void;
}

export function StepActions({
  taskId,
  previous,
  next,
  done,
  onToggleDone,
}: StepActionsProps) {
  return (
    <section className="section flex flex-wrap items-center justify-between gap-3">
      <Link href={previous ?? `/tasks/${taskId}/`} className="button-secondary">
        {previous ? COPY.step.previous : COPY.step.overview}
      </Link>
      <button
        type="button"
        aria-pressed={done}
        onClick={onToggleDone}
        className={
          done ? "button-secondary text-emerald-300" : "button-primary"
        }
      >
        {done ? COPY.step.marked : COPY.step.done}
      </button>
      <Link
        href={next ?? `/tasks/${taskId}/#cleanup`}
        className="button-secondary"
      >
        {next ? COPY.step.next : COPY.step.cleanup}
      </Link>
    </section>
  );
}
