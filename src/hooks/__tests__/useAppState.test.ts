// @vitest-environment jsdom
import { act, cleanup, renderHook, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { useAppState } from "../useAppState";
import { PROGRESS_STORAGE_KEY, SETTINGS_STORAGE_KEY } from "@/lib/storage";

beforeEach(() => localStorage.clear());
afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

describe("local-first state", () => {
  it("does not overwrite unreadable progress when a task records its initial visit", async () => {
    localStorage.setItem(PROGRESS_STORAGE_KEY, "{broken");
    const { result } = renderHook(() => useAppState());
    await waitFor(() => expect(result.current.hydrated).toBe(true));
    act(() => result.current.markVisited("demo"));
    expect(localStorage.getItem(PROGRESS_STORAGE_KEY)).toBe("{broken");
    expect(result.current.storageError).toBeTruthy();
  });

  it("keeps a progress save warning until progress itself can be saved again", async () => {
    const write = Storage.prototype.setItem;
    const spy = vi
      .spyOn(Storage.prototype, "setItem")
      .mockImplementation(function (this: Storage, key, value) {
        if (key === PROGRESS_STORAGE_KEY)
          throw new DOMException("Quota", "QuotaExceededError");
        write.call(this, key, value);
      });
    const { result } = renderHook(() => useAppState());
    await waitFor(() => expect(result.current.hydrated).toBe(true));
    act(() => result.current.setStepDone("demo", "first", true));
    act(() => result.current.updateSettings({ prefix: "test-" }));
    expect(result.current.storageError).toBeTruthy();
    spy.mockRestore();
    act(() => result.current.setStepDone("demo", "second", true));
    expect(result.current.storageError).toBeNull();
  });
  it("restores progress before recording a visit and persists rapid toggles", async () => {
    localStorage.setItem(
      PROGRESS_STORAGE_KEY,
      JSON.stringify({
        version: 1,
        tasks: { demo: { steps: { first: { status: "done" } } } },
      }),
    );
    const { result } = renderHook(() => useAppState());
    await waitFor(() => expect(result.current.hydrated).toBe(true));
    act(() => {
      result.current.markVisited("demo", "second");
      result.current.toggleStepDone("demo", "second");
      result.current.toggleStepDone("demo", "second");
    });
    expect(result.current.progress.tasks.demo.steps.first.status).toBe("done");
    expect(result.current.progress.tasks.demo.steps.second.status).toBe(
      "not_started",
    );
    expect(JSON.parse(localStorage.getItem(PROGRESS_STORAGE_KEY)!)).toEqual(
      result.current.progress,
    );
  });

  it("reports write failures while retaining progress in memory", async () => {
    vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
      throw new DOMException("Quota", "QuotaExceededError");
    });
    const { result } = renderHook(() => useAppState());
    await waitFor(() => expect(result.current.hydrated).toBe(true));
    act(() => result.current.setStepDone("demo", "first", true));
    expect(result.current.progress.tasks.demo.steps.first.status).toBe("done");
    expect(result.current.storageError).toBeTruthy();
  });

  it("refuses malformed imports without overwriting existing progress", async () => {
    const { result } = renderHook(() => useAppState());
    await waitFor(() => expect(result.current.hydrated).toBe(true));
    act(() => result.current.setStepDone("demo", "first", true));
    let imported:
      ReturnType<typeof result.current.importProgressJson> | undefined;
    act(() => {
      imported = result.current.importProgressJson('{"version":1,"tasks":[]}');
    });
    expect(imported?.ok).toBe(false);
    expect(result.current.progress.tasks.demo.steps.first.status).toBe("done");
  });

  it("resets progress without removing settings", async () => {
    const { result } = renderHook(() => useAppState());
    await waitFor(() => expect(result.current.hydrated).toBe(true));
    act(() => result.current.updateSettings({ region: "us-east-1" }));
    act(() => result.current.resetAllProgress());
    expect(result.current.settings.region).toBe("us-east-1");
    expect(JSON.parse(localStorage.getItem(SETTINGS_STORAGE_KEY)!).region).toBe(
      "us-east-1",
    );
    expect(result.current.progress.tasks).toEqual({});
  });

  it("does not count obsolete cleanup entries toward current task completion", async () => {
    localStorage.setItem(
      PROGRESS_STORAGE_KEY,
      JSON.stringify({
        version: 1,
        tasks: { demo: { cleanup: { obsolete: true } } },
      }),
    );
    const { result } = renderHook(() => useAppState());
    await waitFor(() => expect(result.current.hydrated).toBe(true));
    act(() =>
      result.current.toggleCleanupItem("demo", "first", ["first", "second"]),
    );
    expect(result.current.progress.tasks.demo.cleanedUpAt).toBeUndefined();
    act(() =>
      result.current.toggleCleanupItem("demo", "second", ["first", "second"]),
    );
    expect(result.current.progress.tasks.demo.cleanedUpAt).toBeTruthy();
    act(() =>
      result.current.toggleCleanupItem("demo", "first", ["first", "second"]),
    );
    expect(result.current.progress.tasks.demo.cleanedUpAt).toBeUndefined();
  });
});
