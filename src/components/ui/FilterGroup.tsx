import { COPY } from "@/config/copy";
import type { FilterValue } from "@/hooks/useTaskCatalog";
import { useId } from "react";

interface FilterGroupProps<T extends string> {
  label: string;
  options: readonly T[];
  value: FilterValue<T>;
  onChange: (value: FilterValue<T>) => void;
}

export function FilterGroup<T extends string>({
  label,
  options,
  value,
  onChange,
}: FilterGroupProps<T>) {
  const values: FilterValue<T>[] = ["All", ...options];
  const id = useId();
  return (
    <div className="min-w-0 space-y-1.5">
      <label htmlFor={id} className="block text-xs text-slate-400">
        {label}
      </label>
      <select
        id={id}
        value={value}
        onChange={(event) => {
          const selected = values.find(
            (option) => option === event.target.value,
          );
          if (selected !== undefined) onChange(selected);
        }}
        className="field"
      >
        {values.map((option) => (
          <option key={option} value={option}>
            {option === "All" ? COPY.catalog.all : option}
          </option>
        ))}
      </select>
    </div>
  );
}
