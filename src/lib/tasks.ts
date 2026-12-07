import fs from "node:fs";
import path from "node:path";
import { TaskSchema, type Task, type TaskStep } from "./task-schema";

const TASKS_DIR = path.join(process.cwd(), "content", "tasks");

let cachedTasks: Task[] | null = null;

export function loadAllTasks(tasksDir: string = TASKS_DIR): Task[] {
  if (tasksDir === TASKS_DIR && cachedTasks) {
    return cachedTasks;
  }

  if (!fs.existsSync(tasksDir)) {
    throw new Error(`Tasks content directory not found: ${tasksDir}`);
  }

  const files = fs
    .readdirSync(tasksDir)
    .filter((f) => f.endsWith(".json"))
    .sort();

  const tasks: Task[] = [];
  const seenIds = new Set<string>();

  for (const file of files) {
    const filePath = path.join(tasksDir, file);
    const raw = fs.readFileSync(filePath, "utf-8");

    let parsedJson: unknown;
    try {
      parsedJson = JSON.parse(raw);
    } catch (err) {
      throw new Error(
        `Invalid JSON in task file "${file}": ${err instanceof Error ? err.message : String(err)}`,
      );
    }

    const result = TaskSchema.safeParse(parsedJson);
    if (!result.success) {
      const issues = result.error.issues
        .map((i) => `  - ${i.path.join(".") || "(root)"}: ${i.message}`)
        .join("\n");
      throw new Error(`Task validation failed for "${file}":\n${issues}`);
    }

    if (seenIds.has(result.data.id)) {
      throw new Error(
        `Duplicate task id "${result.data.id}" found in "${file}"`,
      );
    }
    seenIds.add(result.data.id);
    tasks.push(result.data);
  }

  tasks.sort((a, b) => a.order - b.order);

  if (tasksDir === TASKS_DIR) {
    cachedTasks = tasks;
  }

  return tasks;
}

export function getTaskById(taskId: string): Task | undefined {
  return loadAllTasks().find((t) => t.id === taskId);
}

export function getStepById(
  taskId: string,
  stepId: string,
): { task: Task; step: TaskStep; index: number } | undefined {
  const task = getTaskById(taskId);
  if (!task) return undefined;
  const index = task.steps.findIndex((s) => s.id === stepId);
  if (index === -1) return undefined;
  return { task, step: task.steps[index], index };
}
