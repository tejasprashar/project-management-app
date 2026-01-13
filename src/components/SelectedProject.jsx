import Tasks from "./Tasks.jsx";

export default function SelectedProject({
  project,
  onDelete,
  onAddTask,
  onDeleteTask,
}) {
  const formattedDate = new Date(project.dueDate).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });

  return (
    <div className="w-[35rem] mt-16">
      <header className="pb-4 mb-6 border-b-2 border-[rgb(219,226,239)]">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-semibold text-[rgb(17,45,78)] mb-2">
            {project.title}
          </h1>
          <button
            className="text-[rgb(63,114,175)] font-medium hover:text-[rgb(49,92,141)] transition-colors"
            onClick={onDelete}
          >
            Delete
          </button>
        </div>
        <p className="mb-4 text-[rgb(63,114,175)]">{formattedDate}</p>
        <p className="text-[rgb(17,45,78)] whitespace-pre-wrap">
          {project.description}
        </p>
      </header>

      <Tasks
        onAddTask={onAddTask}
        onDeleteTask={onDeleteTask}
        tasks={project.tasks}
      />
    </div>
  );
}
