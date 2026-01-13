import { useState } from "react";

import Sidebar from "./components/Sidebar.jsx";
import NewProject from "./components/NewProject.jsx";
import NoProjectSelected from "./components/NoProjectSelected.jsx";
import SelectedProject from "./components/SelectedProject.jsx";

function App() {
  const [projectsState, setProjectsState] = useState({
    currentAction: "nothing",
    selectedProjectId: null,
    projects: [],
  });

  function handleAddTask(enteredTask) {
    setProjectsState((prevState) => {
      const taskId = Math.random();
      const newTask = {
        text: enteredTask,
        id: taskId,
      };

      return {
        ...prevState,
        projects: prevState.projects.map((project) => {
          if (project.id !== prevState.selectedProjectId) {
            return project;
          }

          return {
            ...project,
            tasks: project.tasks.concat(newTask),
          };
        }),
      };
    });
  }

  function handleDeleteTask(id) {
    setProjectsState((prevState) => {
      return {
        ...prevState,
        projects: prevState.projects.map((project) => {
          if (project.id !== prevState.selectedProjectId) {
            return project;
          }

          return {
            ...project,
            tasks: project.tasks.filter((task) => task.id !== id),
          };
        }),
      };
    });
  }

  function handleSelectProject(id) {
    setProjectsState((prevState) => {
      return {
        ...prevState,
        selectedProjectId: id,
        currentAction: "selected",
      };
    });
  }

  function handleStartAddProject() {
    setProjectsState((prevState) => {
      return {
        ...prevState,
        selectedProjectId: null,
        currentAction: "adding",
      };
    });
  }

  function handleCancelAddProject() {
    setProjectsState((prevState) => {
      return {
        ...prevState,
        currentAction: "nothing",
      };
    });
  }

  function handleAddProject(projectData) {
    setProjectsState((prevState) => {
      const projectId = Math.random();
      const newProject = {
        ...projectData,
        id: projectId,
        tasks: [],
      };
      return {
        ...prevState,
        projects: [...prevState.projects, newProject],
        currentAction: "nothing",
      };
    });
  }

  function handleDeleteProject() {
    setProjectsState((prevState) => {
      return {
        ...prevState,
        currentAction: "nothing",
        projects: prevState.projects.filter(
          (project) => project.id !== prevState.selectedProjectId
        ),
      };
    });
  }

  const selectedProject = projectsState.projects.find((project) => {
    return project.id === projectsState.selectedProjectId;
  });

  let content;

  if (projectsState.currentAction === "adding") {
    content = (
      <NewProject onAdd={handleAddProject} onCancel={handleCancelAddProject} />
    );
  } else if (projectsState.currentAction === "nothing") {
    content = <NoProjectSelected onStartAdd={handleStartAddProject} />;
  } else if (projectsState.currentAction === "selected") {
    content = (
      <SelectedProject
        project={selectedProject}
        onDelete={handleDeleteProject}
        onAddTask={handleAddTask}
        onDeleteTask={handleDeleteTask}
      />
    );
  }
  return (
    <main className="min-h-screen bg-[rgb(249,247,247)] pr-8 py-10 flex gap-10">
      <Sidebar
        onStartAdd={handleStartAddProject}
        projects={projectsState.projects}
        onSelectProject={handleSelectProject}
        selectedProjectId={projectsState.selectedProjectId}
      />
      {content}
    </main>
  );
}

export default App;
