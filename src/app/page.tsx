import React from "react";
import { loadAllTasks } from "@/lib/tasks";
import { TaskCatalogClient } from "@/components/features/catalog/TaskCatalogClient";

export default function HomePage() {
  const tasks = loadAllTasks();
  return <TaskCatalogClient tasks={tasks} />;
}
