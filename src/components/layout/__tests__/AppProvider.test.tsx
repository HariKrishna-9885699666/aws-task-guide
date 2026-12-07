// @vitest-environment jsdom
import { act, cleanup, render, screen, waitFor } from "@testing-library/react";
import { renderToString } from "react-dom/server";
import { afterEach, expect, it } from "vitest";
import { AppProvider, useProgress, useSettings } from "../AppProvider";

afterEach(() => {
  cleanup();
  localStorage.clear();
});

it("keeps static page content in the server HTML while progress loads", () => {
  const html = renderToString(
    <AppProvider>
      <main>
        <h1>AWS task instructions</h1>
      </main>
    </AppProvider>,
  );
  expect(html).toContain("AWS task instructions");
  expect(html).toContain('aria-busy="true"');
});

it("does not rerender settings consumers when only progress changes", async () => {
  let settingsRenders = 0;
  let toggle: (() => void) | undefined;
  function SettingsConsumer() {
    const { settings } = useSettings();
    settingsRenders++;
    return <p>{settings.region}</p>;
  }
  function ProgressConsumer() {
    const { toggleStepDone, hydrated } = useProgress();
    toggle = () => {
      toggleStepDone("demo", "first");
    };
    return <p>{hydrated ? "ready" : "loading"}</p>;
  }
  render(
    <AppProvider>
      <SettingsConsumer />
      <ProgressConsumer />
    </AppProvider>,
  );
  await waitFor(() => expect(screen.getByText("ready")).toBeTruthy());
  const before = settingsRenders;
  act(() => toggle?.());
  expect(settingsRenders).toBe(before);
});
