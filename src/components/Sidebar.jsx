import Button from "./Button.jsx";

function Sidebar({ onStartAdd, projects, onSelectProject, selectedProjectId }) {
  return (
    <aside className="flex flex-col items-center w-1/3 px-6 py-8 bg-[rgb(219,226,239)] text-[rgb(17,45,78)] md:w-72 rounded-r-xl shadow-sm">
      <h2 className="mb-6 font-semibold uppercase tracking-wide text-[rgb(17,45,78)] text-sm md:text-base">
        Your Projects
      </h2>

      <div>
        <Button onClick={onStartAdd}>+ Add Project</Button>
      </div>

      <ul className="mt-6 space-y-2">
        {projects.map((project) => {
          let cssClasses =
            "w-full text-left px-3 py-2 rounded-md text-sm transition-colors hover:bg-[rgb(63,114,175)] hover:text-[rgb(249,247,247)]";

          if (project.id === selectedProjectId) {
            cssClasses +=
              " bg-[rgb(63,114,175)] text-[rgb(249,247,247)] font-medium";
          } else {
            cssClasses += " text-[rgb(17,45,78)]";
          }

          return (
            <li key={project.id}>
              <button
                className={cssClasses}
                onClick={() => onSelectProject(project.id)}
              >
                {project.title}
              </button>
            </li>
          );
        })}
      </ul>
    </aside>
  );
}

export default Sidebar;
