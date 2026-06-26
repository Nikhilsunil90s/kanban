import { test, expect } from "@playwright/test";

test("loads board with five columns and dummy cards", async ({ page }) => {
  await page.goto("/");

  await expect(page.getByRole("heading", { name: "Project Board" })).toBeVisible();
  await expect(page.getByTestId("column-col-backlog")).toBeVisible();
  await expect(page.getByTestId("column-col-todo")).toBeVisible();
  await expect(page.getByTestId("column-col-in-progress")).toBeVisible();
  await expect(page.getByTestId("column-col-review")).toBeVisible();
  await expect(page.getByTestId("column-col-done")).toBeVisible();
  await expect(page.getByRole("heading", { name: "Research competitors" })).toBeVisible();
});

test("renames a column", async ({ page }) => {
  await page.goto("/");

  await page.getByRole("button", { name: "Rename Backlog" }).click();
  const input = page.getByLabel("Column title");
  await input.fill("Ideas");
  await input.press("Enter");

  await expect(page.getByRole("button", { name: "Rename Ideas" })).toBeVisible();
});

test("adds a card to a column", async ({ page }) => {
  await page.goto("/");

  const column = page.getByTestId("column-col-todo");
  await column.getByRole("button", { name: "+ Add card" }).click();
  await column.getByLabel("Card title").fill("E2E Card");
  await column.getByLabel("Card details").fill("Added by Playwright");
  await column.getByRole("button", { name: "Add" }).click();

  await expect(page.getByText("E2E Card")).toBeVisible();
  await expect(page.getByText("Added by Playwright")).toBeVisible();
});

test("deletes a card", async ({ page }) => {
  await page.goto("/");

  await page.getByRole("button", { name: "Delete Research competitors" }).click();

  await expect(page.getByText("Research competitors")).not.toBeVisible();
});

test("drags a card to another column", async ({ page }) => {
  await page.goto("/");

  const sourceColumn = page.getByTestId("column-col-todo");
  const targetColumn = page.getByTestId("column-col-done");
  const dragHandle = sourceColumn.getByRole("button", {
    name: "Drag Design board layout",
  });

  await dragHandle.hover();
  await page.mouse.down();
  const targetBox = await targetColumn.boundingBox();
  if (!targetBox) {
    throw new Error("Could not get bounding box for drag test");
  }
  await page.mouse.move(
    targetBox.x + targetBox.width / 2,
    targetBox.y + 140,
    { steps: 20 },
  );
  await page.mouse.up();

  await expect(targetColumn.getByText("Design board layout")).toBeVisible();
  await expect(sourceColumn.getByText("Design board layout")).not.toBeVisible();
});
