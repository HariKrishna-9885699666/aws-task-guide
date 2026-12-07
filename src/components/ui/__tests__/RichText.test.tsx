// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { RichText } from "../RichText";

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

it("keeps a keyboard-opened glossary tooltip inside the viewport", () => {
  vi.spyOn(document.documentElement, "clientWidth", "get").mockReturnValue(375);
  vi.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockImplementation(
    function (this: HTMLElement) {
      return this.getAttribute("role") === "tooltip"
        ? new DOMRect(300, 134, 224, 108)
        : new DOMRect(300, 250, 50, 20);
    },
  );
  render(<RichText text="bucket" />);
  const trigger = screen.getByRole("button", { name: "bucket" });
  fireEvent.focus(trigger);
  const tooltip = screen.getByRole("tooltip");
  expect(tooltip.style.left).toBe("-165px");
  expect(trigger.getAttribute("aria-describedby")).toBe(tooltip.id);
  fireEvent.keyDown(trigger, { key: "Escape" });
  expect(screen.queryByRole("tooltip")).toBeNull();
});
