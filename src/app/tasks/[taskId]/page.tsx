import React from "react";
import { notFound } from "next/navigation";
import { getTaskById, loadAllTasks } from "@/lib/tasks";
import { TaskDetailClient } from "@/components/features/tasks/TaskDetailClient";

export function generateStaticParams() {
  return loadAllTasks().map((task) => ({ taskId: task.id }));
}

export default async function TaskDetailPage({
  params,
}: {
  params: Promise<{ taskId: string }>;
}) {
  const { taskId } = await params;
  const task = getTaskById(taskId);
  if (!task) {
    notFound();
  }
  return <TaskDetailClient task={task} />;
}
