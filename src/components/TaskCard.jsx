// TaskCard.jsx
import React from "react";
import { useDraggable } from "@dnd-kit/core";

export default function TaskCard({ task }) {
  const { attributes, listeners, setNodeRef, transform } = useDraggable({
    id: task.id, // ✅ Now the ID is correct: the unique ID of the task
  });

  const style = transform
    ? { transform: `translate(${transform.x}px, ${transform.y}px)` }
    : undefined;

  return (
    <div
      className="bg-gray-600 p-4 rounded-2xl border border-gray-500 cursor-grab" // Added cursor-grab for UX
      ref={setNodeRef}
      style={style}
      {...listeners}
      {...attributes}
    >
      <h3 className="mb-2">
        <strong>{task.title}</strong>
      </h3>
      <p>{task.description}</p>
    </div>
  );
}
