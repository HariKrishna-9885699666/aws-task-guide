"use client";

import { COPY } from "@/config/copy";

export function ErrorState({ onRetry }: { onRetry: () => void }) {
  return (
    <section
      role="alert"
      className="mx-auto my-8 max-w-xl space-y-4 rounded-md border border-slate-800 border-l-2 border-l-rose-500 bg-slate-900 p-5"
    >
      <h1 className="text-xl font-semibold">{COPY.feedback.errorTitle}</h1>
      <p className="text-sm text-slate-300">{COPY.feedback.errorDescription}</p>
      <div className="flex flex-wrap gap-3">
        <button type="button" onClick={onRetry} className="button-primary">
          {COPY.feedback.retry}
        </button>
        <button
          type="button"
          onClick={() => window.location.reload()}
          className="button-secondary"
        >
          {COPY.feedback.reload}
        </button>
      </div>
    </section>
  );
}
