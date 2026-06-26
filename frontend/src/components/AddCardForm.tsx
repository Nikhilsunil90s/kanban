"use client";

import { useState } from "react";

type AddCardFormProps = {
  onAdd: (title: string, details: string) => void;
};

export function AddCardForm({ onAdd }: AddCardFormProps) {
  const [title, setTitle] = useState("");
  const [details, setDetails] = useState("");
  const [isOpen, setIsOpen] = useState(false);

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    const trimmedTitle = title.trim();
    if (!trimmedTitle) return;

    onAdd(trimmedTitle, details.trim());
    setTitle("");
    setDetails("");
    setIsOpen(false);
  }

  if (!isOpen) {
    return (
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="w-full rounded-lg border border-dashed border-accent-yellow/60 px-3 py-2 text-sm font-medium text-blue-primary transition-colors hover:border-accent-yellow hover:bg-white/60"
      >
        + Add card
      </button>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-2 rounded-lg bg-white p-3 shadow-sm">
      <input
        type="text"
        placeholder="Card title"
        value={title}
        onChange={(event) => setTitle(event.target.value)}
        className="w-full rounded-md border border-gray-200 px-3 py-2 text-sm text-dark-navy outline-none focus:border-blue-primary focus:ring-2 focus:ring-blue-primary/20"
        autoFocus
        aria-label="Card title"
      />
      <textarea
        placeholder="Details (optional)"
        value={details}
        onChange={(event) => setDetails(event.target.value)}
        rows={2}
        className="w-full resize-none rounded-md border border-gray-200 px-3 py-2 text-sm text-dark-navy outline-none focus:border-blue-primary focus:ring-2 focus:ring-blue-primary/20"
        aria-label="Card details"
      />
      <div className="flex gap-2">
        <button
          type="submit"
          className="rounded-md bg-purple-secondary px-3 py-1.5 text-sm font-medium text-white transition-opacity hover:opacity-90"
        >
          Add
        </button>
        <button
          type="button"
          onClick={() => {
            setIsOpen(false);
            setTitle("");
            setDetails("");
          }}
          className="rounded-md px-3 py-1.5 text-sm text-gray-text transition-colors hover:text-dark-navy"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}
