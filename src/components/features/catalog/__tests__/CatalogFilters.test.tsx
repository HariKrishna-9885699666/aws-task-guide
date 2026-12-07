// @vitest-environment jsdom
import {
  cleanup,
  fireEvent,
  render,
  screen,
  within,
} from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import { loadAllTasks } from "@/lib/tasks";
import { useTaskCatalog } from "@/hooks/useTaskCatalog";
import { CatalogFilters } from "../CatalogFilters";

const tasks = loadAllTasks();

function CatalogHarness() {
  const catalog = useTaskCatalog(tasks, { version: 1, tasks: {} });
  return (
    <>
      <CatalogFilters catalog={catalog} />
      <ul aria-label="Matching tasks">
        {catalog.filteredTasks.map((task) => (
          <li key={task.id}>{task.title}</li>
        ))}
      </ul>
    </>
  );
}

afterEach(cleanup);

it("combines compact select filters with search and clears them together", () => {
  render(<CatalogHarness />);
  const results = within(screen.getByRole("list", { name: "Matching tasks" }));
  fireEvent.change(screen.getByRole("combobox", { name: "Category" }), {
    target: { value: "Storage" },
  });
  fireEvent.change(screen.getByRole("searchbox"), { target: { value: "s3" } });
  expect(
    results.getByText("Create an S3 bucket, upload a file, and delete it"),
  ).toBeTruthy();
  expect(
    results.queryByText("Create an IAM user with least-privilege access"),
  ).toBeNull();
  fireEvent.change(screen.getByRole("combobox", { name: "Cost" }), {
    target: { value: "Free" },
  });
  expect(results.queryAllByRole("listitem")).toHaveLength(0);
  fireEvent.click(screen.getByRole("button", { name: "Clear filters" }));
  expect(results.getAllByRole("listitem")).toHaveLength(10);
  expect(
    (screen.getByRole("combobox", { name: "Category" }) as HTMLSelectElement)
      .value,
  ).toBe("All");
  expect((screen.getByRole("searchbox") as HTMLInputElement).value).toBe("");
});
