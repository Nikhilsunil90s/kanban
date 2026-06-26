"use client";

import { useReducer } from "react";
import { boardReducer } from "@/lib/board-reducer";
import { dummyBoard } from "@/lib/dummy-data";
import type { Board, BoardAction } from "@/lib/types";

export function useBoard(initialBoard: Board = dummyBoard) {
  const [board, dispatch] = useReducer(boardReducer, initialBoard);

  return {
    board,
    renameColumn: (columnId: string, title: string) =>
      dispatch({ type: "RENAME_COLUMN", columnId, title }),
    addCard: (columnId: string, title: string, details: string) =>
      dispatch({ type: "ADD_CARD", columnId, title, details }),
    deleteCard: (columnId: string, cardId: string) =>
      dispatch({ type: "DELETE_CARD", columnId, cardId }),
    moveCard: (
      cardId: string,
      sourceColumnId: string,
      targetColumnId: string,
      targetIndex: number,
    ) =>
      dispatch({
        type: "MOVE_CARD",
        cardId,
        sourceColumnId,
        targetColumnId,
        targetIndex,
      }),
    dispatch: (action: BoardAction) => dispatch(action),
  };
}
