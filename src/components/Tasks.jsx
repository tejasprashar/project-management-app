import NewTask from "./NewTask.jsx";

export default function Tasks({ tasks, onAddTask, onDeleteTask }) {
  return (
    <section>
      <h2 className="text-2xl font-semibold text-[rgb(17,45,78)] mb-4">
        Tasks
      </h2>

      <NewTask onAddTask={onAddTask} />

      {tasks.length === 0 && (
        <p className="text-[rgb(63,114,175)] my-4">
          This project does not have any tasks.
        </p>
      )}

      {tasks.length > 0 && (
        <ul className="p-4 mt-6 rounded-lg bg-[rgb(219,226,239)] space-y-3">
          {tasks.map((task) => (
            <li key={task.id} className="flex justify-between items-center">
              <span className="text-[rgb(17,45,78)]">{task.text}</span>
              <button
                className="text-[rgb(63,114,175)] hover:text-red-500 font-medium transition-colors"
                onClick={() => onDeleteTask(task.id)}
              >
                Clear
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
