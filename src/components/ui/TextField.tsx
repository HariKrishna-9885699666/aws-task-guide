import { useId, type ComponentPropsWithoutRef } from "react";

interface TextFieldProps extends Omit<ComponentPropsWithoutRef<"input">, "id"> {
  label: string;
  description: string;
}

export function TextField({
  label,
  description,
  ...inputProps
}: TextFieldProps) {
  const id = useId();
  return (
    <div className="space-y-1.5">
      <label htmlFor={id} className="block text-sm font-medium">
        {label}
      </label>
      <input
        {...inputProps}
        id={id}
        aria-describedby={`${id}-help`}
        className="field"
      />
      <p id={`${id}-help`} className="text-xs leading-relaxed text-slate-400">
        {description}
      </p>
    </div>
  );
}
