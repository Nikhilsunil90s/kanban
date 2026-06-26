"use client";

import { useState, useRef, useEffect } from "react";
import { useDroppable } from "@dnd-kit/core";
import { SortableContext, verticalListSortingStrategy } from "@dnd-kit/sortable";
import type { Column as ColumnType } from "@/lib/types";
import { Card } from "./Card";
import { AddCardForm } from "./AddCardForm";

type ColumnProps = {
  column: ColumnType;
  onRename: (columnId: string, title: string) => void;
  onAddCard: (columnId: string, title: string, details: string) => void;
  onDeleteCard: (columnId: string, cardId: string) => void;
};

export function Column({
  column,
  onRename,
  onAddCard,
  onDeleteCard,
}: ColumnProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const { setNodeRef, isOver } = useDroppable({
    id: column.id,
    data: { type: "column", columnId: column.id },
  });

  useEffect(() => {
    if (isEditing) {
      inputRef.current?.focus();
      inputRef.current?.select();
    }
  }, [isEditing]);

  function commitRename() {
    const trimmed = editTitle.trim();
    if (trimmed) {
      onRename(column.id, trimmed);
    } else {
      setEditTitle(column.title);
    }
    setIsEditing(false);
  }

  function startEditing() {
    setEditTitle(column.title);
    setIsEditing(true);
  }

  return (
    <section
      className="flex w-72 shrink-0 flex-col rounded-xl border-t-4 border-accent-yellow bg-column-bg shadow-sm"
      data-testid={`column-${column.id}`}
    >
      <header className="border-b border-accent-yellow/30 px-4 py-3">
        {isEditing ? (
          <input
            ref={inputRef}
            value={editTitle}
            onChange={(event) => setEditTitle(event.target.value)}
            onBlur={commitRename}
            onKeyDown={(event) => {
              if (event.key === "Enter") commitRename();
              if (event.key === "Escape") {
                setEditTitle(column.title);
                setIsEditing(false);
              }
            }}
            className="w-full rounded border border-blue-primary bg-white px-2 py-1 text-sm font-semibold text-dark-navy outline-none"
            aria-label="Column title"
          />
        ) : (
          <button
            type="button"
            onClick={startEditing}
            className="w-full text-left text-sm font-semibold tracking-wide text-dark-navy uppercase hover:text-blue-primary"
            aria-label={`Rename ${column.title}`}
          >
            {column.title}
          </button>
        )}
        <p className="mt-1 text-xs text-gray-text">{column.cards.length} cards</p>
      </header>

      <div
        ref={setNodeRef}
        className={`flex min-h-[200px] flex-1 flex-col gap-2 overflow-y-auto p-3 transition-colors ${
          isOver ? "bg-blue-primary/5" : ""
        }`}
      >
        <SortableContext
          items={column.cards.map((card) => card.id)}
          strategy={verticalListSortingStrategy}
        >
          {column.cards.map((card) => (
            <Card
              key={card.id}
              card={card}
              columnId={column.id}
              onDelete={onDeleteCard}
            />
          ))}
        </SortableContext>
      </div>

      <footer className="border-t border-accent-yellow/20 p-3">
        <AddCardForm
          onAdd={(title, details) => onAddCard(column.id, title, details)}
        />
      </footer>
    </section>
  );
}
