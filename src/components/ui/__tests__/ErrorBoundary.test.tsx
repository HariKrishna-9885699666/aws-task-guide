// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { ErrorBoundary } from "../ErrorBoundary";

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

it("shows a recoverable fallback when a feature throws", () => {
  vi.spyOn(console, "error").mockImplementation(() => {});
  let fail = true;
  function Feature() {
    if (fail) throw new Error("Rendering failed");
    return <h2>Recovered feature</h2>;
  }
  render(
    <ErrorBoundary>
      <Feature />
    </ErrorBoundary>,
  );
  expect(screen.getByRole("alert")).toBeTruthy();
  fail = false;
  fireEvent.click(screen.getByRole("button", { name: "Try again" }));
  expect(
    screen.getByRole("heading", { name: "Recovered feature" }),
  ).toBeTruthy();
  expect(screen.queryByRole("alert")).toBeNull();
});
