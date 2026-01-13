import { useRef, useState } from "react";
import Modal from "./Modal.jsx";

export default function NewTask({ onAddTask }) {
  const [enteredTask, setEnteredTask] = useState("");
  const modalRef = useRef();

  function handleChange(event) {
    setEnteredTask(event.target.value);
  }

  function handleSaveTask() {
    if (enteredTask.trim() === "") {
      modalRef.current.open();
      return;
    }
    onAddTask(enteredTask);
    setEnteredTask("");
  }

  function handleKeyDown(e) {
    if (e.key === "Enter") {
      handleSaveTask();
    }
  }

  return (
    <>
      <Modal ref={modalRef} buttonCaption="Okay">
        <h2 className="text-lg font-semibold text-[rgb(17,45,78)] my-3">
          Invalid Input
        </h2>
        <p className="text-[rgb(63,114,175)] mb-3">Can't enter empty tasks.</p>
      </Modal>

      <div className="flex items-center gap-4">
        <input
          type="text"
          className="w-[30rem] px-3 py-2 rounded-md border border-[rgb(219,226,239)] 
                 bg-[rgb(249,247,247)] text-[rgb(17,45,78)] focus:outline-none focus:ring-2 focus:ring-[rgb(63,114,175)]"
          onChange={handleChange}
          value={enteredTask}
          onKeyDown={handleKeyDown}
        />
        <button
          className="px-4 py-2 rounded-md bg-[rgb(63,114,175)] text-[rgb(249,247,247)] 
                 font-medium hover:bg-[rgb(49,92,141)] transition-colors"
          onClick={handleSaveTask}
        >
          Add
        </button>
      </div>
    </>
  );
}
