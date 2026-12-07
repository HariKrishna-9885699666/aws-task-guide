"use client";
import { useEffect, useId, useState } from "react";
import type { TaskStep } from "@/lib/task-schema";
import { applySettingsToCommand, type UserSettings } from "@/lib/storage";
import { RichText } from "@/components/ui/RichText";
import { Disclosure } from "@/components/ui/Disclosure";
import { COPY } from "@/config/copy";

interface StepHelpProps {
  step: TaskStep;
  settings: UserSettings;
}

export function StepHelp({ step, settings }: StepHelpProps) {
  const [revealed, setRevealed] = useState(settings.showHintsByDefault);
  const hintId = useId();
  useEffect(() => {
    setRevealed(settings.showHintsByDefault);
  }, [settings.showHintsByDefault, step.id]);
  return (
    <div className="grid items-start gap-4 md:grid-cols-2">
      <section className="section">
        <div className="flex flex-wrap justify-between gap-2">
          <h2 className="text-sm font-medium">{COPY.step.hint}</h2>
          <button
            type="button"
            aria-expanded={revealed}
            aria-controls={hintId}
            onClick={() => setRevealed((value) => !value)}
            className="button-secondary"
          >
            {revealed ? COPY.step.hideHint : COPY.step.revealHint}
          </button>
        </div>
        <div id={hintId} className="mt-3 text-sm text-slate-300">
          {revealed ? (
            <RichText text={step.hint} enableGlossary={false} />
          ) : (
            COPY.step.hintHelp
          )}
        </div>
      </section>
      <Disclosure title={COPY.step.troubleshooting}>
        <p className="break-words border-l-2 border-rose-500 pl-3 font-mono text-xs text-rose-200">
          {applySettingsToCommand(step.commonError.message, settings)}
        </p>
        <p className="mt-3">
          <strong>{COPY.step.cause}: </strong>
          <RichText
            text={applySettingsToCommand(step.commonError.cause, settings)}
            enableGlossary={false}
          />
        </p>
        <p className="mt-3">
          <strong>{COPY.step.fix}: </strong>
          <RichText
            text={applySettingsToCommand(step.commonError.fix, settings)}
            enableGlossary={false}
          />
        </p>
      </Disclosure>
    </div>
  );
}
