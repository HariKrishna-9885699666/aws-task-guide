import type { Prerequisite } from "@/lib/task-schema";
import { RichText } from "@/components/ui/RichText";
import { COPY } from "@/config/copy";

interface PrerequisiteChecklistProps {
  items: Prerequisite[];
  checked: Record<string, boolean>;
  onToggle: (id: string) => void;
}

export function PrerequisiteChecklist({
  items,
  checked,
  onToggle,
}: PrerequisiteChecklistProps) {
  return (
    <section className="section">
      <h2 className="text-sm font-medium">{COPY.task.prerequisites}</h2>
      <p className="mt-2 text-xs leading-relaxed text-slate-400">
        {COPY.task.prerequisiteDescription}
      </p>
      <ul className="mt-3 divide-y divide-slate-800">
        {items.map((item) => (
          <li key={item.id} className="py-3">
            <label className="flex min-h-11 cursor-pointer items-start gap-3 text-sm leading-relaxed text-slate-300 sm:min-h-0">
              <input
                type="checkbox"
                checked={Boolean(checked[item.id])}
                onChange={() => onToggle(item.id)}
                className="mt-1 h-4 w-4 shrink-0 accent-sky-400"
              />
              <span>
                <RichText text={item.label} enableGlossary={false} />
              </span>
            </label>
            {item.linkUrl && (
              <a
                href={item.linkUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 ml-7 inline-block text-xs text-sky-300 underline underline-offset-4"
              >
                {item.linkText ?? COPY.task.docs}
              </a>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}
