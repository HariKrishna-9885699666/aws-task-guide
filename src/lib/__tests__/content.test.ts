import { describe, expect, it } from "vitest";
import { loadAllTasks } from "../tasks";

describe("Task content validation", () => {
  it("auto-discovers and validates all starter tasks against the Zod schema", () => {
    const tasks = loadAllTasks();
    expect(tasks.length).toBeGreaterThanOrEqual(7);

    const ids = new Set<string>();
    for (const task of tasks) {
      expect(ids.has(task.id)).toBe(false);
      ids.add(task.id);
      expect(task.steps.length).toBeGreaterThan(0);
      expect(task.cleanup.length).toBeGreaterThan(0);
      expect(task.interviewSummary).toBeDefined();
      expect(task.interviewSummary?.flowSteps.length).toBeGreaterThan(0);
      expect(task.lastVerified).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    }
  });

  it("orders tasks sequentially from lowest risk upward", () => {
    const tasks = loadAllTasks();
    for (let i = 1; i < tasks.length; i++) {
      expect(tasks[i].order).toBeGreaterThanOrEqual(tasks[i - 1].order);
    }
  });
});
