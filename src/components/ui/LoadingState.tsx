import { COPY } from "@/config/copy";

export function LoadingState() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="mx-auto w-full max-w-7xl px-4 py-6 text-sm text-slate-400"
    >
      {COPY.feedback.loading}
    </div>
  );
}
