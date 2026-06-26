import { describe, it, expect } from "vitest";
import { boardReducer } from "@/lib/board-reducer";
import { dummyBoard } from "@/lib/dummy-data";
import type { Board } from "@/lib/types";

const testBoard: Board = {
  columns: [
    {
      id: "col-1",
      title: "One",
      cards: [
        { id: "card-a", title: "A", details: "details a" },
        { id: "card-b", title: "B", details: "details b" },
      ],
    },
    {
      id: "col-2",
      title: "Two",
      cards: [{ id: "card-c", title: "C", details: "details c" }],
    },
    {
      id: "col-3",
      title: "Three",
      cards: [],
    },
    {
      id: "col-4",
      title: "Four",
      cards: [],
    },
    {
      id: "col-5",
      title: "Five",
      cards: [],
    },
  ],
};

describe("boardReducer", () => {
  it("renames a column", () => {
    const result = boardReducer(testBoard, {
      type: "RENAME_COLUMN",
      columnId: "col-1",
      title: "Updated",
    });

    expect(result.columns[0].title).toBe("Updated");
    expect(result.columns[1].title).toBe("Two");
  });

  it("adds a card to a column", () => {
    const result = boardReducer(testBoard, {
      type: "ADD_CARD",
      columnId: "col-2",
      title: "New Card",
      details: "New details",
    });

    expect(result.columns[1].cards).toHaveLength(2);
    expect(result.columns[1].cards[1].title).toBe("New Card");
    expect(result.columns[1].cards[1].details).toBe("New details");
    expect(result.columns[1].cards[1].id).toBeTruthy();
  });

  it("deletes a card from a column", () => {
    const result = boardReducer(testBoard, {
      type: "DELETE_CARD",
      columnId: "col-1",
      cardId: "card-a",
    });

    expect(result.columns[0].cards).toHaveLength(1);
    expect(result.columns[0].cards[0].id).toBe("card-b");
  });

  it("moves a card within the same column", () => {
    const result = boardReducer(testBoard, {
      type: "MOVE_CARD",
      cardId: "card-a",
      sourceColumnId: "col-1",
      targetColumnId: "col-1",
      targetIndex: 1,
    });

    expect(result.columns[0].cards.map((card) => card.id)).toEqual([
      "card-b",
      "card-a",
    ]);
  });

  it("moves a card to another column at a specific index", () => {
    const result = boardReducer(testBoard, {
      type: "MOVE_CARD",
      cardId: "card-a",
      sourceColumnId: "col-1",
      targetColumnId: "col-2",
      targetIndex: 1,
    });

    expect(result.columns[0].cards).toHaveLength(1);
    expect(result.columns[1].cards.map((card) => card.id)).toEqual([
      "card-c",
      "card-a",
    ]);
  });

  it("moves a card to an empty column", () => {
    const result = boardReducer(testBoard, {
      type: "MOVE_CARD",
      cardId: "card-c",
      sourceColumnId: "col-2",
      targetColumnId: "col-3",
      targetIndex: 0,
    });

    expect(result.columns[2].cards).toHaveLength(1);
    expect(result.columns[2].cards[0].id).toBe("card-c");
    expect(result.columns[1].cards).toHaveLength(0);
  });

  it("returns unchanged state for invalid move", () => {
    const result = boardReducer(testBoard, {
      type: "MOVE_CARD",
      cardId: "missing",
      sourceColumnId: "col-1",
      targetColumnId: "col-2",
      targetIndex: 0,
    });

    expect(result).toBe(testBoard);
  });

  it("dummy board has five columns with cards", () => {
    expect(dummyBoard.columns).toHaveLength(5);
    expect(dummyBoard.columns.some((column) => column.cards.length > 0)).toBe(
      true,
    );
  });
});
