import Modal from "./Modal.jsx";
import Input from "./Input.jsx";

import { useRef } from "react";

function NewProject({ onAdd, onCancel }) {
  const modalRef = useRef();

  const titleRef = useRef();
  const descriptionRef = useRef();
  const dueDateRef = useRef();

  function handleSave() {
    const enteredTitle = titleRef.current.value;
    const enteredDescription = descriptionRef.current.value;
    const enteredDueDate = dueDateRef.current.value;

    // validation
    if (
      enteredTitle.trim() === "" ||
      enteredDescription.trim === "" ||
      enteredDueDate.trim === ""
    ) {
      modalRef.current.open();
      return;
    }
    // adding project
    onAdd({
      title: enteredTitle,
      description: enteredDescription,
      dueDate: enteredDueDate,
    });
  }

  return (
    <>
      <Modal ref={modalRef} buttonCaption="Okay">
        <h2 className="text-lg font-semibold text-[rgb(17,45,78)] my-3">
          Invalid Input
        </h2>
        <p className="text-[rgb(63,114,175)] mb-3">
          Oops... looks like you forgot to enter a value.
        </p>
        <p className="text-[rgb(63,114,175)] mb-3">
          Please make sure you provide a valid value for every input field
        </p>
      </Modal>

      <div className="w-[50rem] mt-16 px-6">
        <menu className="flex items-center justify-end gap-4 my-4">
          <li>
            <button
              className="text-[rgb(17,45,78)] hover:text-[rgb(49,92,141)] transition-colors font-medium"
              onClick={onCancel}
            >
              Cancel
            </button>
          </li>
          <li>
            <button
              className="px-6 py-2 rounded-lg bg-[rgb(63,114,175)] text-[rgb(249,247,247)] font-medium 
                     hover:bg-[rgb(49,92,141)] transition-colors"
              onClick={handleSave}
            >
              Save
            </button>
          </li>
        </menu>

        <div className="space-y-5">
          <Input ref={titleRef} label="Title" type="text" />
          <Input ref={descriptionRef} label="Description" textarea />
          <Input ref={dueDateRef} label="Due Date" type="date" />
        </div>
      </div>
    </>
  );
}

export default NewProject;
