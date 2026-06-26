import { describe, it, expect, vi, afterEach } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { DndContext } from "@dnd-kit/core";
import { AddCardForm } from "@/components/AddCardForm";
import { Column } from "@/components/Column";
import type { Column as ColumnType } from "@/lib/types";

function renderWithDnd(ui: React.ReactElement) {
  return render(<DndContext>{ui}</DndContext>);
}

afterEach(() => {
  cleanup();
});

describe("AddCardForm", () => {
  it("submits a new card when title is provided", async () => {
    const user = userEvent.setup();
    const onAdd = vi.fn();

    render(<AddCardForm onAdd={onAdd} />);

    await user.click(screen.getByRole("button", { name: "+ Add card" }));
    await user.type(screen.getByLabelText("Card title"), "Test card");
    await user.type(screen.getByLabelText("Card details"), "Some details");
    await user.click(screen.getByRole("button", { name: "Add" }));

    expect(onAdd).toHaveBeenCalledWith("Test card", "Some details");
  });

  it("does not submit without a title", async () => {
    const user = userEvent.setup();
    const onAdd = vi.fn();

    render(<AddCardForm onAdd={onAdd} />);

    await user.click(screen.getByRole("button", { name: "+ Add card" }));
    await user.click(screen.getByRole("button", { name: "Add" }));

    expect(onAdd).not.toHaveBeenCalled();
  });
});

describe("Column", () => {
  const column: ColumnType = {
    id: "col-test",
    title: "Test Column",
    cards: [{ id: "card-1", title: "First", details: "Details" }],
  };

  it("renames the column on blur", async () => {
    const user = userEvent.setup();
    const onRename = vi.fn();

    renderWithDnd(
      <Column
        column={column}
        onRename={onRename}
        onAddCard={vi.fn()}
        onDeleteCard={vi.fn()}
      />,
    );

    await user.click(screen.getByRole("button", { name: "Rename Test Column" }));
    const input = screen.getByLabelText("Column title");
    await user.clear(input);
    await user.type(input, "Renamed");
    await user.tab();

    expect(onRename).toHaveBeenCalledWith("col-test", "Renamed");
  });

  it("deletes a card when delete is clicked", async () => {
    const user = userEvent.setup();
    const onDeleteCard = vi.fn();

    renderWithDnd(
      <Column
        column={column}
        onRename={vi.fn()}
        onAddCard={vi.fn()}
        onDeleteCard={onDeleteCard}
      />,
    );

    await user.click(screen.getByRole("button", { name: "Delete First" }));

    expect(onDeleteCard).toHaveBeenCalledWith("col-test", "card-1");
  });
});
