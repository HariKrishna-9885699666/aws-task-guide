import React from "react";
import { notFound } from "next/navigation";
import { getStepById, loadAllTasks } from "@/lib/tasks";
import { StepViewClient } from "@/components/features/steps/StepViewClient";

export function generateStaticParams() {
  const tasks = loadAllTasks();
  const params: { taskId: string; stepId: string }[] = [];
  for (const task of tasks) {
    for (const step of task.steps) {
      params.push({ taskId: task.id, stepId: step.id });
    }
  }
  return params;
}

export default async function StepViewPage({
  params,
}: {
  params: Promise<{ taskId: string; stepId: string }>;
}) {
  const { taskId, stepId } = await params;
  const found = getStepById(taskId, stepId);
  if (!found) {
    notFound();
  }
  return (
    <StepViewClient
      task={found.task}
      step={found.step}
      stepIndex={found.index}
    />
  );
}
