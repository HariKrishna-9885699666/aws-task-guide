import type { TaskInput } from "@/lib/task-schema";
import type { UserSettings } from "@/lib/storage";
import Link from "next/link";
import { COPY } from "@/config/copy";

interface TaskInputsProps {
  inputs: TaskInput[];
  settings: UserSettings;
}

export function TaskInputs({ inputs, settings }: TaskInputsProps) {
  if (!inputs.length) return null;
  return (
    <section className="section min-w-0">
      <div className="flex flex-wrap justify-between gap-2">
        <h2 className="text-sm font-medium">{COPY.task.inputs}</h2>
        <Link
          href="/settings/"
          className="text-xs text-slate-400 underline underline-offset-4 hover:text-slate-100"
        >
          {COPY.task.edit}
        </Link>
      </div>
      <p className="mt-2 text-xs leading-relaxed text-slate-400">
        {COPY.task.inputDescription}
      </p>
      <dl className="mt-3 divide-y divide-slate-800">
        {inputs.map((input) => {
          const value = input.settingKey ? settings[input.settingKey] : "";
          return (
            <div key={input.placeholder} className="min-w-0 py-3">
              <dt className="break-words font-mono text-xs text-slate-300">
                {input.placeholder}
              </dt>
              <dd className="mt-1 break-words text-sm text-slate-200">
                {value
                  ? `${COPY.task.autoFilled}: ${value}`
                  : `${COPY.task.example}: ${input.sampleValue}`}
                <p className="mt-1 text-xs leading-relaxed text-slate-400">
                  {input.description}
                </p>
              </dd>
            </div>
          );
        })}
      </dl>
    </section>
  );
}
