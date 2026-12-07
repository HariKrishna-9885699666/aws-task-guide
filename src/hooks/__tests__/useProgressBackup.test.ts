// @vitest-environment jsdom
import { act, cleanup, renderHook } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import { useProgressBackup } from "../useProgressBackup";
import { createEmptyProgress } from "@/lib/storage";

afterEach(cleanup);

it("reports file read errors without importing or leaving loading active", async () => {
  let imported = false;
  const { result } = renderHook(() =>
    useProgressBackup(createEmptyProgress(), () => {
      imported = true;
      return { ok: true };
    }),
  );
  const file = new File(["bad"], "backup.json");
  Object.defineProperty(file, "text", {
    value: async () => {
      throw new Error("Unreadable");
    },
  });
  await act(async () => {
    await result.current.importFile(file);
  });
  expect(imported).toBe(false);
  expect(result.current.importing).toBe(false);
  expect(result.current.status?.type).toBe("error");
});
