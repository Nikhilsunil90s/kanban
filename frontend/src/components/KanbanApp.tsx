"use client";

import { useSyncExternalStore } from "react";
import { Board } from "@/components/Board";
import { useBoard } from "@/hooks/useBoard";

function useIsClient() {
  return useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );
}

export default function KanbanApp() {
  const isClient = useIsClient();
  const { board, renameColumn, addCard, deleteCard, moveCard } = useBoard();

  if (!isClient) {
    return (
      <div className="flex min-h-full flex-col">
        <header className="border-b-2 border-accent-yellow bg-dark-navy px-6 py-5 shadow-md">
          <h1 className="text-2xl font-bold tracking-tight text-white">Project Board</h1>
          <p className="mt-1 text-sm text-blue-primary">Single-board kanban workspace</p>
        </header>
        <main className="flex flex-1 items-center justify-center px-6 py-6 text-gray-text">
          Loading board...
        </main>
      </div>
    );
  }

  return (
    <div className="flex min-h-full flex-col">
      <header className="border-b-2 border-accent-yellow bg-dark-navy px-6 py-5 shadow-md">
        <h1 className="text-2xl font-bold tracking-tight text-white">Project Board</h1>
        <p className="mt-1 text-sm text-blue-primary">Single-board kanban workspace</p>
      </header>

      <main className="flex-1 overflow-hidden px-6 py-6">
        <Board
          board={board}
          onRenameColumn={renameColumn}
          onAddCard={addCard}
          onDeleteCard={deleteCard}
          onMoveCard={moveCard}
        />
      </main>
    </div>
  );
}
