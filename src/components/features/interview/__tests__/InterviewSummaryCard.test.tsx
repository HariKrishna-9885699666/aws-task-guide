// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import { loadAllTasks } from "@/lib/tasks";
import { InterviewSummaryCard } from "../InterviewSummaryCard";

afterEach(cleanup);

it("lets drill users independently reveal steps and talking points", () => {
  const task = loadAllTasks()[0];
  const summary = task.interviewSummary!;
  render(<InterviewSummaryCard task={task} defaultHidden />);
  expect(screen.queryByText(summary.flowSteps[0])).toBeNull();
  fireEvent.click(screen.getByRole("button", { name: /^Reveal step 1 / }));
  expect(screen.getByText(summary.flowSteps[0])).toBeTruthy();
  expect(screen.queryByText(summary.flowSteps[1])).toBeNull();
  fireEvent.click(
    screen.getByRole("button", { name: "Reveal talking points" }),
  );
  expect(
    screen.getByText(summary.keyTalkingPoints[0]).closest("ul")?.hidden,
  ).toBe(false);
  fireEvent.click(screen.getByRole("button", { name: "Reveal all" }));
  expect(screen.getByText(summary.flowSteps[1])).toBeTruthy();
});
