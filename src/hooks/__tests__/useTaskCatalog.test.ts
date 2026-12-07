// @vitest-environment jsdom
import { act, cleanup, renderHook } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import { loadAllTasks } from "@/lib/tasks";
import { useTaskCatalog } from "../useTaskCatalog";
import { createEmptyProgress } from "@/lib/storage";

afterEach(cleanup);

it("combines search with category filters and clears both", () => {
  const tasks = loadAllTasks();
  const { result } = renderHook(() =>
    useTaskCatalog(tasks, createEmptyProgress()),
  );
  act(() => result.current.setSearch("  IAM  "));
  expect(result.current.filteredTasks.map((task) => task.id)).toContain(
    "iam-least-privilege-user",
  );
  act(() => result.current.setCategory("Messaging"));
  expect(result.current.filteredTasks).toEqual([]);
  act(() => result.current.clearFilters());
  expect(result.current.filteredTasks).toHaveLength(10);
});

it("counts only known task steps and ignores obsolete resume targets", () => {
  const tasks = loadAllTasks();
  const { result } = renderHook(() =>
    useTaskCatalog(tasks, {
      version: 1,
      tasks: {
        [tasks[0].id]: {
          steps: {
            [tasks[0].steps[0].id]: { status: "done" },
            obsolete: { status: "done" },
          },
          prerequisites: {},
          cleanup: {},
        },
      },
      lastVisited: { taskId: "deleted", visitedAt: "2026-12-07T00:00:00.000Z" },
    }),
  );
  expect(result.current.stats.doneSteps).toBe(1);
  expect(result.current.resume).toBeNull();
});
