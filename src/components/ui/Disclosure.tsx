import type { ReactNode } from "react";

interface DisclosureProps {
  title: string;
  children: ReactNode;
}

export function Disclosure({ title, children }: DisclosureProps) {
  return (
    <details className="border-t border-slate-800 py-3">
      <summary className="cursor-pointer py-1 text-sm font-medium">
        {title}
      </summary>
      <div className="mt-3 text-sm leading-relaxed text-slate-300">
        {children}
      </div>
    </details>
  );
}
