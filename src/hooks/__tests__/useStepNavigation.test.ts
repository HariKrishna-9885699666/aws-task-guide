// @vitest-environment jsdom
import { cleanup, renderHook } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import { useStepNavigation } from "../useStepNavigation";

afterEach(cleanup);

it("leaves editable controls, code scrolling, modified keys, repeated keys and dialogs alone", () => {
  const navigated: string[] = [];
  let toggles = 0;
  renderHook(() =>
    useStepNavigation({
      previous: "/previous/",
      next: "/next/",
      navigate: (href) => navigated.push(href),
      toggleDone: () => {
        toggles++;
      },
    }),
  );
  const input = document.createElement("input");
  const code = document.createElement("pre");
  const dialog = document.createElement("dialog");
  dialog.setAttribute("open", "");
  document.body.append(input, code);
  input.dispatchEvent(
    new KeyboardEvent("keydown", { key: "ArrowRight", bubbles: true }),
  );
  code.dispatchEvent(
    new KeyboardEvent("keydown", { key: "ArrowRight", bubbles: true }),
  );
  window.dispatchEvent(
    new KeyboardEvent("keydown", { key: "ArrowRight", ctrlKey: true }),
  );
  window.dispatchEvent(
    new KeyboardEvent("keydown", { key: "d", repeat: true }),
  );
  document.body.append(dialog);
  window.dispatchEvent(new KeyboardEvent("keydown", { key: "d" }));
  input.remove();
  code.remove();
  dialog.remove();
  expect(navigated).toEqual([]);
  expect(toggles).toBe(0);
  window.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowRight" }));
  window.dispatchEvent(new KeyboardEvent("keydown", { key: "D" }));
  expect(navigated).toEqual(["/next/"]);
  expect(toggles).toBe(1);
});

it("keeps shortcuts working after a step action button receives focus", () => {
  const navigated: string[] = [];
  let toggles = 0;
  renderHook(() =>
    useStepNavigation({
      next: "/next/",
      navigate: (href) => navigated.push(href),
      toggleDone: () => {
        toggles++;
      },
    }),
  );
  const button = document.createElement("button");
  document.body.append(button);
  button.focus();
  button.dispatchEvent(
    new KeyboardEvent("keydown", { key: "ArrowRight", bubbles: true }),
  );
  button.dispatchEvent(
    new KeyboardEvent("keydown", { key: "d", bubbles: true }),
  );
  button.remove();
  expect(navigated).toEqual(["/next/"]);
  expect(toggles).toBe(1);
});
