"use client";
import { memo, useId } from "react";
import type { Task } from "@/lib/task-schema";
import { useInterviewSummary } from "@/hooks/useInterviewSummary";
import { COPY } from "@/config/copy";
import { RichText } from "@/components/ui/RichText";

interface InterviewSummaryCardProps {
  task: Task;
  defaultHidden?: boolean;
  compact?: boolean;
}

export const InterviewSummaryCard = memo(function InterviewSummaryCard({
  task,
  defaultHidden = false,
  compact = false,
}: InterviewSummaryCardProps) {
  const state = useInterviewSummary(task, defaultHidden);
  const pointsId = useId();
  const summary = task.interviewSummary;
  if (!summary) return null;
  return (
    <section className="section space-y-4">
      <div className="flex flex-wrap justify-between gap-3">
        <div>
          <h2 className="text-base font-medium">
            {compact ? task.title : COPY.interview.summary}
          </h2>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            aria-pressed={state.memoryMode}
            onClick={state.toggleMemory}
            className="button-secondary"
          >
            {state.memoryMode ? COPY.interview.reveal : COPY.interview.test}
          </button>
          <button
            type="button"
            onClick={state.copySummary}
            className="button-secondary"
          >
            {state.copied ? COPY.feedback.copied : COPY.feedback.copy}
          </button>
        </div>
      </div>
      <p className="text-sm leading-relaxed text-slate-300">
        <strong className="font-medium text-slate-100">
          {COPY.interview.pitch}{" "}
        </strong>
        <RichText text={summary.oneLiner} enableGlossary={false} />
      </p>
      <div className="grid gap-5 lg:grid-cols-2 lg:gap-8">
        <div>
          <h3 className="text-xs font-medium text-slate-400">
            {COPY.interview.order} ({summary.flowSteps.length})
          </h3>
          {state.memoryMode && (
            <p className="mt-2 text-xs text-slate-400">{COPY.interview.peek}</p>
          )}
          <ol className="mt-2 space-y-1">
            {summary.flowSteps.map((step, index) => {
              const hidden = state.memoryMode && !state.revealed[index];
              return (
                <li
                  key={index}
                  className="flex items-start gap-3 py-2 text-sm leading-relaxed text-slate-300"
                >
                  <span className="w-4 shrink-0 font-mono text-xs leading-6 text-slate-400">
                    {index + 1}.
                  </span>
                  {state.memoryMode ? (
                    <button
                      type="button"
                      aria-expanded={!hidden}
                      onClick={() => state.toggleStep(index)}
                      className="min-h-11 flex-1 text-left text-slate-300 sm:min-h-0"
                    >
                      <span className="block text-xs text-slate-100 underline underline-offset-4">
                        {hidden
                          ? COPY.interview.revealStep
                          : COPY.interview.hideStep}{" "}
                        {index + 1}
                      </span>
                      <span>
                        {hidden ? (
                          COPY.interview.hidden
                        ) : (
                          <RichText text={step} enableGlossary={false} />
                        )}
                      </span>
                    </button>
                  ) : (
                    <RichText text={step} enableGlossary={false} />
                  )}
                </li>
              );
            })}
          </ol>
        </div>
        <div className="space-y-3">
          <h3 className="text-xs font-medium text-slate-400">
            {COPY.interview.points}
          </h3>
          {state.memoryMode && (
            <button
              type="button"
              aria-expanded={state.pointsRevealed}
              aria-controls={pointsId}
              onClick={state.togglePoints}
              className="button-secondary"
            >
              {state.pointsRevealed
                ? COPY.interview.hidePoints
                : COPY.interview.revealPoints}
            </button>
          )}
          <ul
            id={pointsId}
            hidden={state.memoryMode && !state.pointsRevealed}
            className="list-disc space-y-3 pl-4 text-sm leading-relaxed text-slate-300 marker:text-slate-400"
          >
            {summary.keyTalkingPoints.map((point, index) => (
              <li key={index}>
                <RichText text={point} enableGlossary={false} />
              </li>
            ))}
          </ul>
        </div>
      </div>
      <p
        role={state.error ? "alert" : "status"}
        aria-live="polite"
        className={state.error ? "text-sm text-rose-300" : "sr-only"}
      >
        {state.error ?? (state.copied ? COPY.feedback.copied : "")}
      </p>
    </section>
  );
});
