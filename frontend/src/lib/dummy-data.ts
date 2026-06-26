import type { Board } from "./types";

export const dummyBoard: Board = {
  columns: [
    {
      id: "col-backlog",
      title: "Backlog",
      cards: [
        {
          id: "card-1",
          title: "Research competitors",
          details: "Review top 5 project management tools and note UX patterns.",
        },
        {
          id: "card-2",
          title: "Define MVP scope",
          details: "Lock down features for the first release.",
        },
      ],
    },
    {
      id: "col-todo",
      title: "To Do",
      cards: [
        {
          id: "card-3",
          title: "Design board layout",
          details: "Create wireframes for the 5-column kanban board.",
        },
        {
          id: "card-4",
          title: "Set up project repo",
          details: "Initialize Next.js app with TypeScript and Tailwind.",
        },
      ],
    },
    {
      id: "col-in-progress",
      title: "In Progress",
      cards: [
        {
          id: "card-5",
          title: "Build card components",
          details: "Implement card UI with title, details, and delete action.",
        },
      ],
    },
    {
      id: "col-review",
      title: "Review",
      cards: [
        {
          id: "card-6",
          title: "Drag and drop polish",
          details: "Add smooth animations and drop indicators.",
        },
        {
          id: "card-7",
          title: "Accessibility pass",
          details: "Ensure keyboard navigation and ARIA labels work.",
        },
      ],
    },
    {
      id: "col-done",
      title: "Done",
      cards: [
        {
          id: "card-8",
          title: "Color scheme applied",
          details: "Brand colors integrated across the application.",
        },
      ],
    },
  ],
};
