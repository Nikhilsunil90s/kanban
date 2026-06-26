import type { Board, BoardAction } from "./types";

export function boardReducer(state: Board, action: BoardAction): Board {
  switch (action.type) {
    case "RENAME_COLUMN":
      return {
        columns: state.columns.map((column) =>
          column.id === action.columnId
            ? { ...column, title: action.title }
            : column,
        ),
      };

    case "ADD_CARD":
      return {
        columns: state.columns.map((column) =>
          column.id === action.columnId
            ? {
                ...column,
                cards: [
                  ...column.cards,
                  {
                    id: crypto.randomUUID(),
                    title: action.title,
                    details: action.details,
                  },
                ],
              }
            : column,
        ),
      };

    case "DELETE_CARD":
      return {
        columns: state.columns.map((column) =>
          column.id === action.columnId
            ? {
                ...column,
                cards: column.cards.filter((card) => card.id !== action.cardId),
              }
            : column,
        ),
      };

    case "MOVE_CARD": {
      let movedCard = null as Board["columns"][number]["cards"][number] | null;

      const columnsWithoutCard = state.columns.map((column) => {
        if (column.id !== action.sourceColumnId) return column;

        const cardIndex = column.cards.findIndex(
          (card) => card.id === action.cardId,
        );
        if (cardIndex === -1) return column;

        movedCard = column.cards[cardIndex];
        return {
          ...column,
          cards: column.cards.filter((card) => card.id !== action.cardId),
        };
      });

      if (!movedCard) return state;

      return {
        columns: columnsWithoutCard.map((column) => {
          if (column.id !== action.targetColumnId) return column;

          const newCards = [...column.cards];
          newCards.splice(action.targetIndex, 0, movedCard!);
          return { ...column, cards: newCards };
        }),
      };
    }

    default:
      return state;
  }
}
