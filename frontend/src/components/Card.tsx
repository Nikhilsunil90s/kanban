"use client";

import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import type { Card as CardType } from "@/lib/types";

type CardProps = {
  card: CardType;
  columnId: string;
  onDelete: (columnId: string, cardId: string) => void;
};

export function Card({ card, columnId, onDelete }: CardProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: card.id, data: { type: "card", columnId } });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <article
      ref={setNodeRef}
      style={style}
      className={`group rounded-lg border border-gray-100 bg-card-bg p-3 shadow-sm transition-shadow hover:shadow-md ${
        isDragging ? "opacity-50 shadow-lg ring-2 ring-accent-yellow" : ""
      }`}
      data-testid={`card-${card.id}`}
    >
      <div className="flex items-start gap-2">
        <button
          type="button"
          className="mt-0.5 cursor-grab touch-none text-gray-text active:cursor-grabbing"
          aria-label={`Drag ${card.title}`}
          {...attributes}
          {...listeners}
        >
          <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor" aria-hidden="true">
            <circle cx="4" cy="3" r="1.2" />
            <circle cx="10" cy="3" r="1.2" />
            <circle cx="4" cy="7" r="1.2" />
            <circle cx="10" cy="7" r="1.2" />
            <circle cx="4" cy="11" r="1.2" />
            <circle cx="10" cy="11" r="1.2" />
          </svg>
        </button>
        <div className="min-w-0 flex-1">
          <h3 className="font-semibold text-dark-navy">{card.title}</h3>
          {card.details ? (
            <p className="mt-1 text-sm leading-relaxed text-gray-text">{card.details}</p>
          ) : null}
        </div>
        <button
          type="button"
          onClick={() => onDelete(columnId, card.id)}
          className="rounded p-1 text-gray-text opacity-0 transition-all hover:bg-red-50 hover:text-red-600 group-hover:opacity-100"
          aria-label={`Delete ${card.title}`}
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path
              d="M4 4l8 8M12 4L4 12"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </svg>
        </button>
      </div>
    </article>
  );
}

export function CardOverlay({ card }: { card: CardType }) {
  return (
    <article className="rounded-lg border-2 border-accent-yellow bg-card-bg p-3 shadow-lg">
      <h3 className="font-semibold text-dark-navy">{card.title}</h3>
      {card.details ? (
        <p className="mt-1 text-sm text-gray-text">{card.details}</p>
      ) : null}
    </article>
  );
}
