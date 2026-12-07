interface ProgressBarProps {
  value: number;
  label: string;
}

export function ProgressBar({ value, label }: ProgressBarProps) {
  return (
    <progress
      value={value}
      max={100}
      aria-label={label}
      className="block h-1 w-full overflow-hidden rounded-sm"
    />
  );
}
