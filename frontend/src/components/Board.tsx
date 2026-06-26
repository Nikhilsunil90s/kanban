"use client";

import { useState } from "react";
import {
  DndContext,
  DragOverlay,
  PointerSensor,
  closestCorners,
  useSensor,
  useSensors,
  type DragEndEvent,
  type DragStartEvent,
} from "@dnd-kit/core";
import type { Board as BoardType } from "@/lib/types";
import { Column } from "./Column";
import { CardOverlay } from "./Card";

type BoardProps = {
  board: BoardType;
  onRenameColumn: (columnId: string, title: string) => void;
  onAddCard: (columnId: string, title: string, details: string) => void;
  onDeleteCard: (columnId: string, cardId: string) => void;
  onMoveCard: (
    cardId: string,
    sourceColumnId: string,
    targetColumnId: string,
    targetIndex: number,
  ) => void;
};

function findColumnByCardId(board: BoardType, cardId: string) {
  return board.columns.find((column) =>
    column.cards.some((card) => card.id === cardId),
  );
}

function findCard(board: BoardType, cardId: string) {
  for (const column of board.columns) {
    const card = column.cards.find((item) => item.id === cardId);
    if (card) return card;
  }
  return null;
}

export function Board({
  board,
  onRenameColumn,
  onAddCard,
  onDeleteCard,
  onMoveCard,
}: BoardProps) {
  const [activeCardId, setActiveCardId] = useState<string | null>(null);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: { distance: 8 },
    }),
  );

  function handleDragStart(event: DragStartEvent) {
    setActiveCardId(String(event.active.id));
  }

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event;
    setActiveCardId(null);

    if (!over) return;

    const cardId = String(active.id);
    const sourceColumn = findColumnByCardId(board, cardId);
    if (!sourceColumn) return;

    const overId = String(over.id);
    const overColumn =
      board.columns.find((column) => column.id === overId) ??
      findColumnByCardId(board, overId);

    if (!overColumn) return;

    const sourceIndex = sourceColumn.cards.findIndex((card) => card.id === cardId);
    let targetIndex: number;

    if (overColumn.id === overId) {
      targetIndex = overColumn.cards.length;
      if (sourceColumn.id === overColumn.id) {
        targetIndex = Math.max(0, targetIndex - 1);
      }
    } else {
      targetIndex = overColumn.cards.findIndex((card) => card.id === overId);
      if (targetIndex === -1) targetIndex = overColumn.cards.length;
    }

    if (
      sourceColumn.id === overColumn.id &&
      sourceIndex === targetIndex
    ) {
      return;
    }

    if (
      sourceColumn.id === overColumn.id &&
      sourceIndex < targetIndex
    ) {
      targetIndex -= 1;
    }

    onMoveCard(cardId, sourceColumn.id, overColumn.id, targetIndex);
  }

  const activeCard = activeCardId ? findCard(board, activeCardId) : null;

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCorners}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
    >
      <div className="flex gap-4 overflow-x-auto pb-4">
        {board.columns.map((column) => (
          <Column
            key={column.id}
            column={column}
            onRename={onRenameColumn}
            onAddCard={onAddCard}
            onDeleteCard={onDeleteCard}
          />
        ))}
      </div>

      <DragOverlay>
        {activeCard ? <CardOverlay card={activeCard} /> : null}
      </DragOverlay>
    </DndContext>
  );
}
