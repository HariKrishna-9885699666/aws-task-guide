import React from "react";
import { loadAllTasks } from "@/lib/tasks";
import { CheatSheetClient } from "@/components/features/interview/CheatSheetClient";

export default function CheatSheetPage() {
  const tasks = loadAllTasks();
  return <CheatSheetClient tasks={tasks} />;
}
