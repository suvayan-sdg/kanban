import React, { useState } from "react";
import Columns from "./components/Columns";
import { DndContext } from "@dnd-kit/core";
const COLUMNS = [
  { id: "TODO", title: "To Do" },
  { id: "IN_PROGRESS", title: "In Progress" },
  { id: "DONE", title: "Done" },
];

const INITIAL_TASKS = [
  {
    id: "1",
    title: "Research Project",
    description: "Gather requirements and create initial documentation",
    status: "TODO",
  },
  {
    id: "2",
    title: "Design System",
    description: "Create component library and design tokens",
    status: "TODO",
  },
  {
    id: "3",
    title: "API Integration",
    description: "Implement REST API endpoints",
    status: "IN_PROGRESS",
  },
  {
    id: "4",
    title: "Testing",
    description: "Write unit tests for core functionality",
    status: "DONE",
  },
];
export default function App() {
  const [tasks, setTasks] = useState(INITIAL_TASKS);

  function handleDragEnd(e) {
    const { active, over } = e;

    if (!over) return;

    const taskId = active.id;
    const newStatus = over.id;

    setTasks(() =>
      tasks.map((task) =>
        task.id === taskId ? { ...task, status: newStatus } : task
      )
    );
  }

  return (
    <>
      <main className="min-h-dvh bg-gray-800 text-white">
        <div className="container mx-auto">
          <div className="px-4">
            <h1 className="text-center text-4xl mb-8">Your Kanban Board</h1>
            <div className="grid md:grid-cols-3 gap-x-4">
              <DndContext onDragEnd={handleDragEnd}>
                {COLUMNS.map((col, i) => (
                  <Columns
                    key={i}
                    columns={col}
                    tasks={tasks.filter((task) => task.status === col.id)}
                  />
                ))}
              </DndContext>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
