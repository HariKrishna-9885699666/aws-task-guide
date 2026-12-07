"use client";
import { useCallback } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import type { Task, TaskStep } from "@/lib/task-schema";
import { applySettingsToCommand } from "@/lib/storage";
import { useSettings } from "@/components/layout/AppProvider";
import { useTaskProgress } from "@/hooks/useTaskProgress";
import { useStepNavigation } from "@/hooks/useStepNavigation";
import { VIEW_MODES } from "@/config/settings";
import { COPY } from "@/config/copy";
import { Disclosure } from "@/components/ui/Disclosure";
import { RichText } from "@/components/ui/RichText";
import { TaskInputs } from "@/components/features/tasks/TaskInputs";
import { CliCommandBlock } from "@/components/features/instructions/CliCommandBlock";
import { ConsolePathTrail } from "@/components/features/instructions/ConsolePathTrail";
import { StepNavigation } from "./StepNavigation";
import { StepHelp } from "./StepHelp";
import { StepActions } from "./StepActions";

interface StepViewClientProps {
  task: Task;
  step: TaskStep;
  stepIndex: number;
}

export function StepViewClient({ task, step, stepIndex }: StepViewClientProps) {
  const router = useRouter();
  const state = useTaskProgress(task, step.id);
  const { toggleStepDone } = state;
  const { settings, updateSettings } = useSettings();
  const previousStep = task.steps[stepIndex - 1];
  const nextStep = task.steps[stepIndex + 1];
  const previous = previousStep
    ? `/tasks/${task.id}/steps/${previousStep.id}/`
    : undefined;
  const next = nextStep ? `/tasks/${task.id}/steps/${nextStep.id}/` : undefined;
  const done = state.taskProgress.steps[step.id]?.status === "done";
  const toggleDone = useCallback(() => {
    toggleStepDone(task.id, step.id);
  }, [toggleStepDone, task.id, step.id]);
  const navigate = useCallback((href: string) => router.push(href), [router]);
  useStepNavigation({ previous, next, navigate, toggleDone });
  const inputs = task.inputs.filter((input) =>
    step.placeholdersUsed.includes(input.placeholder),
  );
  return (
    <article className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          href={`/tasks/${task.id}/`}
          className="max-w-full truncate py-2 text-sm text-slate-400 hover:text-slate-100"
        >
          {task.title}
        </Link>
        <div
          role="group"
          aria-label={COPY.step.view}
          className="segmented-control"
        >
          {VIEW_MODES.map((view) => (
            <button
              key={view}
              type="button"
              aria-pressed={settings.preferredView === view}
              onClick={() => updateSettings({ preferredView: view })}
              className="segmented-option"
            >
              {COPY.settings[view]}
            </button>
          ))}
        </div>
      </div>
      <div className="grid gap-5 lg:grid-cols-5 lg:gap-8">
        <StepNavigation
          task={task}
          stepId={step.id}
          progress={state.taskProgress}
        />
        <div className="min-w-0 space-y-5 lg:col-span-4">
          <header className="space-y-3">
            <div className="flex flex-wrap justify-between gap-2 text-xs text-slate-300">
              <span>
                {COPY.step.step} {stepIndex + 1} {COPY.step.of}{" "}
                {task.steps.length}
              </span>
              <span>
                {done ? `${COPY.step.completed} · ` : ""}
                {COPY.task.verified} {task.lastVerified}
              </span>
            </div>
            <h1 className="page-title">{step.title}</h1>
            <p className="text-sm leading-relaxed text-slate-200">
              <RichText text={step.whatThisDoes} />
            </p>
            <Disclosure title={COPY.step.why}>
              <RichText text={step.whyItMatters} />
            </Disclosure>
            {step.costNote && (
              <p className="border-l-2 border-amber-500 pl-3 text-sm leading-relaxed text-amber-200">
                <strong>{COPY.task.cost}: </strong>
                {step.costNote}
              </p>
            )}
          </header>
          {inputs.length > 0 && (
            <Disclosure title={COPY.step.inputs}>
              <TaskInputs inputs={inputs} settings={settings} />
            </Disclosure>
          )}
          <div
            className={`grid items-start gap-4 ${settings.preferredView === "both" ? "lg:grid-cols-2" : ""}`}
          >
            {settings.preferredView !== "cli" && (
              <ConsolePathTrail
                path={step.consolePath}
                instructions={step.consoleInstructions}
                consoleLink={step.consoleLink}
              />
            )}
            {settings.preferredView !== "console" && (
              <CliCommandBlock
                command={step.cliCommand}
                powerShellCommand={step.cliCommandPowerShell}
                forceDestructive={step.isDestructive}
              />
            )}
          </div>
          <section className="section">
            <h2 className="text-base font-medium">{COPY.step.expected}</h2>
            <div className="mt-4 grid gap-4 md:grid-cols-2">
              <div className="space-y-2 text-sm">
                <h3 className="font-medium text-slate-200">
                  {COPY.step.console}
                </h3>
                <p className="text-slate-300">
                  <RichText
                    text={applySettingsToCommand(
                      step.expectedResult.console,
                      settings,
                    )}
                    enableGlossary={false}
                  />
                </p>
              </div>
              <div className="space-y-2 text-sm">
                <h3 className="font-medium text-slate-200">{COPY.step.cli}</h3>
                <p className="text-slate-300">
                  <RichText
                    text={applySettingsToCommand(
                      step.expectedResult.cli,
                      settings,
                    )}
                    enableGlossary={false}
                  />
                </p>
              </div>
            </div>
          </section>
          <StepHelp key={step.id} step={step} settings={settings} />
          <StepActions
            taskId={task.id}
            previous={previous}
            next={next}
            done={done}
            onToggleDone={toggleDone}
          />
          <p className="text-xs text-slate-400">{COPY.step.shortcuts}</p>
        </div>
      </div>
    </article>
  );
}
