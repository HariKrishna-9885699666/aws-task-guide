// @vitest-environment jsdom
import { useState } from "react";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { Dialog } from "../Dialog";

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

it("closes on Escape even when the browser does not emit a native cancel event", () => {
  // jsdom does not implement the native dialog lifecycle.
  Object.defineProperty(HTMLDialogElement.prototype, "showModal", {
    configurable: true,
    value() {
      this.setAttribute("open", "");
    },
  });
  Object.defineProperty(HTMLDialogElement.prototype, "close", {
    configurable: true,
    value() {
      this.removeAttribute("open");
    },
  });
  function Example() {
    const [open, setOpen] = useState(false);
    return (
      <>
        <button type="button" onClick={() => setOpen(true)}>
          Open example
        </button>
        <Dialog
          open={open}
          title="Example dialog"
          onClose={() => setOpen(false)}
        >
          Example content
        </Dialog>
      </>
    );
  }
  render(<Example />);
  const trigger = screen.getByRole("button", { name: "Open example" });
  trigger.focus();
  fireEvent.click(trigger);
  const dialog = screen.getByRole("dialog", { name: "Example dialog" });
  fireEvent.keyDown(dialog, { key: "Escape" });
  expect(dialog.hasAttribute("open")).toBe(false);
  expect(document.activeElement).toBe(trigger);
});
