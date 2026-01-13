import Button from "./Button.jsx";

import noProjectImage from "../assets/no-projects.png";

function NoProjectSelected({ onStartAdd }) {
  return (
    <div className="mt-32 text-center w-2/3 mx-auto pr-4">
      <img
        src={noProjectImage}
        alt="An empty task list"
        className="w-[20rem] object-contain mx-auto mb-4"
      />
      <h2 className="text-xl font-semibold text-[rgb(17,45,78)] mb-2">
        No Project Selected
      </h2>
      <p className="text-[rgb(63,114,175)] mb-6">
        Select a project or get started with a new one
      </p>
      <p>
        <Button onClick={onStartAdd}>Create new project</Button>
      </p>
    </div>
  );
}

export default NoProjectSelected;
