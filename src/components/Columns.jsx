// Columns.jsx
import { useDroppable } from "@dnd-kit/core";
import React from "react";
import TaskCard from "./TaskCard"; // ✅ Import the new component

export default function Columns({ columns, tasks }) {
  const { setNodeRef } = useDroppable({
    id: columns.id, // ✅ Correct: This is the droppable column ID (TODO, IN_PROGRESS, etc.)
  });

  // ❌ REMOVE the useDraggable logic and related variables (attributes, listeners, etc.)
  /*
  const { attributes, listeners, setNodeRefDraggable, transform } =
    useDraggable({
      id: tasks.id, // NO LONGER NEEDED
    });
  const style = transform
    ? { transform: `translate(${transform.x}px,${transform.y}px)` }
    : undefined;
  */

  return (
    <>
      <div className="p-4 bg-gray-700 rounded-2xl space-y-4" ref={setNodeRef}>
        <h2>{columns.title}</h2>
        {tasks.map((task) => {
          return (
            <TaskCard key={task.id} task={task} /> // ✅ Use the TaskCard component
          );
        })}
      </div>
    </>
  );
}
