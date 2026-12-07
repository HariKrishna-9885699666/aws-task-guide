import { COPY } from "@/config/copy";

interface EmptyStateProps {
  title?: string;
  description?: string;
}

export function EmptyState({
  title = COPY.feedback.emptyTitle,
  description = COPY.feedback.emptyDescription,
}: EmptyStateProps) {
  return (
    <section role="status" className="section space-y-2 py-12 text-center">
      <h2 className="text-base font-medium">{title}</h2>
      <p className="text-sm text-slate-400">{description}</p>
    </section>
  );
}
