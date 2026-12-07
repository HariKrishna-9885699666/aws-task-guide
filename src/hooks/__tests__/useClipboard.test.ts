// @vitest-environment jsdom
import { act, cleanup, renderHook } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { useClipboard } from "../useClipboard";

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

it("does not claim success when clipboard access is denied", async () => {
  vi.stubGlobal("navigator", {
    clipboard: {
      writeText: async () => {
        throw new DOMException("Denied", "NotAllowedError");
      },
    },
  });
  const { result } = renderHook(() => useClipboard());
  await act(async () => {
    await result.current.copy("aws s3 ls");
  });
  expect(result.current.copied).toBe(false);
  expect(result.current.error).toBeTruthy();
});

it("reports success only after writing the requested text", async () => {
  let written = "";
  vi.stubGlobal("navigator", {
    clipboard: {
      writeText: async (text: string) => {
        written = text;
      },
    },
  });
  const { result } = renderHook(() => useClipboard());
  await act(async () => {
    await result.current.copy("aws s3 ls");
  });
  expect(written).toBe("aws s3 ls");
  expect(result.current.copied).toBe(true);
});
